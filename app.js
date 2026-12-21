(()=>{var ov=Object.create;var km=Object.defineProperty;var av=Object.getOwnPropertyDescriptor;var lv=Object.getOwnPropertyNames;var cv=Object.getPrototypeOf,hv=Object.prototype.hasOwnProperty;var uv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var fv=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of lv(e))!hv.call(n,s)&&s!==t&&km(n,s,{get:()=>e[s],enumerable:!(i=av(e,s))||i.enumerable});return n};var dv=(n,e,t)=>(t=n!=null?ov(cv(n)):{},fv(e||!n||!n.__esModule?km(t,"default",{value:n,enumerable:!0}):t,n));var t_=uv(Zd=>{var X0=Object.defineProperty,mT=n=>X0(n,"__esModule",{value:!0}),gT=(n,e)=>{for(var t in e)X0(n,t,{get:e[t],enumerable:!0})};mT(Zd);gT(Zd,{GIFEncoder:()=>Q0,applyPalette:()=>ET,default:()=>UT,nearestColor:()=>CT,nearestColorIndex:()=>J0,nearestColorIndexWithDistance:()=>j0,prequantize:()=>wT,quantize:()=>MT,snapColorsToPalette:()=>RT});var _T={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function q0(n=256){let e=0,t=new Uint8Array(n);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(s){i(e+1),t[e]=s,e++},writeBytes(s,r=0,o=s.length){i(e+o);for(let a=0;a<o;a++)t[e++]=s[a+r]},writeBytesView(s,r=0,o=s.byteLength){i(e+o),t.set(s.subarray(r,r+o),e),e+=o}};function i(s){var r=t.length;if(r>=s)return;var o=1024*1024;s=Math.max(s,r*(r<o?2:1.125)>>>0),r!=0&&(s=Math.max(s,256));let a=t;t=new Uint8Array(s),e>0&&t.set(a.subarray(0,e),0)}}var Xd=12,G0=5003,xT=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function yT(n,e,t,i,s=q0(512),r=new Uint8Array(256),o=new Int32Array(G0),a=new Int32Array(G0)){let l=o.length,c=Math.max(2,i);r.fill(0),a.fill(0),o.fill(-1);let h=0,u=0,f=c+1,d=f,m=!1,_=d,p=(1<<_)-1,g=1<<f-1,x=g+1,b=g+2,y=0,M=t[0],T=0;for(let A=l;A<65536;A*=2)++T;T=8-T,s.writeByte(c),S(g);let v=t.length;for(let A=1;A<v;A++)e:{let w=t[A],E=(w<<Xd)+M,C=w<<T^M;if(o[C]===E){M=a[C];break e}let L=C===0?1:l-C;for(;o[C]>=0;)if(C-=L,C<0&&(C+=l),o[C]===E){M=a[C];break e}S(M),M=w,b<1<<Xd?(a[C]=b++,o[C]=E):(o.fill(-1),b=g+2,m=!0,S(g))}return S(M),S(x),s.writeByte(0),s.bytesView();function S(A){for(h&=xT[u],u>0?h|=A<<u:h=A,u+=_;u>=8;)r[y++]=h&255,y>=254&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0),h>>=8,u-=8;if((b>p||m)&&(m?(_=d,p=(1<<_)-1,m=!1):(++_,p=_===Xd?1<<_:(1<<_)-1)),A==x){for(;u>0;)r[y++]=h&255,y>=254&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0),h>>=8,u-=8;y>0&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0)}}}var vT=yT;function Y0(n,e,t){return n<<8&63488|e<<2&992|t>>3}function Z0(n,e,t,i){return n>>4|e&240|(t&240)<<4|(i&240)<<8}function K0(n,e,t){return n>>4<<8|e&240|t>>4}function qh(n,e,t){return n<e?e:n>t?t:n}function Qa(n){return n*n}function W0(n,e,t){var i=0,s=1e100;let r=n[e],o=r.cnt,a=r.ac,l=r.rc,c=r.gc,h=r.bc;for(var u=r.fw;u!=0;u=n[u].fw){let d=n[u],m=d.cnt,_=o*m/(o+m);if(!(_>=s)){var f=0;t&&(f+=_*Qa(d.ac-a),f>=s)||(f+=_*Qa(d.rc-l),!(f>=s)&&(f+=_*Qa(d.gc-c),!(f>=s)&&(f+=_*Qa(d.bc-h),!(f>=s)&&(s=f,i=u))))}}r.err=s,r.nn=i}function qd(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function ST(n,e){let t=e==="rgb444"?4096:65536,i=new Array(t),s=n.length;if(e==="rgba4444")for(let r=0;r<s;++r){let o=n[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255,u=Z0(h,c,l,a),f=u in i?i[u]:i[u]=qd();f.rc+=h,f.gc+=c,f.bc+=l,f.ac+=a,f.cnt++}else if(e==="rgb444")for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=K0(c,l,a),u=h in i?i[h]:i[h]=qd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}else for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=Y0(c,l,a),u=h in i?i[h]:i[h]=qd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}return i}function MT(n,e,t={}){let{format:i="rgb565",clearAlpha:s=!0,clearAlphaColor:r=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=t;if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(n.buffer),c=t.useSqrt!==!1,h=i==="rgba4444",u=ST(l,i),f=u.length,d=f-1,m=new Uint32Array(f+1);for(var _=0,g=0;g<f;++g){let N=u[g];if(N!=null){var p=1/N.cnt;h&&(N.ac*=p),N.rc*=p,N.gc*=p,N.bc*=p,u[_++]=N}}Qa(e)/_<.022&&(c=!1);for(var g=0;g<_-1;++g)u[g].fw=g+1,u[g+1].bk=g,c&&(u[g].cnt=Math.sqrt(u[g].cnt));c&&(u[g].cnt=Math.sqrt(u[g].cnt));var x,b,y;for(g=0;g<_;++g){W0(u,g,!1);var M=u[g].err;for(b=++m[0];b>1&&(y=b>>1,!(u[x=m[y]].err<=M));b=y)m[b]=x;m[b]=g}var T=_-e;for(g=0;g<T;){for(var v;;){var S=m[1];if(v=u[S],v.tm>=v.mtm&&u[v.nn].mtm<=v.tm)break;v.mtm==d?S=m[1]=m[m[0]--]:(W0(u,S,!1),v.tm=g);var M=u[S].err;for(b=1;(y=b+b)<=m[0]&&(y<m[0]&&u[m[y]].err>u[m[y+1]].err&&y++,!(M<=u[x=m[y]].err));b=y)m[b]=x;m[b]=S}var A=u[v.nn],w=v.cnt,E=A.cnt,p=1/(w+E);h&&(v.ac=p*(w*v.ac+E*A.ac)),v.rc=p*(w*v.rc+E*A.rc),v.gc=p*(w*v.gc+E*A.gc),v.bc=p*(w*v.bc+E*A.bc),v.cnt+=A.cnt,v.mtm=++g,u[A.bk].fw=A.fw,u[A.fw].bk=A.bk,A.mtm=d}let C=[];var L=0;for(g=0;;++L){let R=qh(Math.round(u[g].rc),0,255),N=qh(Math.round(u[g].gc),0,255),F=qh(Math.round(u[g].bc),0,255),O=255;h&&(O=qh(Math.round(u[g].ac),0,255),a&&(O=O<=(typeof a=="number"?a:127)?0:255),s&&O<=o&&(R=N=F=r,O=0));let W=h?[R,N,F,O]:[R,N,F];if(bT(C,W)||C.push(W),(g=u[g].fw)==0)break}return C}function bT(n,e){for(let t=0;t<n.length;t++){let i=n[t],s=i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2],r=i.length>=4&&e.length>=4?i[3]===e[3]:!0;if(s&&r)return!0}return!1}function Zh(n,e){var t=0,i;for(i=0;i<n.length;i++){let s=n[i]-e[i];t+=s*s}return t}function Yh(n,e){return e>1?Math.round(n/e)*e:n}function wT(n,{roundRGB:e=5,roundAlpha:t=10,oneBitAlpha:i=null}={}){let s=new Uint32Array(n.buffer);for(let r=0;r<s.length;r++){let o=s[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255;a=Yh(a,t),i&&(a=a<=(typeof i=="number"?i:127)?0:255),h=Yh(h,e),c=Yh(c,e),l=Yh(l,e),s[r]=a<<24|l<<16|c<<8|h<<0}}function ET(n,e,t="rgb565"){if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let i=new Uint32Array(n.buffer),s=i.length,r=t==="rgb444"?4096:65536,o=new Uint8Array(s),a=new Array(r),l=t==="rgba4444";if(t==="rgba4444")for(let c=0;c<s;c++){let h=i[c],u=h>>24&255,f=h>>16&255,d=h>>8&255,m=h&255,_=Z0(m,d,f,u),p=_ in a?a[_]:a[_]=TT(m,d,f,u,e);o[c]=p}else{let c=t==="rgb444"?K0:Y0;for(let h=0;h<s;h++){let u=i[h],f=u>>16&255,d=u>>8&255,m=u&255,_=c(m,d,f),p=_ in a?a[_]:a[_]=AT(m,d,f,e);o[h]=p}}return o}function TT(n,e,t,i,s){let r=0,o=1e100;for(let a=0;a<s.length;a++){let l=s[a],c=l[3],h=vr(c-i);if(h>o)continue;let u=l[0];if(h+=vr(u-n),h>o)continue;let f=l[1];if(h+=vr(f-e),h>o)continue;let d=l[2];h+=vr(d-t),!(h>o)&&(o=h,r=a)}return r}function AT(n,e,t,i){let s=0,r=1e100;for(let o=0;o<i.length;o++){let a=i[o],l=a[0],c=vr(l-n);if(c>r)continue;let h=a[1];if(c+=vr(h-e),c>r)continue;let u=a[2];c+=vr(u-t),!(c>r)&&(r=c,s=o)}return s}function RT(n,e,t=5){if(!n.length||!e.length)return;let i=n.map(o=>o.slice(0,3)),s=t*t,r=n[0].length;for(let o=0;o<e.length;o++){let a=e[o];a.length<r?a=[a[0],a[1],a[2],255]:a.length>r?a=a.slice(0,3):a=a.slice();let l=j0(i,a.slice(0,3),Zh),c=l[0],h=l[1];h>0&&h<=s&&(n[c]=a)}}function vr(n){return n*n}function J0(n,e,t=Zh){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return s}function j0(n,e,t=Zh){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return[s,i]}function CT(n,e,t=Zh){return n[J0(n,e,t)]}function Q0(n={}){let{initialCapacity:e=4096,auto:t=!0}=n,i=q0(e),s=5003,r=new Uint8Array(256),o=new Int32Array(s),a=new Int32Array(s),l=!1;return{reset(){i.reset(),l=!1},finish(){i.writeByte(_T.trailer)},bytes(){return i.bytes()},bytesView(){return i.bytesView()},get buffer(){return i.buffer},get stream(){return i},writeHeader:c,writeFrame(h,u,f,d={}){let{transparent:m=!1,transparentIndex:_=0,delay:p=0,palette:g=null,repeat:x=0,colorDepth:b=8,dispose:y=-1}=d,M=!1;if(t?l||(M=!0,c(),l=!0):M=!!d.first,u=Math.max(0,Math.floor(u)),f=Math.max(0,Math.floor(f)),M){if(!g)throw new Error("First frame must include a { palette } option");IT(i,u,f,g,b),$0(i,g),x>=0&&LT(i,x)}let T=Math.round(p/10);PT(i,y,T,m,_);let v=!!g&&!M;DT(i,u,f,v?g:null),v&&$0(i,g),NT(i,h,u,f,b,r,o,a)}};function c(){e_(i,"GIF89a")}}function PT(n,e,t,i,s){n.writeByte(33),n.writeByte(249),n.writeByte(4),s<0&&(s=0,i=!1);var r,o;i?(r=1,o=2):(r=0,o=0),e>=0&&(o=e&7),o<<=2,n.writeByte(0|o|0|r),Vs(n,t),n.writeByte(s||0),n.writeByte(0)}function IT(n,e,t,i,s=8){let a=Yd(i.length)-1,l=128|s-1<<4|0|a,c=0,h=0;Vs(n,e),Vs(n,t),n.writeBytes([l,c,h])}function LT(n,e){n.writeByte(33),n.writeByte(255),n.writeByte(11),e_(n,"NETSCAPE2.0"),n.writeByte(3),n.writeByte(1),Vs(n,e),n.writeByte(0)}function $0(n,e){let t=1<<Yd(e.length);for(let i=0;i<t;i++){let s=[0,0,0];i<e.length&&(s=e[i]),n.writeByte(s[0]),n.writeByte(s[1]),n.writeByte(s[2])}}function DT(n,e,t,i){if(n.writeByte(44),Vs(n,0),Vs(n,0),Vs(n,e),Vs(n,t),i){let o=Yd(i.length)-1;n.writeByte(128|o)}else n.writeByte(0)}function NT(n,e,t,i,s=8,r,o,a){vT(t,i,e,s,n,r,o,a)}function Vs(n,e){n.writeByte(e&255),n.writeByte(e>>8&255)}function e_(n,e){for(var t=0;t<e.length;t++)n.writeByte(e.charCodeAt(t))}function Yd(n){return Math.max(Math.ceil(Math.log2(n)),1)}var UT=Q0});var zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xg=0,Yf=1,yg=2;var Ha=1,vg=2,Mo=3,wi=0,Sn=1,Jt=2,mr=0,bo=1,Zf=2,Kf=3,Jf=4,Sg=5;var gr=100,Mg=101,bg=102,wg=103,Eg=104,Tg=200,Ag=201,Rg=202,Cg=203,jf=204,Qf=205,Pg=206,Ig=207,Lg=208,Dg=209,Ng=210,Ug=211,Fg=212,Og=213,Bg=214,yc=0,vc=1,Sc=2,ho=3,Mc=4,bc=5,wc=6,Ec=7,ed=0,kg=1,zg=2,Gi=0,td=1,nd=2,id=3,sd=4,rd=5,od=6,ad=7;var ld=300,_r=301,wo=302,Jc=303,jc=304,Tc=1e3,ki=1001,Ac=1002,pn=1003,Hg=1004;var Va=1005;var Hn=1006,Qc=1007;var ds=1008;var qn=1009,cd=1010,hd=1011,Eo=1012,eh=1013,Ei=1014,Ti=1015,Ai=1016,th=1017,nh=1018,xr=1020,ud=35902,fd=35899,dd=1021,pd=1022,Ri=1023,cs=1026,ps=1027,md=1028,ih=1029,Hs=1030,sh=1031;var rh=1033,Ga=33776,Wa=33777,$a=33778,Xa=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,fh=37496,dh=37488,ph=37489,qa=37490,mh=37491,gh=37808,_h=37809,xh=37810,yh=37811,vh=37812,Sh=37813,Mh=37814,bh=37815,wh=37816,Eh=37817,Th=37818,Ah=37819,Rh=37820,Ch=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Nh=36284,Ya=36285,Uh=36286;var ga=2300,Rc=2301,_c=2302,Bf=2303,kf=2400,zf=2401,Hf=2402;var Vg=3200;var Fh=0,Gg=1,ms="",kn="srgb",_a="srgb-linear",xa="linear",xt="srgb";var xc=7680;var Wg=519,$g=512,Xg=513,qg=514,gd=515,Yg=516,Zg=517,_d=518,xd=519,Kg=35044;var yd="300 es",ui=2e3,uo=2001;function pv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jg(){let n=ya("canvas");return n.style.display="block",n}var zm={},fo=null;function vd(...n){let e="THREE."+n.shift();fo?fo("log",e,...n):console.log(e,...n)}function jg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=jg(n);let e="THREE."+n.shift();if(fo)fo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=jg(n);let e="THREE."+n.shift();if(fo)fo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pa(...n){let e=n.join(" ");e in zm||(zm[e]=!0,Ue(...n))}function Qg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var e0={[yc]:yc,[Sc]:wc,[Mc]:Mc,[ho]:bc,[vc]:vc,[wc]:Sc,[Ec]:Ec,[bc]:ho},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hm=1234567,lo=Math.PI/180,po=180/Math.PI;function To(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Sd(n,e){return(n%e+e)%e}function gv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _v(n,e,t){return n!==e?(t-n)/(e-n):0}function ma(n,e,t){return(1-t)*n+t*e}function xv(n,e,t,i){return ma(n,e,1-Math.exp(-t*i))}function yv(n,e=1){return e-Math.abs(Sd(n,e*2)-e)}function vv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bv(n,e){return n+Math.random()*(e-n)}function wv(n){return n*(.5-Math.random())}function Ev(n){n!==void 0&&(Hm=n);let e=Hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tv(n){return n*lo}function Av(n){return n*po}function Rv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Md(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t0(n,e){if(e.constructor===Float32Array)return n;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function n0(n,e){if(e.constructor===Float32Array)return n;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Yn={DEG2RAD:lo,RAD2DEG:po,generateUUID:To,clamp:We,euclideanModulo:Sd,mapLinear:gv,inverseLerp:_v,lerp:ma,damp:xv,pingpong:yv,smoothstep:vv,smootherstep:Sv,randInt:Mv,randFloat:bv,randFloatSpread:wv,seededRandom:Ev,degToRad:Tv,radToDeg:Av,isPowerOfTwo:Rv,ceilPowerOfTwo:Cv,floorPowerOfTwo:Md,setQuaternionFromProperEuler:Pv,normalize:n0,denormalize:t0},Rd=class Rd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rd.prototype.isVector2=!0;var Re=Rd,jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);g=Math.sin(g*x)/b,a=Math.sin(a*x)/b,l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cd=class Cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;var D=Cd,mf=new D,Vm=new jn,Pd=class Pd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],x=s[1],b=s[4],y=s[7],M=s[2],T=s[5],v=s[8];return r[0]=o*_+a*x+l*M,r[3]=o*p+a*b+l*T,r[6]=o*g+a*y+l*v,r[1]=c*_+h*x+u*M,r[4]=c*p+h*b+u*T,r[7]=c*g+h*y+u*v,r[2]=f*_+d*x+m*M,r[5]=f*p+d*b+m*T,r[8]=f*g+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(e,t)),this}rotate(e){return pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pd.prototype.isMatrix3=!0;var ze=Pd,gf=new ze,Gm=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let n={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_a]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var tt=Iv();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qr,Cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=ya("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lv=0,mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_f(s[o].image)):r.push(_f(s[o]))}else r=_f(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function _f(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Dv=0,xf=new D,$n=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,s=ki,r=Hn,o=ds,a=Ri,l=qn,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=To(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tc:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tc:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=ld;$n.DEFAULT_ANISOTROPY=1;var Id=class Id{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,M=(g+1)/2,T=(h+f)/4,v=(u+_)/4,S=(m+p)/4;return b>y&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=v/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;var Ht=Id,Pc=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},va=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kc=class Kc{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,p)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nv,e,Uv)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ps.crossVectors(i,Kn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ps.crossVectors(i,Kn)),Ps.normalize(),$l.crossVectors(Kn,Ps),s[0]=Ps.x,s[4]=$l.x,s[8]=Kn.x,s[1]=Ps.y,s[5]=$l.y,s[9]=Kn.y,s[2]=Ps.z,s[6]=$l.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],x=i[3],b=i[7],y=i[11],M=i[15],T=s[0],v=s[4],S=s[8],A=s[12],w=s[1],E=s[5],C=s[9],L=s[13],R=s[2],N=s[6],F=s[10],O=s[14],W=s[3],z=s[7],$=s[11],j=s[15];return r[0]=o*T+a*w+l*R+c*W,r[4]=o*v+a*E+l*N+c*z,r[8]=o*S+a*C+l*F+c*$,r[12]=o*A+a*L+l*O+c*j,r[1]=h*T+u*w+f*R+d*W,r[5]=h*v+u*E+f*N+d*z,r[9]=h*S+u*C+f*F+d*$,r[13]=h*A+u*L+f*O+d*j,r[2]=m*T+_*w+p*R+g*W,r[6]=m*v+_*E+p*N+g*z,r[10]=m*S+_*C+p*F+g*$,r[14]=m*A+_*L+p*O+g*j,r[3]=x*T+b*w+y*R+M*W,r[7]=x*v+b*E+y*N+M*z,r[11]=x*S+b*C+y*F+M*$,r[15]=x*A+b*L+y*O+M*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=l*d-c*f,b=a*d-c*u,y=a*f-l*u,M=o*d-c*h,T=o*f-l*h,v=o*u-a*h;return t*(_*x-p*b+g*y)-i*(m*x-p*M+g*T)+s*(m*b-_*M+g*v)-r*(m*y-_*T+p*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*a-i*o,b=t*l-s*o,y=t*c-r*o,M=i*l-s*a,T=i*c-r*a,v=s*c-r*l,S=h*_-u*m,A=h*p-f*m,w=h*g-d*m,E=u*p-f*_,C=u*g-d*_,L=f*g-d*p,R=x*L-b*C+y*E+M*w-T*A+v*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return e[0]=(a*L-l*C+c*E)*N,e[1]=(s*C-i*L-r*E)*N,e[2]=(_*v-p*T+g*M)*N,e[3]=(f*T-u*v-d*M)*N,e[4]=(l*w-o*L-c*A)*N,e[5]=(t*L-s*w+r*A)*N,e[6]=(p*y-m*v-g*b)*N,e[7]=(h*v-f*y+d*b)*N,e[8]=(o*C-a*w+c*S)*N,e[9]=(i*w-t*C-r*S)*N,e[10]=(m*T-_*y+g*x)*N,e[11]=(u*y-h*T-d*x)*N,e[12]=(a*A-o*E-l*S)*N,e[13]=(t*E-i*A+s*S)*N,e[14]=(_*b-m*M-p*x)*N,e[15]=(h*M-u*b+f*x)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,_=o*h,p=o*u,g=a*u,x=l*c,b=l*h,y=l*u,M=i.x,T=i.y,v=i.z;return s[0]=(1-(_+g))*M,s[1]=(d+y)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+g))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(m+b)*v,s[9]=(p-x)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ui)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===uo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ui)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===uo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kc.prototype.isMatrix4=!0;var Le=Kc,Yr=new D,yi=new Le,Nv=new D(0,0,0),Uv=new D(1,1,1),Ps=new D,$l=new D,Kn=new D,$m=new Le,Xm=new jn,hs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xm.setFromEuler(this),this.setFromQuaternion(Xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fv=0,qm=new D,Zr=new jn,ns=new Le,Xl=new D,ca=new D,Ov=new D,Bv=new jn,Ym=new D(1,0,0),Zm=new D(0,1,0),Km=new D(0,0,1),Jm={type:"added"},kv={type:"removed"},Kr={type:"childadded",child:null},yf={type:"childremoved",child:null},sn=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new hs,i=new jn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ze}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Ym,e)}rotateY(e){return this.rotateOnAxis(Zm,e)}rotateZ(e){return this.rotateOnAxis(Km,e)}translateOnAxis(e,t){return qm.copy(e).applyQuaternion(this.quaternion),this.position.add(qm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ym,e)}translateY(e){return this.translateOnAxis(Zm,e)}translateZ(e){return this.translateOnAxis(Km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ca,Xl,this.up):ns.lookAt(Xl,ca,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(ns),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),yf.child=e,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new D(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zv={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},ql={h:0,s:0,l:0};function vf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Sd(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=vf(o,r,e+1/3),this.g=vf(o,r,e),this.b=vf(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=i0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return tt.workingToColorSpace(Pn.copy(this),e),Math.round(We(Pn.r*255,0,255))*65536+Math.round(We(Pn.g*255,0,255))*256+Math.round(We(Pn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=kn){tt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,s=Pn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(ql);let i=ma(Is.h,ql.h,t),s=ma(Is.s,ql.s,t),r=ma(Is.l,ql.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Be;Be.NAMES=i0;var Sa=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new D,is=new D,Sf=new D,ss=new D,Jr=new D,jr=new D,jm=new D,Mf=new D,bf=new D,wf=new D,Ef=new Ht,Tf=new Ht,Af=new Ht,yn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vi.subVectors(s,t),is.subVectors(i,t),Sf.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(is),l=vi.dot(Sf),c=is.dot(is),h=is.dot(Sf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ef.setScalar(0),Tf.setScalar(0),Af.setScalar(0),Ef.fromBufferAttribute(e,t),Tf.fromBufferAttribute(e,i),Af.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Af,r.z),o}static isFrontFacing(e,t,i,s){return vi.subVectors(i,t),is.subVectors(e,t),vi.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),vi.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,i),jr.subVectors(r,i),Mf.subVectors(e,i);let l=Jr.dot(Mf),c=jr.dot(Mf);if(l<=0&&c<=0)return t.copy(i);bf.subVectors(e,s);let h=Jr.dot(bf),u=jr.dot(bf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Jr,o);wf.subVectors(e,r);let d=Jr.dot(wf),m=jr.dot(wf);if(m>=0&&d<=m)return t.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(jr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return jm.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(jm,a);let g=1/(p+_+f);return o=_*g,a=f*g,t.copy(i).addScaledVector(Jr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),Zl.subVectors(this.max,ha),Qr.subVectors(e.a,ha),eo.subVectors(e.b,ha),to.subVectors(e.c,ha),Ls.subVectors(eo,Qr),Ds.subVectors(to,eo),ar.subVectors(Qr,to);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-ar.z,ar.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,ar.z,0,-ar.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-ar.y,ar.x,0];return!Rf(t,Qr,eo,to,Zl)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,Qr,eo,to,Zl))?!1:(Kl.crossVectors(Ls,Ds),t=[Kl.x,Kl.y,Kl.z],Rf(t,Qr,eo,to,Zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new D,new D,new D,new D,new D,new D,new D,new D],Si=new D,Yl=new dt,Qr=new D,eo=new D,to=new D,Ls=new D,Ds=new D,ar=new D,ha=new D,Zl=new D,Kl=new D,lr=new D;function Rf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lr.fromArray(n,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kt=new D,Jl=new Re,Hv=0,ot=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kg,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?bd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):t0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):n0(e,this.array)}};var Ma=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ba=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vv=new dt,ua=new D,Cf=new D,ur=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Cf)),this.expandByPoint(ua.copy(e.center).sub(Cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gv=0,hi=new Le,Pf=new sn,no=new D,Jn=new dt,fa=new dt,dn=new D,Ct=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pv(e)?ba:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Jn.min,fa.min),Jn.expandByPoint(dn),dn.addVectors(Jn.max,fa.max),Jn.expandByPoint(dn)):(Jn.expandByPoint(fa.min),Jn.expandByPoint(fa.max))}Jn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(no.fromBufferAttribute(e,c),dn.add(no)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;let h=new D,u=new D,f=new D,d=new Re,m=new Re,_=new Re,p=new D,g=new D;function x(A,w,E){c[A]=c[w]=c[E]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,E),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,E),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(C),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(C),a[A].add(p),a[w].add(p),a[E].add(p),l[A].add(g),l[w].add(g),l[E].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,w=b.length;A<w;++A){let E=b[A],C=E.start,L=E.count;for(let R=C,N=C+L;R<N;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new D,M=new D,T=new D,v=new D;function S(A){T.fromBufferAttribute(s,A),v.copy(T);let w=a[A];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(v,w);let C=M.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,w=i.count;A<w;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ot(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var If=new D,Wv=new D,$v=new ze,nn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=If.subVectors(i,t).cross(Wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(If),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$v.getNormalMatrix(e),s=this.coplanarPoint(If).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xv=0,us=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=To(),this.name="",this.type="Material",this.blending=bo,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=Qf,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new nn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var os=new D,Lf=new D,jl=new D,Ql=new D,Vn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lf.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(Lf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jl),a=Ql.dot(this.direction),l=-Ql.dot(jl),c=Ql.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lf).addScaledVector(jl,f),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=i.x-o.x,x=i.y-o.y,b=i.z-o.z,y=Math.abs(l),M=Math.abs(c),T=Math.abs(h),v,S,A,w,E,C,L,R,N,F,O,W;if(y>=M&&y>=T?(A=l,C=u,N=m,W=g,l>=0?(v=c,S=h,w=f,E=d,L=_,R=p,F=x,O=b):(v=h,S=c,w=d,E=f,L=p,R=_,F=b,O=x)):M>=T?(A=c,C=f,N=_,W=x,c>=0?(v=h,S=l,w=d,E=u,L=p,R=m,F=b,O=g):(v=l,S=h,w=u,E=d,L=m,R=p,F=g,O=b)):(A=h,C=d,N=p,W=b,h>=0?(v=l,S=c,w=u,E=f,L=m,R=_,F=g,O=x):(v=c,S=l,w=f,E=u,L=_,R=m,F=x,O=g)),A===0)return null;let z=v/A,$=S/A,j=1/A,le=w-z*C,xe=E-$*C,K=L-z*N,ee=R-$*N,oe=F-z*W,we=O-$*W,he=oe*ee-we*K,Fe=le*we-xe*oe,Mt=K*xe-ee*le;if(s){if(he<0||Fe<0||Mt<0)return null}else if((he<0||Fe<0||Mt<0)&&(he>0||Fe>0||Mt>0))return null;let Ie=he+Fe+Mt;if(Ie===0)return null;let $e=j*(he*C+Fe*N+Mt*W);return(Ie>0?$e<0:$e>0)?null:this.at($e/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fr=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qm=new Le,cr=new Vn,ec=new ur,eg=new D,tc=new D,nc=new D,ic=new D,Df=new D,sc=new D,tg=new D,rc=new D,Xn=class extends sn{constructor(e=new Ct,t=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Df.fromBufferAttribute(u,e),o?sc.addScaledVector(Df,h):sc.addScaledVector(Df.sub(t),h))}t.add(sc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(ec.containsPoint(cr.origin)===!1&&(cr.intersectSphere(ec,eg)===null||cr.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&(Qm.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Qm),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,M=b;y<M;y+=3){let T=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=oc(this,g,e,i,c,h,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=oc(this,o,e,i,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,M=b;y<M;y+=3){let T=y,v=y+1,S=y+2;s=oc(this,g,e,i,c,h,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,b=p+1,y=p+2;s=oc(this,o,e,i,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function qv(n,e,t,i,s,r,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;rc.copy(a),rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rc);return c<t.near||c>t.far?null:{distance:c,point:rc.clone(),object:n}}function oc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,tc),n.getVertexPosition(l,nc),n.getVertexPosition(c,ic);let h=qv(n,e,t,i,tc,nc,ic,tg);if(h){let u=new D;yn.getBarycoord(tg,tc,nc,ic,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,l,c,u,new Re)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,l,c,u,new Re)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};yn.getNormal(tc,nc,ic,f.normal),h.face=f,h.barycoord=u}return h}var Lc=class extends $n{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=new ur,Yv=new Re(.5,.5),ac=new D,Us=class{constructor(e=new nn,t=new nn,i=new nn,s=new nn,r=new nn,o=new nn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,g-m,M-x).normalize(),s[1].setComponents(c+o,d+h,g+m,M+x).normalize(),s[2].setComponents(c+a,d+u,g+_,M+b).normalize(),s[3].setComponents(c-a,d-u,g-_,M-b).normalize(),i)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,M-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,M-y).normalize(),t===ui)s[5].setComponents(c+l,d+f,g+p,M+y).normalize();else if(t===uo)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=Yv.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ng=new Le,Dc=class n{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ng.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(ng,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Hi=class extends us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nc=new D,Uc=new D,ig=new Le,da=new Vn,lc=new ur,Nf=new D,sg=new D,xo=class extends sn{constructor(e=new Ct,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nc.fromBufferAttribute(t,s-1),Uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nc.distanceTo(Uc);e.setAttribute("lineDistance",new zt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;ig.copy(s).invert(),da.copy(e.ray).applyMatrix4(ig);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=h.getX(_),x=h.getX(_+1),b=cc(this,e,da,l,g,x,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(d),g=cc(this,e,da,l,_,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,p=m-1;_<p;_+=c){let g=cc(this,e,da,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=cc(this,e,da,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Nc.fromBufferAttribute(a,s),Uc.fromBufferAttribute(a,r),t.distanceSqToSegment(Nc,Uc,Nf,sg)>i)return;Nf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nf);if(!(c<e.near||c>e.far))return{distance:c,point:sg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var rg=new D,og=new D,Fs=class extends xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rg.fromBufferAttribute(t,s),og.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rg.distanceTo(og);e.setAttribute("lineDistance",new zt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wa=class extends $n{constructor(e=[],t=_r,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fs=class extends $n{constructor(e,t,i=Ei,s,r,o,a=pn,l=pn,c,h=cs,u=1){if(h!==cs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends fs{constructor(e,t=Ei,i=_r,s,r,o=pn,a=pn,l,c=cs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yo=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function m(_,p,g,x,b,y,M,T,v,S,A){let w=y/v,E=M/S,C=y/2,L=M/2,R=T/2,N=v+1,F=S+1,O=0,W=0,z=new D;for(let $=0;$<F;$++){let j=$*E-L;for(let le=0;le<N;le++){let xe=le*w-C;z[_]=xe*x,z[p]=j*b,z[g]=R,c.push(z.x,z.y,z.z),z[_]=0,z[p]=0,z[g]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(le/v),u.push(1-$/S),O+=1}}for(let $=0;$<S;$++)for(let j=0;j<v;j++){let le=f+j+N*$,xe=f+j+N*($+1),K=f+(j+1)+N*($+1),ee=f+(j+1)+N*$;l.push(le,xe,ee),l.push(xe,K,ee),W+=6}a.addGroup(d,W,A),d+=W,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hc=new D,uc=new D,Uf=new D,fc=new yn,Aa=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(lo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:p,c:g}=fc;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),fc.getNormal(Uf),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let b=(x+1)%3,y=u[x],M=u[b],T=fc[h[x]],v=fc[h[b]],S=`${y}_${M}`,A=`${M}_${y}`,w=f.get(A);w?(Uf.dot(w.normal)<=r&&(d.push(T.x,T.y,T.z),d.push(v.x,v.y,v.z)),f.set(A,null)):f.has(S)||f.set(S,{index0:c[x],index1:c[b],normal:Uf.clone()})}}for(let m of f.values())if(m){let{index0:_,index1:p}=m;hc.fromBufferAttribute(a,_),uc.fromBufferAttribute(a,p),d.push(hc.x,hc.y,hc.z),d.push(uc.x,uc.y,uc.z)}this.setAttribute("position",new zt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ra=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-x,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let b=x+c*g,y=x+c*(g+1),M=x+1+c*(g+1),T=x+1+c*g;d.push(b,y,T),d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ca=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let x=[],b=g/i,y=o+b*a,M=e*Math.cos(y),T=Math.sqrt(e*e-M*M),v=0;g===0&&o===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let A=S/t,w=s+A*r;u.x=-T*Math.cos(w),u.y=M,u.z=T*Math.sin(w),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+v,1-b),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let b=h[g][x+1],y=h[g][x],M=h[g+1][x],T=h[g+1][x+1];(g!==0||o>0)&&d.push(b,y,T),(g!==i-1||l<Math.PI)&&d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ag(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ag(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=yr(n[t]);for(let s in i)e[s]=i[s]}return e}function ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var s0={clone:yr,merge:In},Kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kv,this.fragmentShader=Jv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fc=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pa=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oc=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends Os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=e,a=2*t-i;break;case Hf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,l=2*i-t;break;case Hf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,x=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+x*o[c+M]+b*o[l+M]+y*o[u+M];return r}},zc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Hc=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vc=class extends Os{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*f+m*2,x=u[g],b=u[g+1],y=e*f+m*2,M=h[y],T=h[y+1],v=Qv(i,t,x,M,s);r[m]=r0(v,_,b,T,p)}return r}};function r0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function jv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=r0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=jv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),dc(e.settings)&&(i.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case Bf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return Bf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;dc(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;dc(this.settings)&&(cg(this.settings.inTangents,e),cg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Rc;var Bs=class extends ei{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ga;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};Gc.prototype.ValueTypeName="color";var Wc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};Wc.prototype.ValueTypeName="number";var $c=class extends Os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ia=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ei{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ga;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};Xc.prototype.ValueTypeName="vector";var Vf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(hg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!hg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function hg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new qc,dr=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},Gf=class extends Error{constructor(e,t){super(e),this.response=t}},La=class extends dr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vf.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:i,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=as[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,_=0,p=new ReadableStream({start(g){x();function x(){u.read().then(({done:b,value:y})=>{if(b)g.close();else{_+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let T=0,v=h.length;T<v;T++){let S=h[T];S.onProgress&&S.onProgress(M)}g.enqueue(y),x()}},b=>{g.error(b)})}}});return new Response(p)}else throw new Gf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Vf.add(`file:${e}`,c);let h=as[e];delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),c;delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Da=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Na=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ff=new Le,ug=new D,fg=new D,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ug.setFromMatrixPosition(e.matrixWorld),t.position.copy(ug),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===uo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pc=new D,mc=new jn,Bi=new D,Ua=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pc,mc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new D,dg=new Re,pg=new Re,zn=class extends Ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,dg,pg),t.subVectors(pg,dg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends Ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wf=class extends Yc{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var so=-90,ro=1,vo=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new zn(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new zn(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new zn(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new zn(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new zn(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Zc=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ed="\\[\\]\\.:\\/",eS=new RegExp("["+Ed+"]","g"),Td="[^"+Ed+"]",tS="[^"+Ed.replace("\\.","")+"]",nS=/((?:WC+[\/:])*)/.source.replace("WC",Td),iS=/(WCOD+)?/.source.replace("WCOD",tS),sS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),rS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),oS=new RegExp("^"+nS+iS+sS+rS+"$"),aS=["material","materials","bones","map"],$f=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eS,"")}static parseTrackName(e){let t=oS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);aS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=$f;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QR=new Float32Array(1);var mg=new Le,Oa=class{constructor(e,t,i=0,s=1/0){this.ray=new Vn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mg),this}intersectObject(e,t=!0,i=[]){return Xf(e,this,i,t),i.sort(gg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Xf(e[s],this,i,t);return i.sort(gg),i}};function gg(n,e){return n.distance-e.distance}function Xf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xf(r[o],e,t,!0)}}var Ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},So=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ld=class Ld{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ld.prototype.isMatrix2=!0;var qf=Ld;var _g=new D,gc=new D,oo=new D,ao=new D,Of=new D,lS=new D,cS=new D,vn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_g.subVectors(e,this.start),gc.subVectors(this.end,this.start);let i=gc.dot(gc);if(i===0)return 0;let r=gc.dot(_g)/i;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=lS,i=cS){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;oo.subVectors(c,a),ao.subVectors(h,l),Of.subVectors(a,l);let u=oo.dot(oo),f=ao.dot(ao),d=ao.dot(Of);if(u<=s&&f<=s)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(u<=s)r=0,o=d/f,o=We(o,0,1);else{let m=oo.dot(Of);if(f<=s)o=0,r=We(-m/u,0,1);else{let _=oo.dot(ao),p=u*f-_*_;p!==0?r=We((_*d-m*f)/p,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=We(-m/u,0,1)):o>1&&(o=1,r=We((_-m)/u,0,1))}}return t.copy(a).addScaledVector(oo,r),i.copy(l).addScaledVector(ao,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ka=class extends Fs{constructor(e=10,t=10,i=4473924,s=8947848){i=new Be(i),s=new Be(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let _=f===r?i:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}let h=new Ct;h.setAttribute("position",new zt(l,3)),h.setAttribute("color",new zt(c,3));let u=new Hi({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var za=class extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ad(n,e,t,i){let s=hS(i);switch(t){case dd:return n*e;case md:return n*e/s.components*s.byteLength;case ih:return n*e/s.components*s.byteLength;case Hs:return n*e*2/s.components*s.byteLength;case sh:return n*e*2/s.components*s.byteLength;case pd:return n*e*3/s.components*s.byteLength;case Ri:return n*e*4/s.components*s.byteLength;case rh:return n*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case ch:return Math.max(n,16)*Math.max(e,8)/4;case oh:case lh:return Math.max(n,8)*Math.max(e,8)/2;case hh:case uh:case dh:case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:case qa:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dh:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ya:case Uh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hS(n){switch(n){case qn:case cd:return{byteLength:1,components:1};case Eo:case hd:case Ai:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case Ei:case eh:case Ti:return{byteLength:4,components:1};case ud:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function R0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _S(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yS=`#ifdef USE_ALPHAHASH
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
#endif`,vS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wS=`#ifdef USE_AOMAP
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
#endif`,ES=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TS=`#ifdef USE_BATCHING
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
#endif`,AS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IS=`#ifdef USE_IRIDESCENCE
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
#endif`,LS=`#ifdef USE_BUMPMAP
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
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,HS=`#define PI 3.141592653589793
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
} // validated`,VS=`vec3 transformedNormal = objectNormal;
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
#endif`,GS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$S=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qS="gl_FragColor = linearToOutputTexel( gl_FragColor );",YS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZS=`#ifdef USE_ENVMAP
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
#endif`,KS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QS=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sM=`#ifdef USE_GRADIENTMAP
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
}`,rM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pM=`PhysicalMaterial material;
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
#endif`,mM=`uniform sampler2D dfgLUT;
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
}`,gM=`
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
#endif`,_M=`#if defined( RE_IndirectDiffuse )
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
#endif`,xM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AM=`#if defined( USE_POINTS_UV )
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
#endif`,RM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IM=`#if defined( USE_MORPHCOLORS )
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
#endif`,LM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DM=`#ifdef USE_MORPHTARGETS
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
#endif`,NM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zM=`#ifdef USE_NORMALMAP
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
#endif`,HM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nb=`float getShadowMask() {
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
}`,ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xb=`uniform sampler2D t2D;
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
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform float backgroundBlurriness;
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
}`,Sb=`varying vec3 vWorldDirection;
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
}`,bb=`#include <common>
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
}`,wb=`#if DEPTH_PACKING == 3200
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`varying vec3 vWorldDirection;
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
}`,Cb=`uniform float scale;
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
}`,Ib=`#include <common>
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,Ub=`#define MATCAP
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
}`,Fb=`#define MATCAP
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
}`,Ob=`#define NORMAL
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
}`,Bb=`#define NORMAL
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
}`,kb=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Hb=`#define STANDARD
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
}`,Vb=`#define STANDARD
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
}`,Gb=`#define TOON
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
}`,Wb=`#define TOON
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
}`,Xb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Yb=`uniform vec3 color;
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
}`,Zb=`uniform float rotation;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:xS,alphahash_pars_fragment:yS,alphamap_fragment:vS,alphamap_pars_fragment:SS,alphatest_fragment:MS,alphatest_pars_fragment:bS,aomap_fragment:wS,aomap_pars_fragment:ES,batching_pars_vertex:TS,batching_vertex:AS,begin_vertex:RS,beginnormal_vertex:CS,bsdfs:PS,iridescence_fragment:IS,bumpmap_pars_fragment:LS,clipping_planes_fragment:DS,clipping_planes_pars_fragment:NS,clipping_planes_pars_vertex:US,clipping_planes_vertex:FS,color_fragment:OS,color_pars_fragment:BS,color_pars_vertex:kS,color_vertex:zS,common:HS,defaultnormal_vertex:VS,displacementmap_pars_vertex:GS,displacementmap_vertex:WS,emissivemap_fragment:$S,emissivemap_pars_fragment:XS,colorspace_fragment:qS,colorspace_pars_fragment:YS,envmap_fragment:ZS,envmap_common_pars_fragment:KS,envmap_pars_fragment:JS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:cM,envmap_vertex:QS,fog_vertex:eM,fog_pars_vertex:tM,fog_fragment:nM,fog_pars_fragment:iM,gradientmap_pars_fragment:sM,lightmap_pars_fragment:rM,lights_lambert_fragment:oM,lights_lambert_pars_fragment:aM,lights_pars_begin:lM,lights_toon_fragment:hM,lights_toon_pars_fragment:uM,lights_phong_fragment:fM,lights_phong_pars_fragment:dM,lights_physical_fragment:pM,lights_physical_pars_fragment:mM,lights_fragment_begin:gM,lights_fragment_maps:_M,lights_fragment_end:xM,lightprobes_pars_fragment:yM,logdepthbuf_fragment:vM,logdepthbuf_pars_fragment:SM,logdepthbuf_pars_vertex:MM,logdepthbuf_vertex:bM,map_fragment:wM,map_pars_fragment:EM,map_particle_fragment:TM,map_particle_pars_fragment:AM,metalnessmap_fragment:RM,metalnessmap_pars_fragment:CM,morphinstance_vertex:PM,morphcolor_vertex:IM,morphnormal_vertex:LM,morphtarget_pars_vertex:DM,morphtarget_vertex:NM,normal_fragment_begin:UM,normal_fragment_maps:FM,normal_pars_fragment:OM,normal_pars_vertex:BM,normal_vertex:kM,normalmap_pars_fragment:zM,clearcoat_normal_fragment_begin:HM,clearcoat_normal_fragment_maps:VM,clearcoat_pars_fragment:GM,iridescence_pars_fragment:WM,opaque_fragment:$M,packing:XM,premultiplied_alpha_fragment:qM,project_vertex:YM,dithering_fragment:ZM,dithering_pars_fragment:KM,roughnessmap_fragment:JM,roughnessmap_pars_fragment:jM,shadowmap_pars_fragment:QM,shadowmap_pars_vertex:eb,shadowmap_vertex:tb,shadowmask_pars_fragment:nb,skinbase_vertex:ib,skinning_pars_vertex:sb,skinning_vertex:rb,skinnormal_vertex:ob,specularmap_fragment:ab,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:hb,transmission_fragment:ub,transmission_pars_fragment:fb,uv_pars_fragment:db,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:_b,background_frag:xb,backgroundCube_vert:yb,backgroundCube_frag:vb,cube_vert:Sb,cube_frag:Mb,depth_vert:bb,depth_frag:wb,distance_vert:Eb,distance_frag:Tb,equirect_vert:Ab,equirect_frag:Rb,linedashed_vert:Cb,linedashed_frag:Pb,meshbasic_vert:Ib,meshbasic_frag:Lb,meshlambert_vert:Db,meshlambert_frag:Nb,meshmatcap_vert:Ub,meshmatcap_frag:Fb,meshnormal_vert:Ob,meshnormal_frag:Bb,meshphong_vert:kb,meshphong_frag:zb,meshphysical_vert:Hb,meshphysical_frag:Vb,meshtoon_vert:Gb,meshtoon_frag:Wb,points_vert:$b,points_frag:Xb,shadow_vert:qb,shadow_frag:Yb,sprite_vert:Zb,sprite_frag:Kb},Se={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},$i={basic:{uniforms:In([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:In([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:In([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:In([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:In([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:In([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:In([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:In([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:In([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:In([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:In([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:In([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:In([Se.lights,Se.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};$i.physical={uniforms:In([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Oh={r:0,b:0,g:0},Jb=new Le,C0=new ze;C0.set(-1,0,0,0,1,0,0,0,1);function jb(n,e,t,i,s,r){let o=new Be(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let y=x.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(x){let b=!1,y=d(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,b){let y=d(b);y&&y.isCubeTexture?(c===void 0&&(c=new Xn(new yo(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:yr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(C0),c.material.toneMapped=tt.getTransfer(y.colorSpace)!==xt,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xn(new Ra(2,2),new Vi({name:"BackgroundMaterial",uniforms:yr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,b){x.getRGB(Oh,wd(n)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Qb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,C,L,R,N){let F=!1,O=u(E,R,L,C);r!==O&&(r=O,c(r.object)),F=d(E,R,L,N),F&&m(E,R,L,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(E,C,L,R),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,C,L,R){let N=R.wireframe===!0,F=i[C.id];F===void 0&&(F={},i[C.id]=F);let O=E.isInstancedMesh===!0?E.id:0,W=F[O];W===void 0&&(W={},F[O]=W);let z=W[L.id];z===void 0&&(z={},W[L.id]=z);let $=z[N];return $===void 0&&($=f(l()),z[N]=$),$}function f(E){let C=[],L=[],R=[];for(let N=0;N<t;N++)C[N]=0,L[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:R,object:E,attributes:{},index:null}}function d(E,C,L,R){let N=r.attributes,F=C.attributes,O=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let j=N[z],le=F[z];if(le===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(le=E.instanceColor)),j===void 0||j.attribute!==le||le&&j.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function m(E,C,L,R){let N={},F=C.attributes,O=0,W=L.getAttributes();for(let z in W)if(W[z].location>=0){let j=F[z];j===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let le={};le.attribute=j,j&&j.data&&(le.data=j.data),N[z]=le,O++}r.attributes=N,r.attributesNum=O,r.index=R}function _(){let E=r.newAttributes;for(let C=0,L=E.length;C<L;C++)E[C]=0}function p(E){g(E,0)}function g(E,C){let L=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;L[E]=1,R[E]===0&&(n.enableVertexAttribArray(E),R[E]=1),N[E]!==C&&(n.vertexAttribDivisor(E,C),N[E]=C)}function x(){let E=r.newAttributes,C=r.enabledAttributes;for(let L=0,R=C.length;L<R;L++)C[L]!==E[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function b(E,C,L,R,N,F,O){O===!0?n.vertexAttribIPointer(E,C,L,N,F):n.vertexAttribPointer(E,C,L,R,N,F)}function y(E,C,L,R){_();let N=R.attributes,F=L.getAttributes(),O=C.defaultAttributeValues;for(let W in F){let z=F[W];if(z.location>=0){let $=N[W];if($===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),$!==void 0){let j=$.normalized,le=$.itemSize,xe=e.get($);if(xe===void 0)continue;let K=xe.buffer,ee=xe.type,oe=xe.bytesPerElement,we=ee===n.INT||ee===n.UNSIGNED_INT||$.gpuType===eh;if($.isInterleavedBufferAttribute){let he=$.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Mt=$.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ie=0;Ie<z.locationSize;Ie++)g(z.location+Ie,he.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)p(z.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ie=0;Ie<z.locationSize;Ie++)b(z.location+Ie,le/z.locationSize,ee,j,Fe*oe,(Mt+le/z.locationSize*Ie)*oe,we)}else{if($.isInstancedBufferAttribute){for(let he=0;he<z.locationSize;he++)g(z.location+he,$.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<z.locationSize;he++)p(z.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<z.locationSize;he++)b(z.location+he,le/z.locationSize,ee,j,le*oe,le/z.locationSize*he*oe,we)}}else if(O!==void 0){let j=O[W];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(z.location,j);break;case 3:n.vertexAttrib3fv(z.location,j);break;case 4:n.vertexAttrib4fv(z.location,j);break;default:n.vertexAttrib1fv(z.location,j)}}}}x()}function M(){A();for(let E in i){let C=i[E];for(let L in C){let R=C[L];for(let N in R){let F=R[N];for(let O in F)h(F[O].object),delete F[O];delete R[N]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let C=i[E.id];for(let L in C){let R=C[L];for(let N in R){let F=R[N];for(let O in F)h(F[O].object),delete F[O];delete R[N]}}delete i[E.id]}function v(E){for(let C in i){let L=i[C];for(let R in L){let N=L[R];if(N[E.id]===void 0)continue;let F=N[E.id];for(let O in F)h(F[O].object),delete F[O];delete N[E.id]}}}function S(E){for(let C in i){let L=i[C],R=E.isInstancedMesh===!0?E.id:0,N=L[R];if(N!==void 0){for(let F in N){let O=N[F];for(let W in O)h(O[W].object),delete O[W];delete N[F]}delete L[R],Object.keys(L).length===0&&delete i[C]}}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function ew(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ri&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==qn&&v!==Ti&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:T}}function nw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new nn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,b=x*4,y=g.clippingState||null;l.value=y,y=h(m,f,b,d);for(let M=0;M!==b;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Ja=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yo(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:mr});r.uniforms.tEquirect.value=t;let o=new Xn(s,r),a=t.minFilter;return t.minFilter===ds&&(t.minFilter=Hn),new vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},a0=256,iw=3,sw=20,P0=256,I0=16,rw=3,ow=new D,aw=new Be,kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Xn(new yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ow}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(aw));let p=new vo(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a0,Md(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===wo?this._setSize(e.image.length===0?a0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=l0(e,!1,!1),i=Math.log2(e)-iw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=l0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lw(),this._integrationMaterial=cw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/I0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-rw)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(P0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function l0(n,e,t){return new Ja(n,{minFilter:ds,generateMipmaps:e,type:Ai,colorSpace:_a,depthBuffer:t})}function ja(n,e,t){return new Vi({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Sn,blending:mr,depthTest:!1,depthWrite:!1})}function lw(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P0}u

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
	`)}function cw(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I0}},`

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
	`)}function hw(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sw}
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
	`)}function c0(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h0(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Jc||d===jc)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Ja(m.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Jc||d===jc,_=d===_r||d===wo;if(m||_){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new kh(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new kh(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Jc?f.mapping=_r:d===jc&&(f.mapping=wo),f}function l(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function fw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&pa("WebGLRenderer: "+i+" extension not supported."),s}}}function dw(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?ba:Ma,y=new b(Math.ceil(x/3)*6,1),M=y.array;if(_!==null){let v=_.array;g=_.version;for(let S=0,A=0;S<x;S+=3){let w=v[S+0],E=v[S+1],C=v[S+2];M[A++]=w,M[A++]=E,M[A++]=E,M[A++]=C,M[A++]=C,M[A++]=w}}else{g=p.version;for(let v=0,S=0;v<x;v+=3){let A=v+0,w=v+1,E=v+2;M[S++]=A,M[S++]=w,M[S++]=w,M[S++]=E,M[S++]=E,M[S++]=A}}y.version=g;let T=r.get(m);T&&e.remove(T),r.set(m,y)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function pw(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gw(n,e,t){let i=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*M*4*u),v=new va(T,y,M,u);v.type=Ti,v.needsUpdate=!0;let S=b*4;for(let w=0;w<u;w++){let E=p[w],C=g[w],L=x[w],R=y*M*4*w;for(let N=0;N<E.count;N++){let F=N*S;d===!0&&(s.fromBufferAttribute(E,N),T[R+F+0]=s.x,T[R+F+1]=s.y,T[R+F+2]=s.z,T[R+F+3]=0),m===!0&&(s.fromBufferAttribute(C,N),T[R+F+4]=s.x,T[R+F+5]=s.y,T[R+F+6]=s.z,T[R+F+7]=0),_===!0&&(s.fromBufferAttribute(L,N),T[R+F+8]=s.x,T[R+F+9]=s.y,T[R+F+10]=s.z,T[R+F+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Re(y,M)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _w(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var xw={[td]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[sd]:"ACES_FILMIC_TONE_MAPPING",[od]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};function yw(n,e,t,i,s,r){let o=new Qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xn(h,u),d=new pr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,b=[],y=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let v=0;v<b.length;v++){let S=b[v];S.setSize&&S.setSize(M,T)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let T=o.width,v=o.height;b.length>0&&a===null&&(a=new Qn(T,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(T,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new fs(T,v),r===!0&&(c.format=ps,c.type=xr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<b.length;A++){let w=b[A];w.setSize&&w.setSize(T,v),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(M,T){if(p||M.toneMapping===Gi&&b.length===0)return!1;if(x=T,T!==null){let v=T.width,S=T.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Gi,!0},this.hasRenderPass=function(){return y},this.end=function(M,T){M.toneMapping=g,p=!0;let v=o,S=a;for(let A=0;A<b.length;A++){let w=b[A];w.enabled!==!1&&(w.render(M,S,v,T),w.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,u.defines={},tt.getTransfer(m)===xt&&(u.defines.SRGB_TRANSFER="");let A=xw[_];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(x),M.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var L0=new $n,D0=new fs(1,1),N0=new Ea(1),U0=new va,F0=new Ic,O0=new wa,u0=[],f0=[],d0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function Ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=u0[s];if(r===void 0&&(r=new Float32Array(s),u0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vh(n,e){let t=f0[e];t===void 0&&(t=new Int32Array(e),f0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;m0.set(i),n.uniformMatrix2fv(this.addr,!1,m0),on(t,i)}}function Ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;p0.set(i),n.uniformMatrix3fv(this.addr,!1,p0),on(t,i)}}function Tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;d0.set(i),n.uniformMatrix4fv(this.addr,!1,d0),on(t,i)}}function Aw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function Iw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Gh(n){return n.version===0&&(n.compareFunction=xd,n.needsUpdate=!0),n}function Uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gh(D0):r=L0,t.setTexture2D(e||r,s)}function Fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||F0,s)}function Ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gh(N0):r=O0,t.setTextureCube(e||r,s)}function Bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||U0,s)}function kw(n){switch(n){case 5126:return vw;case 35664:return Sw;case 35665:return Mw;case 35666:return bw;case 35674:return ww;case 35675:return Ew;case 35676:return Tw;case 5124:case 35670:return Aw;case 35667:case 35671:return Rw;case 35668:case 35672:return Cw;case 35669:case 35673:return Pw;case 5125:return Iw;case 36294:return Lw;case 36295:return Dw;case 36296:return Nw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Bw}}function zw(n,e){n.uniform1fv(this.addr,e)}function Hw(n,e){let t=Ro(e,this.size,2);n.uniform2fv(this.addr,t)}function Vw(n,e){let t=Ro(e,this.size,3);n.uniform3fv(this.addr,t)}function Gw(n,e){let t=Ro(e,this.size,4);n.uniform4fv(this.addr,t)}function Ww(n,e){let t=Ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $w(n,e){let t=Ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xw(n,e){let t=Ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qw(n,e){n.uniform1iv(this.addr,e)}function Yw(n,e){n.uniform2iv(this.addr,e)}function Zw(n,e){n.uniform3iv(this.addr,e)}function Kw(n,e){n.uniform4iv(this.addr,e)}function Jw(n,e){n.uniform1uiv(this.addr,e)}function jw(n,e){n.uniform2uiv(this.addr,e)}function Qw(n,e){n.uniform3uiv(this.addr,e)}function eE(n,e){n.uniform4uiv(this.addr,e)}function tE(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gh(D0):o=L0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function nE(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||F0,r[o])}function iE(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gh(N0):o=O0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function sE(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||U0,r[o])}function rE(n){switch(n){case 5126:return zw;case 35664:return Hw;case 35665:return Vw;case 35666:return Gw;case 35674:return Ww;case 35675:return $w;case 35676:return Xw;case 5124:case 35670:return qw;case 35667:case 35671:return Yw;case 35668:case 35672:return Zw;case 35669:case 35673:return Kw;case 5125:return Jw;case 36294:return jw;case 36295:return Qw;case 36296:return eE;case 35678:case 36198:case 36298:case 36306:case 35682:return tE;case 35679:case 36299:case 36307:return nE;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return sE}}var Ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kw(t.type)}},Fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rE(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function g0(n,e){n.seq.push(e),n.map[e.id]=e}function oE(n,e,t){let i=n.name,s=i.length;for(Dd.lastIndex=0;;){let r=Dd.exec(i),o=Dd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){g0(t,c===void 0?new Ud(a,n,e):new Fd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Od(a),g0(t,u)),t=u}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);oE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aE=37297,lE=0;function cE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var x0=new ze;function hE(n){tt._getMatrix(x0,tt.workingColorSpace,n);let e=`mat3( ${x0.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function y0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cE(n.getShaderSource(e),a)}else return r}function uE(n,e){let t=hE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fE={[td]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[sd]:"ACESFilmic",[od]:"AgX",[ad]:"Neutral",[rd]:"Custom"};function dE(n,e){let t=fE[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new D;function pE(){tt.getLuminanceCoefficients(Bh);let n=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function gE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _E(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ka(n){return n!==""}function v0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(n){return n.replace(xE,yE)}function yE(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bd(t)}var vE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(n){return n.replace(vE,SE)}function SE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function b0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ME={[Ha]:"SHADOWMAP_TYPE_PCF",[Mo]:"SHADOWMAP_TYPE_VSM"};function bE(n){return ME[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wE={[wo]:"ENVMAP_MODE_REFRACTION"};function EE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TE={[ed]:"ENVMAP_BLENDING_MULTIPLY",[kg]:"ENVMAP_BLENDING_MIX",[zg]:"ENVMAP_BLENDING_ADD"};function AE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":TE[n.combine]||"ENVMAP_BLENDING_NONE"}function RE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=EE(t),u=AE(t),f=mE(t),d=gE(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(_=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Gi?dE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,uE("linearToOutputTexel",t.outputColorSpace),pE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Bd(o),o=v0(o,t),o=S0(o,t),a=Bd(a),a=v0(a,t),a=S0(a,t),o=M0(o),a=M0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+o,b=g+p+a,y=_0(s,s.VERTEX_SHADER,x),M=_0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(w){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(M)||"",R=E.trim(),N=C.trim(),F=L.trim(),O=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,M);else{let z=y0(s,y,"vertex"),$=y0(s,M,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+z+`
`+$)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(N===""||F==="")&&(W=!1);W&&(w.diagnostics={runnable:O,programLog:R,vertexShader:{log:N,prefix:_},fragmentShader:{log:F,prefix:p}})}s.deleteShader(y),s.deleteShader(M),v=new Ao(s,m),S=_E(s,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,aE)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lE++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}var CE=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zd(e),t.set(e,i)),i}},zd=class{constructor(e){this.id=CE++,this.code=e,this.usedTimes=0}};function PE(n){return n===Hs||n===qa||n===Ya}function IE(n,e,t,i,s,r){let o=new go,a=new kd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,A,w,E,C){let L=w.fog,R=E.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||N,F),W=f[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=$!==void 0?$.length:0,le=0;R.morphAttributes.position!==void 0&&(le=1),R.morphAttributes.normal!==void 0&&(le=2),R.morphAttributes.color!==void 0&&(le=3);let xe,K,ee,oe;if(W){let ve=$i[W];xe=ve.vertexShader,K=ve.fragmentShader}else{xe=v.vertexShader,K=v.fragmentShader;let ve=a.getVertexShaderStage(v),bt=a.getFragmentShaderStage(v);a.update(v,ve,bt),ee=ve.id,oe=bt.id}let we=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Fe=E.isInstancedMesh===!0,Mt=E.isBatchedMesh===!0,Ie=!!v.map,$e=!!v.matcap,ct=!!O,Je=ct&&O.isPMREMTexture===!0,Yt=!!v.aoMap,$t=!!v.lightMap,_n=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,Oi=!!v.displacementMap,hn=!!v.emissiveMap,oi=!!v.metalnessMap,ai=!!v.roughnessMap,li=v.anisotropy>0,G=v.clearcoat>0,ci=v.diffuseRoughness>0,Bt=v.dispersion>0,kt=v.retroreflectivity>0,ye=v.iridescence>0,tn=v.sheen>0,Oe=v.transmission>0,Ve=li&&!!v.anisotropyMap,U=G&&!!v.clearcoatMap,P=G&&!!v.clearcoatNormalMap,Y=G&&!!v.clearcoatRoughnessMap,re=ci&&!!v.diffuseRoughnessMap,se=ye&&!!v.iridescenceMap,ue=ye&&!!v.iridescenceThicknessMap,ge=tn&&!!v.sheenColorMap,te=tn&&!!v.sheenRoughnessMap,ne=!!v.specularMap,de=!!v.specularColorMap,k=!!v.specularIntensityMap,ie=Oe&&!!v.transmissionMap,Q=Oe&&!!v.thicknessMap,pe=!!v.gradientMap,ce=!!v.alphaMap,fe=v.alphaTest>0,Pe=!!v.alphaHash,Ye=!!v.extensions,ae=Gi;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ne=Je?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Xe={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:xe,fragmentShader:K,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Mt,batchingColor:Mt&&E._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&E.instanceColor!==null,instancingMorph:Fe&&E.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:$e,envMap:ct,envMapMode:ct&&O.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ne.length-1:null,envMapSize:Je?Ne[0].width:null,aoMap:Yt,lightMap:$t,bumpMap:_n,normalMap:Et,displacementMap:Oi,emissiveMap:hn,normalMapObjectSpace:Et&&v.normalMapType===Gg,normalMapTangentSpace:Et&&v.normalMapType===Fh,packedNormalMap:Et&&v.normalMapType===Fh&&PE(v.normalMap.format),metalnessMap:oi,roughnessMap:ai,anisotropy:li,anisotropyMap:Ve,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:Y,diffuseRoughness:ci,diffuseRoughnessMap:re,dispersion:Bt,retroreflection:kt,iridescence:ye,iridescenceMap:se,iridescenceThicknessMap:ue,sheen:tn,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:ne,specularColorMap:de,specularIntensityMap:k,transmission:Oe,transmissionMap:ie,thicknessMap:Q,gradientMap:pe,opaque:v.transparent===!1&&v.blending===bo&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:Pe,combine:v.combine,mapUv:Ie&&d(v.map.channel),aoMapUv:Yt&&d(v.aoMap.channel),lightMapUv:$t&&d(v.lightMap.channel),bumpMapUv:_n&&d(v.bumpMap.channel),normalMapUv:Et&&d(v.normalMap.channel),displacementMapUv:Oi&&d(v.displacementMap.channel),emissiveMapUv:hn&&d(v.emissiveMap.channel),metalnessMapUv:oi&&d(v.metalnessMap.channel),roughnessMapUv:ai&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:U&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(v.sheenRoughnessMap.channel),specularMapUv:ne&&d(v.specularMap.channel),specularColorMapUv:de&&d(v.specularColorMap.channel),specularIntensityMapUv:k&&d(v.specularIntensityMap.channel),transmissionMapUv:ie&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:ce&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Et||li),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!R.attributes.uv&&(Ie||ce),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:hn&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jt,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let S=f[v.type],A;if(S){let w=$i[S];A=s0.clone(w.uniforms)}else A=v.uniforms;return A}function b(v,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new RE(n,S,v,s),c.push(A),h.set(S,A)),A}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:T}}function LE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function DE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function w0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let b=a(f,d,m,_,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(f,d,m,_,p,g){let x=a(f,d,m,_,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||DE),i.length>1&&i.sort(d||w0),s.length>1&&s.sort(d||w0)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function NE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new E0,n.set(i,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function UE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function FE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var OE=0;function BE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kE(n){let e=new UE,t=FE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Le,o=new Le;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,b=0,y=0,M=0,T=0,v=0,S=0,A=0,w=0;c.sort(BE);for(let C=0,L=c.length;C<L;C++){let R=c[C],N=R.color,F=R.intensity,O=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Hs?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],F);w++}else if(R.isSunLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,j=t.get(R);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=W;let le=$.getViewportCount();for(let xe=0;xe<le;xe++)i.sunShadowMatrix[_+xe]=$.getMatrix(xe),i.sunShadowCascade[_+xe]=$._cascadeData[xe];_+=le,m++}i.sun[d]=z,d++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,j=t.get(R);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=z,p++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(F),z.distance=O,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[x]=z;let $=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,$.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=W,v++}x++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(N).multiplyScalar(F),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=z,b++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let $=R.shadow,j=t.get(R);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,T++}i.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(F),z.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[y]=z,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==b||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=b,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=w,i.version=OE++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let y=c[x];if(y.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function T0(n){let e=new kE(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new T0(n),e.set(s,[a])):r>=o.length?(a=new T0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var HE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VE=`uniform sampler2D shadow_pass;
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
}`,GE=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],WE=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],A0=new Le,Za=new D,Nd=new D;function $E(n,e,t){let i=new Us,s=new Re,r=new Re,o=new Ht,a=new Oc,l=new Bc,c={},h=t.maxTextureSize,u={[wi]:Sn,[Sn]:wi,[Jt]:Jt},f=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:HE,fragmentShader:VE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xn(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let g=this.type;this.render=function(T,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===vg&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let A=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(mr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=T.length;R<N;R++){let F=T[R],O=F.shadow;if(O===void 0){Ue("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Mo){if(F.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Qn(s.x,s.y,{format:Hs,type:Ai,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new fs(s.x,s.y,Ti),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=cs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn}else F.isPointLight?(O.map=new Ja(s.x),O.map.depthTexture=new Ea(s.x,Ei)):(O.map=new Qn(s.x,s.y),O.map.depthTexture=new fs(s.x,s.y,Ei)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=cs,this.type===Ha?(O.map.depthTexture.compareFunction=z?_d:gd,O.map.depthTexture.minFilter=Hn,O.map.depthTexture.magFilter=Hn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,S);let j=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let le=0;le<$;le++){let xe=O.getCamera(le);if(F.isPointLight){let K=O.camera,ee=O.matrix,oe=F.distance||K.far;oe!==K.far&&(K.far=oe,K.updateProjectionMatrix()),Za.setFromMatrixPosition(F.matrixWorld),K.position.copy(Za),Nd.copy(K.position),Nd.add(GE[le]),K.up.copy(WE[le]),K.lookAt(Nd),K.updateMatrixWorld(),ee.makeTranslation(-Za.x,-Za.y,-Za.z),A0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(A0,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,le),n.clear();else{le===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(le);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o)}i=O.getFrustum(le),y(v,S,xe,F,j,this.type)}O.isPointLightShadow!==!0&&this.type===Mo&&x(O,S),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(A,w,E)};function x(T,v){let S=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qn(s.x,s.y,{format:Hs,type:Ai}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,S,d,_,null)}function b(T,v,S,A){let w=null,E=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)w=E;else if(w=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=w.uuid,L=v.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let N=R[L];N===void 0&&(N=w.clone(),R[L]=N,v.addEventListener("dispose",M)),w=N}if(w.visible=v.visible,w.wireframe=v.wireframe,A===Mo?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:u[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=S}return w}function y(T,v,S,A,w,E){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Mo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let R=e.update(T),N=T.material;if(Array.isArray(N)){let F=R.groups;for(let O=0,W=F.length;O<W;O++){let z=F[O],$=N[z.materialIndex];if($&&$.visible){let j=b(T,$,A,E);T.onBeforeShadow(n,T,v,S,R,j,z),n.renderBufferDirect(S,null,R,j,T,z),T.onAfterShadow(n,T,v,S,R,j,z)}}}else if(N.visible){let F=b(T,N,A,E);T.onBeforeShadow(n,T,v,S,R,F,null),n.renderBufferDirect(S,null,R,F,T,null),T.onAfterShadow(n,T,v,S,R,F,null)}}let L=T.children;for(let R=0,N=L.length;R<N;R++)y(L[R],v,S,A,w,E)}function M(T){T.target.removeEventListener("dispose",M);for(let S in c){let A=c[S],w=T.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function XE(n,e){function t(){let k=!1,ie=new Ht,Q=null,pe=new Ht(0,0,0,0);return{setMask:function(ce){Q!==ce&&!k&&(n.colorMask(ce,ce,ce,ce),Q=ce)},setLocked:function(ce){k=ce},setClear:function(ce,fe,Pe,Ye,ae){ae===!0&&(ce*=Ye,fe*=Ye,Pe*=Ye),ie.set(ce,fe,Pe,Ye),pe.equals(ie)===!1&&(n.clearColor(ce,fe,Pe,Ye),pe.copy(ie))},reset:function(){k=!1,Q=null,pe.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,Q=null,pe=null,ce=null;return{setReversed:function(fe){if(ie!==fe){let Pe=e.get("EXT_clip_control");fe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ie=fe;let Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return ie},setTest:function(fe){fe?he(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(fe){Q!==fe&&!k&&(n.depthMask(fe),Q=fe)},setFunc:function(fe){if(ie&&(fe=e0[fe]),pe!==fe){switch(fe){case yc:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=fe}},setLocked:function(fe){k=fe},setClear:function(fe){ce!==fe&&(ce=fe,ie&&(fe=1-fe),n.clearDepth(fe))},reset:function(){k=!1,Q=null,pe=null,ce=null,ie=!1}}}function s(){let k=!1,ie=null,Q=null,pe=null,ce=null,fe=null,Pe=null,Ye=null,ae=null;return{setTest:function(Ne){k||(Ne?he(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ne){ie!==Ne&&!k&&(n.stencilMask(Ne),ie=Ne)},setFunc:function(Ne,Xe,ve){(Q!==Ne||pe!==Xe||ce!==ve)&&(n.stencilFunc(Ne,Xe,ve),Q=Ne,pe=Xe,ce=ve)},setOp:function(Ne,Xe,ve){(fe!==Ne||Pe!==Xe||Ye!==ve)&&(n.stencilOp(Ne,Xe,ve),fe=Ne,Pe=Xe,Ye=ve)},setLocked:function(Ne){k=Ne},setClear:function(Ne){ae!==Ne&&(n.clearStencil(Ne),ae=Ne)},reset:function(){k=!1,ie=null,Q=null,pe=null,ce=null,fe=null,Pe=null,Ye=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,b=null,y=null,M=null,T=null,v=null,S=new Be(0,0,0),A=0,w=!1,E=null,C=null,L=null,R=null,N=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=W>=2);let $=null,j={},le=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),K=new Ht().fromArray(le),ee=new Ht().fromArray(xe);function oe(k,ie,Q,pe){let ce=new Uint8Array(4),fe=n.createTexture();n.bindTexture(k,fe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Q;Pe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ie+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return fe}let we={};we[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(ho),_n(!1),Et(Yf),he(n.CULL_FACE),Yt(mr);function he(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Fe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Mt(k,ie){return f[k]!==ie?(n.bindFramebuffer(k,ie),f[k]=ie,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ie),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ie(k,ie){let Q=m,pe=!1;if(k){Q=d.get(ie),Q===void 0&&(Q=[],d.set(ie,Q));let ce=k.textures;if(Q.length!==ce.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Pe=ce.length;fe<Pe;fe++)Q[fe]=n.COLOR_ATTACHMENT0+fe;Q.length=ce.length,pe=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,pe=!0);pe&&n.drawBuffers(Q)}function $e(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let ct={[gr]:n.FUNC_ADD,[Mg]:n.FUNC_SUBTRACT,[bg]:n.FUNC_REVERSE_SUBTRACT};ct[wg]=n.MIN,ct[Eg]=n.MAX;let Je={[Tg]:n.ZERO,[Ag]:n.ONE,[Rg]:n.SRC_COLOR,[jf]:n.SRC_ALPHA,[Ng]:n.SRC_ALPHA_SATURATE,[Lg]:n.DST_COLOR,[Pg]:n.DST_ALPHA,[Cg]:n.ONE_MINUS_SRC_COLOR,[Qf]:n.ONE_MINUS_SRC_ALPHA,[Dg]:n.ONE_MINUS_DST_COLOR,[Ig]:n.ONE_MINUS_DST_ALPHA,[Ug]:n.CONSTANT_COLOR,[Fg]:n.ONE_MINUS_CONSTANT_COLOR,[Og]:n.CONSTANT_ALPHA,[Bg]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(k,ie,Q,pe,ce,fe,Pe,Ye,ae,Ne){if(k===mr){p===!0&&(Fe(n.BLEND),p=!1);return}if(p===!1&&(he(n.BLEND),p=!0),k!==Sg){if(k!==g||Ne!==w){if((x!==gr||M!==gr)&&(n.blendEquation(n.FUNC_ADD),x=gr,M=gr),Ne)switch(k){case bo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",k);break}else switch(k){case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kf:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",k);break}b=null,y=null,T=null,v=null,S.set(0,0,0),A=0,g=k,w=Ne}return}ce=ce||ie,fe=fe||Q,Pe=Pe||pe,(ie!==x||ce!==M)&&(n.blendEquationSeparate(ct[ie],ct[ce]),x=ie,M=ce),(Q!==b||pe!==y||fe!==T||Pe!==v)&&(n.blendFuncSeparate(Je[Q],Je[pe],Je[fe],Je[Pe]),b=Q,y=pe,T=fe,v=Pe),(Ye.equals(S)===!1||ae!==A)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ae),S.copy(Ye),A=ae),g=k,w=!1}function $t(k,ie){k.side===Jt?Fe(n.CULL_FACE):he(n.CULL_FACE);let Q=k.side===Sn;ie&&(Q=!Q),_n(Q),k.blending===bo&&k.transparent===!1?Yt(mr):Yt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let pe=k.stencilWrite;a.setTest(pe),pe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),hn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function _n(k){E!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),E=k)}function Et(k){k!==xg?(he(n.CULL_FACE),k!==C&&(k===Yf?n.cullFace(n.BACK):k===yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),C=k}function Oi(k){k!==L&&(O&&n.lineWidth(k),L=k)}function hn(k,ie,Q){k?(he(n.POLYGON_OFFSET_FILL),(R!==ie||N!==Q)&&(R=ie,N=Q,o.getReversed()&&(ie=-ie,Q=-Q),n.polygonOffset(ie,Q))):Fe(n.POLYGON_OFFSET_FILL)}function oi(k){k?he(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function ai(k){k===void 0&&(k=n.TEXTURE0+F-1),$!==k&&(n.activeTexture(k),$=k)}function li(k,ie,Q){Q===void 0&&($===null?Q=n.TEXTURE0+F-1:Q=$);let pe=j[Q];pe===void 0&&(pe={type:void 0,texture:void 0},j[Q]=pe),(pe.type!==k||pe.texture!==ie)&&($!==Q&&(n.activeTexture(Q),$=Q),n.bindTexture(k,ie||we[k]),pe.type=k,pe.texture=ie)}function G(){let k=j[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ci(){try{n.compressedTexImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function Bt(){try{n.compressedTexImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function kt(){try{n.texSubImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function ye(){try{n.texSubImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function tn(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function Ve(){try{n.texStorage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function U(){try{n.texStorage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function P(){try{n.texImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function Y(){try{n.texImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function re(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function se(k,ie){u[k]!==ie&&(n.pixelStorei(k,ie),u[k]=ie)}function ue(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function ge(k){ee.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function te(k,ie){let Q=c.get(ie);Q===void 0&&(Q=new WeakMap,c.set(ie,Q));let pe=Q.get(k);pe===void 0&&(pe=n.getUniformBlockIndex(ie,k.name),n.uniformBlockBinding(ie,pe,pe),Q.set(k,pe))}function ne(k,ie,Q){let ce=c.get(ie).get(k);l[ce]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,Q),l[ce]=Q)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,b=null,y=null,M=null,T=null,v=null,S=new Be(0,0,0),A=0,w=!1,E=null,C=null,L=null,R=null,N=null,K.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Fe,bindFramebuffer:Mt,drawBuffers:Ie,useProgram:$e,setBlending:Yt,setMaterial:$t,setFlipSided:_n,setCullFace:Et,setLineWidth:Oi,setPolygonOffset:hn,setScissorTest:oi,activeTexture:ai,bindTexture:li,unbindTexture:G,compressedTexImage2D:ci,compressedTexImage3D:Bt,texImage2D:P,texImage3D:Y,pixelStorei:se,getParameter:re,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:Ve,texStorage3D:U,texSubImage2D:kt,texSubImage3D:ye,compressedTexSubImage2D:tn,compressedTexSubImage3D:Oe,scissor:ue,viewport:ge,reset:de}}function qE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,P){return p?new OffscreenCanvas(U,P):ya("canvas")}function x(U,P,Y){let re=1,se=Ve(U);if((se.width>Y||se.height>Y)&&(re=Y/Math.max(se.width,se.height)),re<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ue=Math.floor(re*se.width),ge=Math.floor(re*se.height);f===void 0&&(f=g(ue,ge));let te=P?g(ue,ge):f;return te.width=ue,te.height=ge,te.getContext("2d").drawImage(U,0,0,ue,ge),Ue("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ue+"x"+ge+")."),te}else return"data"in U&&Ue("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),U;return U}function b(U){return U.generateMipmaps}function y(U){n.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(U,P,Y,re,se,ue=!1){if(U!==null){if(n[U]!==void 0)return n[U];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=P;if(P===n.RED&&(Y===n.FLOAT&&(te=n.R32F),Y===n.HALF_FLOAT&&(te=n.R16F),Y===n.UNSIGNED_BYTE&&(te=n.R8),Y===n.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),Y===n.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),P===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.R8UI),Y===n.UNSIGNED_SHORT&&(te=n.R16UI),Y===n.UNSIGNED_INT&&(te=n.R32UI),Y===n.BYTE&&(te=n.R8I),Y===n.SHORT&&(te=n.R16I),Y===n.INT&&(te=n.R32I)),P===n.RG&&(Y===n.FLOAT&&(te=n.RG32F),Y===n.HALF_FLOAT&&(te=n.RG16F),Y===n.UNSIGNED_BYTE&&(te=n.RG8),Y===n.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),Y===n.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RG8UI),Y===n.UNSIGNED_SHORT&&(te=n.RG16UI),Y===n.UNSIGNED_INT&&(te=n.RG32UI),Y===n.BYTE&&(te=n.RG8I),Y===n.SHORT&&(te=n.RG16I),Y===n.INT&&(te=n.RG32I)),P===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Y===n.UNSIGNED_INT&&(te=n.RGB32UI),Y===n.BYTE&&(te=n.RGB8I),Y===n.SHORT&&(te=n.RGB16I),Y===n.INT&&(te=n.RGB32I)),P===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Y===n.UNSIGNED_INT&&(te=n.RGBA32UI),Y===n.BYTE&&(te=n.RGBA8I),Y===n.SHORT&&(te=n.RGBA16I),Y===n.INT&&(te=n.RGBA32I)),P===n.RGB&&(Y===n.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),Y===n.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),P===n.RGBA){let ne=ue?xa:tt.getTransfer(se);Y===n.FLOAT&&(te=n.RGBA32F),Y===n.HALF_FLOAT&&(te=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(te=ne===xt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),Y===n.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(U,P){let Y;return U?P===null||P===Ei||P===xr?Y=n.DEPTH24_STENCIL8:P===Ti?Y=n.DEPTH32F_STENCIL8:P===Eo&&(Y=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ei||P===xr?Y=n.DEPTH_COMPONENT24:P===Ti?Y=n.DEPTH_COMPONENT32F:P===Eo&&(Y=n.DEPTH_COMPONENT16),Y}function S(U,P){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==pn&&U.minFilter!==Hn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function A(U){let P=new WeakRef(U);i.get(U).__ref=P,m.add(P),_.register(U,P,P)}function w(U){let P=i.get(U).__ref;P!==void 0&&(m.delete(P),_.unregister(P))}function E(U){L(U.target)}function C(U){R(U.target)}function L(U){U.removeEventListener("dispose",E),w(U),F(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function R(U){U.removeEventListener("dispose",C),w(U),W(U)}function N(){for(let U of m){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?R(P):L(P))}m.clear(),u.clear()}function F(U){let P=i.get(U);if(P.__webglInit===void 0)return;let Y=U.source,re=d.get(Y);if(re){let se=re[P.__cacheKey];se.usedTimes--,se.usedTimes===0&&O(U),Object.keys(re).length===0&&d.delete(Y)}i.remove(U)}function O(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let Y=U.source,re=d.get(Y);delete re[P.__cacheKey],o.memory.textures--}function W(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Y=U.depthTexture;if(Y&&Y.renderTarget===U&&L(Y),U.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(P.__webglFramebuffer[se]))for(let ue=0;ue<P.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(P.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(P.__webglFramebuffer[se]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[se])}else{if(Array.isArray(P.__webglFramebuffer))for(let se=0;se<P.__webglFramebuffer.length;se++)n.deleteFramebuffer(P.__webglFramebuffer[se]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let se=0;se<P.__webglColorRenderbuffer.length;se++)P.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[se]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let re=U.textures;for(let se=0,ue=re.length;se<ue;se++){let ge=i.get(re[se]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(re[se])}i.remove(U)}let z=0;function $(){z=0}function j(){return z}function le(U){z=U}function xe(){let U=z;return U>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function K(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function ee(U,P){let Y=i.get(U);if(U.isVideoTexture&&tn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){let re=U.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(Y,U,P);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+P)}function oe(U,P){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){$t(Y,U,P);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+P)}function we(U,P){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){$t(Y,U,P);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+P)}function he(U,P){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){_n(Y,U,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+P)}let Fe={[Tc]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},Mt={[pn]:n.NEAREST,[Hg]:n.NEAREST_MIPMAP_NEAREST,[Va]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},Ie={[$g]:n.NEVER,[xd]:n.ALWAYS,[Xg]:n.LESS,[gd]:n.LEQUAL,[qg]:n.EQUAL,[_d]:n.GEQUAL,[Yg]:n.GREATER,[Zg]:n.NOTEQUAL};function $e(U,P){if(P.type===Ti&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Hn||P.magFilter===Qc||P.magFilter===Va||P.magFilter===ds||P.minFilter===Hn||P.minFilter===Qc||P.minFilter===Va||P.minFilter===ds)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Fe[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Fe[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Fe[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Mt[P.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Mt[P.minFilter]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ie[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===pn||P.minFilter!==Va&&P.minFilter!==ds||P.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ct(U,P){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",E),A(P));let re=P.source,se=d.get(re);se===void 0&&(se={},d.set(re,se));let ue=K(P);if(ue!==U.__cacheKey){se[ue]===void 0&&(se[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[ue].usedTimes++;let ge=se[U.__cacheKey];ge!==void 0&&(se[U.__cacheKey].usedTimes--,ge.usedTimes===0&&O(P)),U.__cacheKey=ue,U.__webglTexture=se[ue].texture}return Y}function Je(U,P,Y){return Math.floor(Math.floor(U/Y)/P)}function Yt(U,P,Y,re){let ue=U.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,Y,re,P.data);else{ue.sort((k,ie)=>k.start-ie.start);let ge=0;for(let k=1;k<ue.length;k++){let ie=ue[ge],Q=ue[k],pe=ie.start+ie.count,ce=Je(Q.start,P.width,4),fe=Je(ie.start,P.width,4);Q.start<=pe+1&&ce===fe&&Je(Q.start+Q.count-1,P.width,4)===ce?ie.count=Math.max(ie.count,Q.start+Q.count-ie.start):(++ge,ue[ge]=Q)}ue.length=ge+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let k=0,ie=ue.length;k<ie;k++){let Q=ue[k],pe=Math.floor(Q.start/4),ce=Math.ceil(Q.count/4),fe=pe%P.width,Pe=Math.floor(pe/P.width),Ye=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,fe,Pe,Ye,ae,Y,re,P.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function $t(U,P,Y){let re=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(re=n.TEXTURE_3D);let se=ct(U,P),ue=P.source;t.bindTexture(re,U.__webglTexture,n.TEXTURE0+Y);let ge=i.get(ue);if(ue.version!==ge.__version||se===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ae=tt.getPrimaries(tt.workingColorSpace),Ne=P.colorSpace===ms?null:tt.getPrimaries(P.colorSpace),Xe=P.colorSpace===ms||ae===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ne=x(P.image,!1,s.maxTextureSize);ne=Oe(P,ne);let de=r.convert(P.format,P.colorSpace),k=r.convert(P.type),ie=T(P.internalFormat,de,k,P.normalized,P.colorSpace,P.isVideoTexture);$e(re,P);let Q,pe=P.mipmaps,ce=P.isVideoTexture!==!0,fe=ge.__version===void 0||se===!0,Pe=ue.dataReady,Ye=S(P,ne);if(P.isDepthTexture)ie=v(P.format===ps,P.type),fe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,de,k,null));else if(P.isDataTexture)if(pe.length>0){ce&&fe&&t.texStorage2D(n.TEXTURE_2D,Ye,ie,pe[0].width,pe[0].height);for(let ae=0,Ne=pe.length;ae<Ne;ae++)Q=pe[ae],ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,de,k,Q.data):t.texImage2D(n.TEXTURE_2D,ae,ie,Q.width,Q.height,0,de,k,Q.data);P.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(n.TEXTURE_2D,Ye,ie,ne.width,ne.height),Pe&&Yt(P,ne,de,k)):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,de,k,ne.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ie,pe[0].width,pe[0].height,ne.depth);for(let ae=0,Ne=pe.length;ae<Ne;ae++)if(Q=pe[ae],P.format!==Ri)if(de!==null)if(ce){if(Pe)if(P.layerUpdates.size>0){let Xe=Ad(Q.width,Q.height,P.format,P.type);for(let ve of P.layerUpdates){let bt=Q.data.subarray(ve*Xe/Q.data.BYTES_PER_ELEMENT,(ve+1)*Xe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ve,Q.width,Q.height,1,de,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ne.depth,de,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ie,Q.width,Q.height,ne.depth,0,Q.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ne.depth,de,k,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ie,Q.width,Q.height,ne.depth,0,de,k,Q.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(n.TEXTURE_2D,Ye,ie,pe[0].width,pe[0].height);for(let ae=0,Ne=pe.length;ae<Ne;ae++)Q=pe[ae],P.format!==Ri?de!==null?ce?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,de,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ie,Q.width,Q.height,0,Q.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,de,k,Q.data):t.texImage2D(n.TEXTURE_2D,ae,ie,Q.width,Q.height,0,de,k,Q.data)}else if(P.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ie,ne.width,ne.height,ne.depth),Pe)if(P.layerUpdates.size>0){let ae=Ad(ne.width,ne.height,P.format,P.type);for(let Ne of P.layerUpdates){let Xe=ne.data.subarray(Ne*ae/ne.data.BYTES_PER_ELEMENT,(Ne+1)*ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ne.width,ne.height,1,de,k,Xe)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,k,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,de,k,ne.data);else if(P.isData3DTexture)ce?(fe&&t.texStorage3D(n.TEXTURE_3D,Ye,ie,ne.width,ne.height,ne.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,k,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,de,k,ne.data);else if(P.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(n.TEXTURE_2D,Ye,ie,ne.width,ne.height);else{let ae=ne.width,Ne=ne.height;for(let Xe=0;Xe<Ye;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ie,ae,Ne,0,de,k,null),ae>>=1,Ne>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ne.parentNode!==ae){ae.appendChild(ne),u.add(P),ae.onpaint=Ne=>{let Xe=Ne.changedElements;for(let ve of u)Xe.includes(ve.image)&&(ve.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Xe=n.RGBA,ve=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ve,bt,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ce&&fe){let ae=Ve(pe[0]);t.texStorage2D(n.TEXTURE_2D,Ye,ie,ae.width,ae.height)}for(let ae=0,Ne=pe.length;ae<Ne;ae++)Q=pe[ae],ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,k,Q):t.texImage2D(n.TEXTURE_2D,ae,ie,de,k,Q);P.generateMipmaps=!1}else if(ce){if(fe){let ae=Ve(ne);t.texStorage2D(n.TEXTURE_2D,Ye,ie,ae.width,ae.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,k,ne)}else t.texImage2D(n.TEXTURE_2D,0,ie,de,k,ne);b(P)&&P.mipmapsAutoUpdate===!0&&y(re),ge.__version=ue.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function _n(U,P,Y){if(P.image.length!==6)return;let re=ct(U,P),se=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Y);let ue=i.get(se);if(se.version!==ue.__version||re===!0){t.activeTexture(n.TEXTURE0+Y);let ge=tt.getPrimaries(tt.workingColorSpace),te=P.colorSpace===ms?null:tt.getPrimaries(P.colorSpace),ne=P.colorSpace===ms||ge===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let de=P.isCompressedTexture||P.image[0].isCompressedTexture,k=P.image[0]&&P.image[0].isDataTexture,ie=[];for(let ve=0;ve<6;ve++)!de&&!k?ie[ve]=x(P.image[ve],!0,s.maxCubemapSize):ie[ve]=k?P.image[ve].image:P.image[ve],ie[ve]=Oe(P,ie[ve]);let Q=ie[0],pe=r.convert(P.format,P.colorSpace),ce=r.convert(P.type),fe=T(P.internalFormat,pe,ce,P.normalized,P.colorSpace),Pe=P.isVideoTexture!==!0,Ye=ue.__version===void 0||re===!0,ae=se.dataReady,Ne=S(P,Q);$e(n.TEXTURE_CUBE_MAP,P);let Xe;if(P.isDepthTexture){if(fe=v(P.format===ps,P.type),Ye)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,Q.width,Q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,Q.width,Q.height,0,pe,ce,null)}else if(de){Pe&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,fe,Q.width,Q.height);for(let ve=0;ve<6;ve++){Xe=ie[ve].mipmaps;for(let bt=0;bt<Xe.length;bt++){let un=Xe[bt];P.format!==Ri?pe!==null?Pe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,0,0,un.width,un.height,pe,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,fe,un.width,un.height,0,un.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,0,0,un.width,un.height,pe,ce,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,fe,un.width,un.height,0,pe,ce,un.data)}}}else{if(Xe=P.mipmaps,Pe&&Ye){Xe.length>0&&Ne++;let ve=Ve(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(k){Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie[ve].width,ie[ve].height,pe,ce,ie[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,ie[ve].width,ie[ve].height,0,pe,ce,ie[ve].data);for(let bt=0;bt<Xe.length;bt++){let Rs=Xe[bt].image[ve].image;Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,0,0,Rs.width,Rs.height,pe,ce,Rs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,fe,Rs.width,Rs.height,0,pe,ce,Rs.data)}}else{Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe,ce,ie[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,pe,ce,ie[ve]);for(let bt=0;bt<Xe.length;bt++){let un=Xe[bt];Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,0,0,pe,ce,un.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,fe,pe,ce,un.image[ve])}}}b(P)&&P.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ue.__version=se.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Et(U,P,Y,re,se,ue){let ge=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),ne=T(Y.internalFormat,ge,te,Y.normalized,Y.colorSpace),de=i.get(P),k=i.get(Y);if(k.__renderTarget=P,!de.__hasExternalTextures){let ie=Math.max(1,P.width>>ue),Q=Math.max(1,P.height>>ue);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ue,ne,ie,Q,P.depth,0,ge,te,null):t.texImage2D(se,ue,ne,ie,Q,0,ge,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ye(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,se,k.__webglTexture,0,kt(P)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,se,k.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oi(U,P,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let re=P.depthTexture,se=re&&re.isDepthTexture?re.type:null,ue=v(P.stencilBuffer,se),ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(P),ue,P.width,P.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(P),ue,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ue,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,U)}else{let re=P.textures;for(let se=0;se<re.length;se++){let ue=re[se],ge=r.convert(ue.format,ue.colorSpace),te=r.convert(ue.type),ne=T(ue.internalFormat,ge,te,ue.normalized,ue.colorSpace);ye(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(P),ne,P.width,P.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(P),ne,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ne,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function hn(U,P,Y){let re=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(P.depthTexture);se.__renderTarget=P;let ue=re?P.depthTexture.image[0]:P.depthTexture.image;(!se.__webglTexture||ue.width!==P.width||ue.height!==P.height)&&(ue.width=P.width,ue.height=P.height,P.depthTexture.needsUpdate=!0),re?he(P.depthTexture,0):ee(P.depthTexture,0);let ge=se.__webglTexture,te=kt(P),ne=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,de=P.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===cs)ye(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,ge,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,ge,0);else if(P.depthTexture.format===ps)ye(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,ge,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(U){let P=i.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let re=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),re){let se=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),P.__depthDisposeCallback=se}P.__boundDepthTexture=re}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(Y)for(let re=0;re<6;re++)hn(P.__webglFramebuffer[re],U,re);else U.texture.mipmaps.length>0?hn(P.__webglFramebuffer[0],U,0):hn(P.__webglFramebuffer,U,0);else if(Y){P.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[re]),P.__webglDepthbuffer[re]===void 0)P.__webglDepthbuffer[re]=n.createRenderbuffer(),Oi(P.__webglDepthbuffer[re],U,!1);else{let se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Oi(P.__webglDepthbuffer,U,!1);else{let se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ai(U,P,Y){let re=i.get(U);P!==void 0&&Et(re.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&oi(U)}function li(U){let P=U.texture,Y=i.get(U),re=i.get(P);U.addEventListener("dispose",C),A(U);let se=U.textures,ue=U.isWebGLCubeRenderTarget===!0,ge=se.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=P.version,o.memory.textures++),ue){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(P.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let ne=0;ne<P.mipmaps.length;ne++)Y.__webglFramebuffer[te][ne]=n.createFramebuffer()}else Y.__webglFramebuffer[te]=n.createFramebuffer()}else{if(P.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<P.mipmaps.length;te++)Y.__webglFramebuffer[te]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ge)for(let te=0,ne=se.length;te<ne;te++){let de=i.get(se[te]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ye(U)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];Y.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);let de=r.convert(ne.format,ne.colorSpace),k=r.convert(ne.type),ie=T(ne.internalFormat,de,k,ne.normalized,ne.colorSpace,U.isXRRenderTarget===!0),Q=kt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ie,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Oi(Y.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),$e(n.TEXTURE_CUBE_MAP,P);for(let te=0;te<6;te++)if(P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)Et(Y.__webglFramebuffer[te][ne],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Et(Y.__webglFramebuffer[te],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(P)?y(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,ne=se.length;te<ne;te++){let de=se[te],k=i.get(de),ie=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ie=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,k.__webglTexture),$e(ie,de),Et(Y.__webglFramebuffer,U,de,n.COLOR_ATTACHMENT0+te,ie,0),b(de)&&y(ie)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(te=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,re.__webglTexture),$e(te,P),P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)Et(Y.__webglFramebuffer[ne],U,P,n.COLOR_ATTACHMENT0,te,ne);else Et(Y.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,te,0);b(P)?y(te):P.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&oi(U)}function G(U){let P=U.textures;for(let Y=0,re=P.length;Y<re;Y++){let se=P[Y];if(b(se)&&se.mipmapsAutoUpdate===!0){let ue=M(U),ge=i.get(se).__webglTexture;t.bindTexture(ue,ge),y(ue),t.unbindTexture()}}}let ci=[];function Bt(U){if(U.samples>0){if(ye(U)===!1){let P=U.textures,Y=U.width,re=U.height,se=n.COLOR_BUFFER_BIT,ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(U),te=P.length>1;if(te)for(let de=0;de<P.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<P.length;de++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let k=i.get(P[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,Y,re,0,0,Y,re,se,n.NEAREST),l===!0&&(ci.length=0,ci.push(n.COLOR_ATTACHMENT0+de),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ci.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ci))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let de=0;de<P.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let k=i.get(P[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function kt(U){return Math.min(s.maxSamples,U.samples)}function ye(U){let P=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function tn(U){let P=o.render.frame;h.get(U)!==P&&(h.set(U,P),U.update())}function Oe(U,P){let Y=U.colorSpace,re=U.format,se=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==_a&&Y!==ms&&(tt.getTransfer(Y)===xt?(re!==Ri||se!==qn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",Y)),P}function Ve(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=le,this.setTexture2D=ee,this.setTexture2DArray=oe,this.setTexture3D=we,this.setTextureCube=he,this.rebindTextures=ai,this.setupRenderTarget=li,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ye,this.dispose=N}function YE(n,e){function t(i,s=ms){let r,o=tt.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cd)return n.BYTE;if(i===hd)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Ai)return n.HALF_FLOAT;if(i===dd)return n.ALPHA;if(i===pd)return n.RGB;if(i===Ri)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===md)return n.RED;if(i===ih)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===sh)return n.RG_INTEGER;if(i===rh)return n.RGBA_INTEGER;if(i===Ga||i===Wa||i===$a||i===Xa)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===uh||i===fh||i===dh||i===ph||i===qa||i===mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===uh)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return r.COMPRESSED_R11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gh||i===_h||i===xh||i===yh||i===vh||i===Sh||i===Mh||i===bh||i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Ih||i===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ph)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Nh||i===Ya||i===Uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ZE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KE=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:ZE,fragmentShader:KE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xn(new Ra(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Hd,g={},x=t.getContextAttributes(),b=null,y=null,M=[],T=[],v=new Re,S=null,A=null,w=new zn;w.viewport=new Ht;let E=new zn;E.viewport=new Ht;let C=[w,E],L=new Zc,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=M[K];return ee===void 0&&(ee=new _o,M[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=M[K];return ee===void 0&&(ee=new _o,M[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=M[K];return ee===void 0&&(ee=new _o,M[K]=ee),ee.getHandSpace()};function F(K){let ee=T.indexOf(K.inputSource);if(ee===-1)return;let oe=M[ee];oe!==void 0&&(oe.update(K.inputSource,K.frame,c||o),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let K=0;K<M.length;K++){let ee=T[K];ee!==null&&(T[K]=null,M[K].disconnect(ee))}R=null,N=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?ps:cs,we=x.stencil?xr:Ei);let Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qn(f.textureWidth,f.textureHeight,{format:Ri,type:qn,depthTexture:new fs(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(K){for(let ee=0;ee<K.removed.length;ee++){let oe=K.removed[ee],we=T.indexOf(oe);we>=0&&(T[we]=null,M[we].disconnect(oe))}for(let ee=0;ee<K.added.length;ee++){let oe=K.added[ee],we=T.indexOf(oe);if(we===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=T.length){T.push(oe),we=Fe;break}else if(T[Fe]===null){T[Fe]=oe,we=Fe;break}if(we===-1)break}let he=M[we];he&&he.connect(oe)}}function z(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ee=K.near,oe=K.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),L.near=E.near=w.near=ee,L.far=E.far=w.far=oe,(R!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,N=L.far),L.layers.mask=K.layers.mask|6,w.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let we=K.parent,he=L.cameras;z(L,we);for(let Fe=0;Fe<he.length;Fe++)z(he[Fe],we);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),$(K,L,we)};function $(K,ee,oe){oe===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=po*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let j=null;function le(K,ee){if(h=ee.getViewerPose(c||o),m=ee,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let we=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Ie=0;Ie<oe.length;Ie++){let $e=oe[Ie],ct=null;if(d!==null)ct=d.getViewport($e);else{let Yt=u.getViewSubImage(f,$e);ct=Yt.viewport,Ie===0&&(e.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(y))}let Je=C[Ie];Je===void 0&&(Je=new zn,Je.layers.enable(Ie),Je.viewport=new Ht,C[Ie]=Je),Je.matrix.fromArray($e.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray($e.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ct.x,ct.y,ct.width,ct.height),Ie===0&&(L.matrix.copy(Je.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(Je)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ie=u.getDepthInformation(oe[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ie=0;Ie<oe.length;Ie++){let $e=oe[Ie].camera;if($e){let ct=g[$e];ct||(ct=new Ta,g[$e]=ct);let Je=u.getCameraImage($e);ct.sourceTexture=Je}}}}for(let oe=0;oe<M.length;oe++){let we=T[oe],he=M[oe];we!==null&&he!==void 0&&he.update(we,ee,c||o)}j&&j(K,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let xe=new R0;xe.setAnimationLoop(le),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},JE=new Le,B0=new ze;B0.set(-1,0,0,0,1,0,0,0,1);function jE(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,wd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),b=x.envMap,y=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(JE.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(B0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function QE(n,e,t,i){let s={},r={};function o(x,b){let y=b.program;i.uniformBlockBinding(x,y,s[x.id])}function a(x,b){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(x,M);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let b=n.createBuffer(),y=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],y=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,v=y.length;T<v;T++){let S=y[T];if(Array.isArray(S))for(let A=0,w=S.length;A<w;A++)h(S[A],T,A,M);else h(S,T,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,b,y,M){if(f(x,b,y,M)===!0){let T=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){let w=v[A],E=_(w,!0);u(w,x.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function u(x,b,y){typeof x=="number"||typeof x=="boolean"?b[y]=x:x.isMatrix3?(b[y]=x.elements[0],b[y+1]=x.elements[1],b[y+2]=x.elements[2],b[y+3]=0,b[y+4]=x.elements[3],b[y+5]=x.elements[4],b[y+6]=x.elements[5],b[y+7]=0,b[y+8]=x.elements[6],b[y+9]=x.elements[7],b[y+10]=x.elements[8],b[y+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-y),y):x.toArray(b,y)}function f(x,b,y,M){let T=x.value,v=b+"_"+y;if(Array.isArray(T)){M[v]===void 0&&(M[v]=[]);let S=M[v],A=!1;for(let w=0;w<T.length;w++)d(T[w],S,w)===!0&&(A=!0);return A}return d(T,M,v)}function d(x,b,y){if(b[y]===void 0)return typeof x=="number"||typeof x=="boolean"?b[y]=x:ArrayBuffer.isView(x)?b[y]=x.slice():b[y]=x.clone(),!0;{let M=b[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return b[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function m(x){let b=x.uniforms,y=0,M=16;for(let v=0,S=b.length;v<S;v++){let A=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,E=A.length;w<E;w++){let C=A[w],L=Array.isArray(C.value)?C.value:[C.value],R=Array.isArray(b[v])||Array.isArray(C.value),N=y;for(let O=0,W=L.length;O<W;O++){let z=L[O],$=_(z,R),j=y%M,le=j%$.boundary,xe=j+le;y+=le,xe!==0&&M-xe<$.storage&&(y+=M-xe),O===0&&(N=y),y+=$.storage}let F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((y-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let T=y%M;return T>0&&(y+=M-T),x.__size=y,x.__cache={},this}function _(x,b){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let b=x.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var eT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function tT(){return Wi===null&&(Wi=new Lc(eT,16,16,Hs,Ai),Wi.name="DFG_LUT",Wi.minFilter=Hn,Wi.magFilter=Hn,Wi.wrapS=ki,Wi.wrapT=ki,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var zh=class{constructor(e={}){let{canvas:t=Jg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([rh,sh,ih]),g=new Set([qn,Ei,Eo,xr,th,nh]),x=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,T=null,v=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,C=null,L=null,R=null,N=null;this._outputColorSpace=kn;let F=0,O=0,W=null,z=-1,$=null,j=new Ht,le=new Ht,xe=null,K=new Be(0),ee=0,oe=t.width,we=t.height,he=1,Fe=null,Mt=null,Ie=new Ht(0,0,oe,we),$e=new Ht(0,0,oe,we),ct=!1,Je=new Us,Yt=new Dc,$t=!1,_n=!1,Et=new Le,Oi=new D,hn=new Ht,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ai=!1;function li(){return W===null?he:1}let G=i;function ci(I,H){return t.getContext(I,H)}let Bt,kt,ye,tn,Oe,Ve,U,P,Y,re,se,ue,ge,te,ne,de,k,ie,Q,pe,ce,fe,Pe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),G===null){let H="webgl2";if(G=ci(H,I),G===null)throw ci(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(I){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ke("WebGLRenderer: "+I.message),I}function Ye(){Bt=new fw(G),Bt.init(),ce=new YE(G,Bt),kt=new tw(G,Bt,e,ce),ye=new XE(G,Bt),kt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),L=G.createFramebuffer(),R=G.createFramebuffer(),N=G.createFramebuffer(),tn=new mw(G),Oe=new LE,Ve=new qE(G,Bt,ye,Oe,kt,ce,tn),U=new uw(w),P=new _S(G),fe=new Qb(G,P),Y=new dw(G,P,tn,fe),re=new _w(G,Y,P,fe,tn),ie=new gw(G,kt,Ve),ne=new nw(Oe),se=new IE(w,U,Bt,kt,fe,ne),ue=new jE(w,Oe),ge=new NE,te=new zE(Bt),k=new jb(w,U,ye,re,m,l),de=new $E(w,re,kt),Pe=new QE(G,tn,kt,ye),Q=new ew(G,Bt,tn),pe=new pw(G,Bt,tn),tn.programs=se.programs,w.capabilities=kt,w.extensions=Bt,w.properties=Oe,w.renderLists=ge,w.shadowMap=de,w.state=ye,w.info=tn}_!==qn&&(A=new yw(_,t.width,t.height,a,s,r));let ae=new Vd(w,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=Bt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Bt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(I){I!==void 0&&(he=I,this.setSize(oe,we,!1))},this.getSize=function(I){return I.set(oe,we)},this.setSize=function(I,H,J=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=I,we=H,t.width=Math.floor(I*he),t.height=Math.floor(H*he),J===!0&&(t.style.width=I+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(oe*he,we*he).floor()},this.setDrawingBufferSize=function(I,H,J){oe=I,we=H,he=J,t.width=Math.floor(I*J),t.height=Math.floor(H*J),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(_===qn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(Ie)},this.setViewport=function(I,H,J,q){I.isVector4?Ie.set(I.x,I.y,I.z,I.w):Ie.set(I,H,J,q),ye.viewport(j.copy(Ie).multiplyScalar(li()).round())},this.getScissor=function(I){return I.copy($e)},this.setScissor=function(I,H,J,q){I.isVector4?$e.set(I.x,I.y,I.z,I.w):$e.set(I,H,J,q),ye.scissor(le.copy($e).multiplyScalar(li()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(I){ye.setScissorTest(ct=I)},this.setOpaqueSort=function(I){Fe=I},this.setTransparentSort=function(I){Mt=I},this.getClearColor=function(I){return I.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,J=!0){let q=0;if(I){let Z=!1;if(W!==null){let _e=W.texture.format;Z=p.has(_e)}if(Z){let _e=W.texture.type,Ee=g.has(_e),me=k.getClearColor(),Me=k.getClearAlpha(),Ce=me.r,Ge=me.g,Qe=me.b;Ee?(x[0]=Ce,x[1]=Ge,x[2]=Qe,x[3]=Me,G.clearBufferuiv(G.COLOR,0,x)):(b[0]=Ce,b[1]=Ge,b[2]=Qe,b[3]=Me,G.clearBufferiv(G.COLOR,0,b))}else q|=G.COLOR_BUFFER_BIT}H&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),k.dispose(),ge.dispose(),te.dispose(),Ve.dispose(),Oe.dispose(),U.dispose(),re.dispose(),Y.dispose(),fe.dispose(),Pe.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Cm),ae.removeEventListener("sessionend",Pm),sr.stop()};function Ne(I){I.preventDefault(),vd("WebGLRenderer: Context Lost."),E=!0}function Xe(){vd("WebGLRenderer: Context Restored."),E=!1;let I=tn.autoReset,H=de.enabled,J=de.autoUpdate,q=de.needsUpdate,Z=de.type;Ye(),tn.autoReset=I,de.enabled=H,de.autoUpdate=J,de.needsUpdate=q,de.type=Z}function ve(I){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function bt(I){let H=I.target;H.removeEventListener("dispose",bt),un(H)}function un(I){Rs(I),Oe.remove(I)}function Rs(I){let H=Oe.get(I).programs;H!==void 0&&(H.forEach(function(J){se.releaseProgram(J)}),I.isShaderMaterial&&se.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,J,q,Z,_e){H===null&&(H=oi);let Ee=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,me=iv(I,H,J,q,Z);ye.setMaterial(q,Ee);let Me=J.index,Ce=1;if(q.wireframe===!0){if(Me=Y.getWireframeAttribute(J),Me===void 0)return;Ce=2}let Ge=J.drawRange,Qe=J.attributes.position,Te=Ge.start*Ce,et=(Ge.start+Ge.count)*Ce;_e!==null&&(Te=Math.max(Te,_e.start*Ce),et=Math.min(et,(_e.start+_e.count)*Ce)),Me!==null?(Te=Math.max(Te,0),et=Math.min(et,Me.count)):Qe!=null&&(Te=Math.max(Te,0),et=Math.min(et,Qe.count));let Zt=et-Te;if(Zt<0||Zt===1/0)return;fe.setup(Z,q,me,J,Me);let It,Rt=Q;if(Me!==null&&(It=P.get(Me),Rt=pe,Rt.setIndex(It)),Z.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*li()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(Z.isLine){let An=q.linewidth;An===void 0&&(An=1),ye.setLineWidth(An*li()),Z.isLineSegments?Rt.setMode(G.LINES):Z.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else Z.isPoints?Rt.setMode(G.POINTS):Z.isSprite&&Rt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let An=Z._multiDrawStarts,Ae=Z._multiDrawCounts,Bn=Z._multiDrawCount,ft=Me?P.get(Me).bytesPerElement:1,rr=Oe.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<Bn;Rn++)rr.setValue(G,"_gl_DrawID",Rn),Rt.render(An[Rn]/ft,Ae[Rn])}else if(Z.isInstancedMesh)Rt.renderInstances(Te,Zt,Z.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,An);Rt.renderInstances(Te,Zt,Ae)}else Rt.render(Te,Zt)};function Rm(I,H,J,q){C!==null&&I.isNodeMaterial&&C.setObject(q,I),$t===!0&&ne.setState(I,J,!1),I.transparent===!0&&I.side===Jt&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,la(I,H,q),I.side=wi,I.needsUpdate=!0,la(I,H,q),I.side=Jt):la(I,H,q)}this.compile=function(I,H,J=null){J===null&&(J=I),C!==null&&C.renderStart(I,H,J),T=te.get(J),T.init(H),S.push(T),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),I!==J&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),_n=this.localClippingEnabled,$t=ne.init(this.clippingPlanes,_n),$t===!0&&ne.setGlobalState(this.clippingPlanes,H),C!==null&&de.render(T.state.shadowsArray,J,H);let q=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let me=_e[Ee];Rm(me,J,H,Z),q.add(me)}else Rm(_e,J,H,Z),q.add(_e)}),T=S.pop(),C!==null&&C.renderEnd(),q},this.compileAsync=function(I,H,J=null){let q=this.compile(I,H,J);return new Promise(Z=>{function _e(){if(q.forEach(function(Ee){let Me=Oe.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&q.delete(Ee)}),q.size===0){Z(I);return}setTimeout(_e,10)}Bt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let df=null;function tv(I){df&&df(I)}function Cm(){sr.stop()}function Pm(){sr.start()}let sr=new R0;sr.setAnimationLoop(tv),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(I){df=I,ae.setAnimationLoop(I),I===null?sr.stop():sr.start()},ae.addEventListener("sessionstart",Cm),ae.addEventListener("sessionend",Pm),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(I,H);let J=ae.enabled===!0&&ae.isPresenting===!0,q=A!==null&&(W===null||J)&&A.begin(w,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(H),H=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,H,W),T=te.get(I,S.length),T.init(H),T.state.textureUnits=Ve.getTextureUnits(),S.push(T),Et.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Yt.setFromArrayCamera(H):Je.setFromProjectionMatrix(Et,ui,H.reversedDepth),_n=this.localClippingEnabled,$t=ne.init(this.clippingPlanes,_n),M=ge.get(I,v.length),M.init(),v.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ee=w.xr.getDepthSensingMesh();Ee!==null&&pf(Ee,H,-1/0,w.sortObjects)}pf(I,H,0,w.sortObjects),M.finish(),C!==null&&C.updateLights(T.state.lightsArray),w.sortObjects===!0&&M.sort(Fe,Mt),ai=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ai&&k.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),$t===!0&&ne.beginShadows();let Z=T.state.shadowsArray;if(de.render(Z,I,H),$t===!0&&ne.endShadows(),(q&&A.hasRenderPass())===!1){let Ee=M.opaque,me=M.transmissive;if(T.setupLights(),H.isArrayCamera){let Me=H.cameras;if(me.length>0)for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){let Qe=Me[Ce];Lm(Ee,me,I,Qe)}ai&&k.render(I);for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){let Qe=Me[Ce];Im(M,I,Qe,Qe.viewport)}}else me.length>0&&Lm(Ee,me,I,H),ai&&k.render(I),Im(M,I,H)}W!==null&&O===0&&(Ve.updateMultisampleRenderTarget(W),Ve.updateRenderTargetMipmap(W)),q&&A.end(w),I.isScene===!0&&I.onAfterRender(w,I,H),fe.resetDefaultState(),z=-1,$=null,S.pop(),S.length>0?(T=S[S.length-1],Ve.setTextureUnits(T.state.textureUnits),$t===!0&&ne.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,C!==null&&C.renderEnd()};function pf(I,H,J,q){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ee=H.isArrayCamera?Yt:Je;if(!I.frustumCulled||I.intersectsFrustum(Ee)){q&&hn.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let me=re.update(I),Me=I.material;Me.visible&&M.push(I,me,Me,J,hn.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Ee=H.isArrayCamera?Yt:Je;if(!I.frustumCulled||I.intersectsFrustum(Ee)){let me=re.update(I),Me=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),hn.copy(I.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),hn.copy(me.boundingSphere.center)),hn.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(Me)){let Ce=me.groups;for(let Ge=0,Qe=Ce.length;Ge<Qe;Ge++){let Te=Ce[Ge],et=Me[Te.materialIndex];et&&et.visible&&M.push(I,me,et,J,hn.z,Te,H)}}else Me.visible&&M.push(I,me,Me,J,hn.z,null,H)}}}let _e=I.children;for(let Ee=0,me=_e.length;Ee<me;Ee++)pf(_e[Ee],H,J,q)}function Im(I,H,J,q){let{opaque:Z,transmissive:_e,transparent:Ee}=I;T.setupLightsView(J),$t===!0&&ne.setGlobalState(w.clippingPlanes,J),q&&ye.viewport(j.copy(q)),Z.length>0&&Gl(Z,H,J),_e.length>0&&Gl(_e,H,J),Ee.length>0&&Gl(Ee,H,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Lm(I,H,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Te=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Qn(1,1,{generateMipmaps:!0,type:Te?Ai:qn,minFilter:ds,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let _e=T.state.transmissionRenderTarget[q.id],Ee=q.viewport||j;_e.setSize(Ee.z*w.transmissionResolutionScale,Ee.w*w.transmissionResolutionScale);let me=w.getRenderTarget(),Me=w.getActiveCubeFace(),Ce=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(K),ee=w.getClearAlpha(),ee<1&&w.setClearColor(16777215,.5),w.clear(),ai&&k.render(J);let Ge=w.toneMapping;w.toneMapping=Gi;let Qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),$t===!0&&ne.setGlobalState(w.clippingPlanes,q),Gl(I,J,q),Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let et=0,Zt=H.length;et<Zt;et++){let It=H[et],{object:Rt,geometry:An,material:Ae,group:Bn}=It;if(Ae.side===Jt&&Rt.layers.test(q.layers)){let ft=Ae.side;Ae.side=Sn,Ae.needsUpdate=!0,Dm(Rt,J,q,An,Ae,Bn),Ae.side=ft,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e))}w.setRenderTarget(me,Me,Ce),w.setClearColor(K,ee),Qe!==void 0&&(q.viewport=Qe),w.toneMapping=Ge}function Gl(I,H,J){let q=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,_e=I.length;Z<_e;Z++){let Ee=I[Z],{object:me,geometry:Me,group:Ce}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&q!==null&&(Ge=q),me.layers.test(J.layers)&&Dm(me,H,J,Me,Ge,Ce)}}function Dm(I,H,J,q,Z,_e){C!==null&&Z.isNodeMaterial&&C.setObject(I,Z),I.onBeforeRender(w,H,J,q,Z,_e),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(w,H,J,q,I,_e),Z.transparent===!0&&Z.side===Jt&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,w.renderBufferDirect(J,H,q,Z,I,_e),Z.side=wi,Z.needsUpdate=!0,w.renderBufferDirect(J,H,q,Z,I,_e),Z.side=Jt):w.renderBufferDirect(J,H,q,Z,I,_e),I.onAfterRender(w,H,J,q,Z,_e)}function Nm(I){let H=0;for(let J of I)J.texture!==null&&H++;return H}function la(I,H,J){H.isScene!==!0&&(H=oi);let q=Oe.get(I),Z=T.state.lights,_e=T.state.shadowsArray,Ee=Z.state.version,me=se.getParameters(I,Z.state,_e,H,J,T.state.lightProbeGridArray),Me=se.getProgramCacheKey(me),Ce=q.programs;q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let Ge=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;q.envMap=U.get(I.envMap||q.environment,Ge),q.envMapRotation=q.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Ce===void 0&&(I.addEventListener("dispose",bt),Ce=new Map,q.programs=Ce,q.programVariants=new Map);let Qe=Ce.get(Me);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===Ee)return Fm(I,me),Qe}else me.uniforms=se.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,J,me),I.onBeforeCompile(me,w),Qe=se.acquireProgram(me,Me),Ce.set(Me,Qe),q.uniforms=me.uniforms;let Te=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Fm(I,me),q.needsLights=rv(I),q.lightsStateVersion=Ee,q.needsLights&&(Te.ambientLightColor.value=Z.state.ambient,Te.lightProbe.value=Z.state.probe,Te.sunLights.value=Z.state.sun,Te.sunLightShadows.value=Z.state.sunShadow,Te.directionalLights.value=Z.state.directional,Te.directionalLightShadows.value=Z.state.directionalShadow,Te.spotLights.value=Z.state.spot,Te.spotLightShadows.value=Z.state.spotShadow,Te.rectAreaLights.value=Z.state.rectArea,Te.ltc_1.value=Z.state.rectAreaLTC1,Te.ltc_2.value=Z.state.rectAreaLTC2,Te.pointLights.value=Z.state.point,Te.pointLightShadows.value=Z.state.pointShadow,Te.hemisphereLights.value=Z.state.hemi,Te.sunShadowMatrix.value=Z.state.sunShadowMatrix,Te.sunShadowCascade.value=Z.state.sunShadowCascade,Te.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Te.spotLightMatrix.value=Z.state.spotLightMatrix,Te.spotLightMap.value=Z.state.spotLightMap,Te.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Nm(T.state.lightProbeGridArray),q.currentProgram=Qe,q.uniformsList=null,Qe}function nv(I,H,J,q,Z){let _e=Oe.get(I),Ee=_e.currentProgram.id+","+q+","+Z,me=_e.programVariants.get(Ee);return me===void 0?(me=la(I,H,J),_e.programVariants.set(Ee,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=Z),me}function Um(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=Ao.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Fm(I,H){let J=Oe.get(I);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function iv(I,H,J,q,Z){H.isScene!==!0&&(H=oi),Ve.resetTextureUnits();let _e=H.fog,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,me=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ce=U.get(q.envMap||Ee,Me),Ge=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color,It=Gi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=w.toneMapping);let Rt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Rt!==void 0?Rt.length:0,Ae=Oe.get(q),Bn=T.state.lights;if($t===!0&&(_n===!0||I!==$)){let Wt=I===$&&q.id===z;ne.setState(q,I,Wt)}let ft=!1,rr=!1;q.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Bn.state.version||Z.isBatchedMesh&&Ae.batching===!1||!Z.isBatchedMesh&&Ae.batching===!0||Z.isBatchedMesh&&Ae.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ae.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ae.instancing===!1||!Z.isInstancedMesh&&Ae.instancing===!0||Z.isSkinnedMesh&&Ae.skinning===!1||!Z.isSkinnedMesh&&Ae.skinning===!0||Z.isInstancedMesh&&Ae.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ae.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ae.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ae.instancingMorph===!1&&Z.morphTexture!==null||Ae.envMap!==Ce||q.fog===!0&&Ae.fog!==_e||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ne.numPlanes||Ae.numIntersection!==ne.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==Qe||Ae.morphTargets!==Te||Ae.morphNormals!==et||Ae.morphColors!==Zt||Ae.morphTargetsCount!==An||Ae.numLightProbeGrids!==Nm(T.state.lightProbeGridArray)?ft=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==It)&&(rr=!0):(ft=!0,Ae.__version=q.version);let Rn=Ae.currentProgram;(ft===!0||rr===!0)&&(Rn=rr===!0?nv(q,H,Z,me,It):la(q,H,Z),C&&q.isNodeMaterial&&C.onUpdateProgram(q,Rn,Ae));let Wl=!1,Cs=!1,or=!1,ht=Rn.getUniforms(),xn=Ae.uniforms;if(ye.useProgram(Rn.program)&&(Wl=!0,Cs=!0,or=!0),q.id!==z&&(z=q.id,Cs=!0),Wl||$!==I){ye.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ht.setValue(G,"projectionMatrix",I.projectionMatrix),ht.setValue(G,"viewMatrix",I.matrixWorldInverse);let fn=ht.map.cameraPosition;fn!==void 0&&fn.setValue(G,Oi.setFromMatrixPosition(I.matrixWorld)),kt.logarithmicDepthBuffer&&ht.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),$!==I&&($=I,Cs=!0,or=!0)}if(Ae.needsLights&&(Bn.state.sunShadowMap.length>0&&ht.setValue(G,"sunShadowMap",Bn.state.sunShadowMap,Ve),Bn.state.directionalShadowMap.length>0&&ht.setValue(G,"directionalShadowMap",Bn.state.directionalShadowMap,Ve),Bn.state.spotShadowMap.length>0&&ht.setValue(G,"spotShadowMap",Bn.state.spotShadowMap,Ve),Bn.state.pointShadowMap.length>0&&ht.setValue(G,"pointShadowMap",Bn.state.pointShadowMap,Ve)),Z.isSkinnedMesh){ht.setOptional(G,Z,"bindMatrix"),ht.setOptional(G,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),ht.setValue(G,"boneTexture",Wt.boneTexture,Ve))}Z.isBatchedMesh&&(ht.setOptional(G,Z,"batchingTexture"),ht.setValue(G,"batchingTexture",Z._matricesTexture,Ve),ht.setOptional(G,Z,"batchingIdTexture"),ht.setValue(G,"batchingIdTexture",Z._indirectTexture,Ve),ht.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ht.setValue(G,"batchingColorTexture",Z._colorsTexture,Ve));let xi=J.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ie.update(Z,J,Rn),(Cs||Ae.receiveShadow!==Z.receiveShadow)&&(Ae.receiveShadow=Z.receiveShadow,ht.setValue(G,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(xn.envMapIntensity.value=H.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=tT()),Cs){if(ht.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&sv(xn,or),_e&&q.fog===!0&&ue.refreshFogUniforms(xn,_e),ue.refreshMaterialUniforms(xn,q,he,we,T.state.transmissionRenderTarget[I.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Wt=y,fn=0;for(let ts of T.state.lightProbeGridArray)ts.texture!==null&&(Wt.textures[fn]=ts.texture,Wt.min[fn]=ts.boundingBox.min,Wt.max[fn]=ts.boundingBox.max,Wt.resolution[fn]=ts.resolution,fn++);for(let ts in Wt)Wt[ts].length=fn;xn.probesSH.value=Wt.textures,xn.probesMin.value=Wt.min,xn.probesMax.value=Wt.max,xn.probesResolution.value=Wt.resolution}Ao.upload(G,Um(Ae),xn,Ve)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ao.upload(G,Um(Ae),xn,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(G,"center",Z.center),ht.setValue(G,"modelViewMatrix",Z.modelViewMatrix),ht.setValue(G,"normalMatrix",Z.normalMatrix),ht.setValue(G,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Wt=q.uniformsGroups;for(let fn=0,ts=Wt.length;fn<ts;fn++){let Bm=Wt[fn];Pe.update(Bm,Rn),Pe.bind(Bm,Rn)}}return Rn}function sv(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function rv(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,H,J){let q=Oe.get(I);q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Oe.get(I.texture).__webglTexture=H,Oe.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let J=Oe.get(I);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,J=0){W=I,F=H,O=J;let q=null,Z=!1,_e=!1;if(I){let me=Oe.get(I);if(me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(G.FRAMEBUFFER,me.__webglFramebuffer),j.copy(I.viewport),le.copy(I.scissor),xe=I.scissorTest,ye.viewport(j),ye.scissor(le),ye.setScissorTest(xe),z=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(I);else if(me.__hasExternalTextures)Ve.rebindTextures(I,Oe.get(I.texture).__webglTexture,Oe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ge=I.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(I.width!==Ge.image.width||I.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(I)}}let Me=I.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(_e=!0);let Ce=Oe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ce[H])?q=Ce[H][J]:q=Ce[H],Z=!0):I.samples>0&&Ve.useMultisampledRTT(I)===!1?q=Oe.get(I).__webglMultisampledFramebuffer:Array.isArray(Ce)?q=Ce[J]:q=Ce,j.copy(I.viewport),le.copy(I.scissor),xe=I.scissorTest}else j.copy(Ie).multiplyScalar(he).floor(),le.copy($e).multiplyScalar(he).floor(),xe=ct;if(J!==0&&(q=L),ye.bindFramebuffer(G.FRAMEBUFFER,q)&&ye.drawBuffers(I,q),ye.viewport(j),ye.scissor(le),ye.setScissorTest(xe),Z){let me=Oe.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,me.__webglTexture,J)}else if(_e){let me=H;for(let Me=0;Me<I.textures.length;Me++){let Ce=Oe.get(I.textures[Me]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,J,me)}}else if(I!==null&&J!==0){let me=Oe.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,me.__webglTexture,J)}z=-1};function Om(I){let H=Oe.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=kt.textureFormatReadable(I.format),H.__typeReadable=kt.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,J,q,Z,_e,Ee,me=0){if(!(I&&I.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me){ye.bindFramebuffer(G.FRAMEBUFFER,Me);try{let Ce=I.textures[me],Ge=Ce.format,Qe=Ce.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Te=Om(Ce);if(Te.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-q&&J>=0&&J<=I.height-Z&&G.readPixels(H,J,q,Z,ce.convert(Ge),ce.convert(Qe),_e)}finally{let Ce=W!==null?Oe.get(W).__webglFramebuffer:null;ye.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(I,H,J,q,Z,_e,Ee,me=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me)if(H>=0&&H<=I.width-q&&J>=0&&J<=I.height-Z){ye.bindFramebuffer(G.FRAMEBUFFER,Me);let Ce=I.textures[me],Ge=Ce.format,Qe=Ce.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Te=Om(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.bufferData(G.PIXEL_PACK_BUFFER,_e.byteLength,G.STREAM_READ),G.readPixels(H,J,q,Z,ce.convert(Ge),ce.convert(Qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Zt=W!==null?Oe.get(W).__webglFramebuffer:null;ye.bindFramebuffer(G.FRAMEBUFFER,Zt);let It=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Qg(G,It,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_e),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(et),G.deleteSync(It),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(I.image.width*q),_e=Math.floor(I.image.height*q),Ee=H!==null?H.x:0,me=H!==null?H.y:0;Ve.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ee,me,Z,_e),ye.unbindTexture()},this.copyTextureToTexture=function(I,H,J=null,q=null,Z=0,_e=0){let Ee,me,Me,Ce,Ge,Qe,Te,et,Zt,It=I.isCompressedTexture?I.mipmaps[_e]:I.image;if(J!==null)Ee=J.max.x-J.min.x,me=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,Ge=J.min.y,Qe=J.isBox3?J.min.z:0;else{let ht=Math.pow(2,-Z);Ee=Math.floor(It.width*ht),me=Math.floor(It.height*ht),I.isDataArrayTexture?Me=It.depth:I.isData3DTexture?Me=Math.floor(It.depth*ht):Me=1,Ce=0,Ge=0,Qe=0}q!==null?(Te=q.x,et=q.y,Zt=q.z):(Te=0,et=0,Zt=0);let Rt=ce.convert(H.format),An=ce.convert(H.type),Ae;H.isData3DTexture?(Ve.setTexture3D(H,0),Ae=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ve.setTexture2DArray(H,0),Ae=G.TEXTURE_2D_ARRAY):(Ve.setTexture2D(H,0),Ae=G.TEXTURE_2D),ye.activeTexture(G.TEXTURE0),ye.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=ye.getParameter(G.UNPACK_ROW_LENGTH),ft=ye.getParameter(G.UNPACK_IMAGE_HEIGHT),rr=ye.getParameter(G.UNPACK_SKIP_PIXELS),Rn=ye.getParameter(G.UNPACK_SKIP_ROWS),Wl=ye.getParameter(G.UNPACK_SKIP_IMAGES);ye.pixelStorei(G.UNPACK_ROW_LENGTH,It.width),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,It.height),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),ye.pixelStorei(G.UNPACK_SKIP_ROWS,Ge),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe);let Cs=I.isDataArrayTexture||I.isData3DTexture,or=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let ht=Oe.get(I),xn=Oe.get(H),xi=Oe.get(ht.__renderTarget),Wt=Oe.get(xn.__renderTarget);ye.bindFramebuffer(G.READ_FRAMEBUFFER,xi.__webglFramebuffer),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let fn=0;fn<Me;fn++)Cs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,Z,Qe+fn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(H).__webglTexture,_e,Zt+fn)),G.blitFramebuffer(Ce,Ge,Ce+Ee,Ge+me,Te,et,Te+Ee,et+me,G.DEPTH_BUFFER_BIT,G.NEAREST);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||Oe.has(I)){let ht=Oe.get(I),xn=Oe.get(H);ye.bindFramebuffer(G.READ_FRAMEBUFFER,R),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let xi=0;xi<Me;xi++)Cs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.__webglTexture,Z,Qe+xi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ht.__webglTexture,Z),or?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xn.__webglTexture,_e,Zt+xi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xn.__webglTexture,_e),Z!==0?G.blitFramebuffer(Ce,Ge,Ce+Ee,Ge+me,Te,et,Te+Ee,et+me,G.COLOR_BUFFER_BIT,G.NEAREST):or?G.copyTexSubImage3D(Ae,_e,Te,et,Zt+xi,Ce,Ge,Ee,me):G.copyTexSubImage2D(Ae,_e,Te,et,Ce,Ge,Ee,me);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else or?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Me,Rt,An,It.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Me,Rt,It.data):G.texSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Me,Rt,An,It):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,_e,Te,et,Ee,me,Rt,An,It.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,_e,Te,et,It.width,It.height,Rt,It.data):G.texSubImage2D(G.TEXTURE_2D,_e,Te,et,Ee,me,Rt,An,It);ye.pixelStorei(G.UNPACK_ROW_LENGTH,Bn),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,rr),ye.pixelStorei(G.UNPACK_SKIP_ROWS,Rn),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,Wl),_e===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ae),ye.unbindTexture()},this.initRenderTarget=function(I){Oe.get(I).__webglFramebuffer===void 0&&Ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ve.setTextureCube(I,0):I.isData3DTexture?Ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ve.setTexture2DArray(I,0):Ve.setTexture2D(I,0),ye.unbindTexture()},this.resetState=function(){F=0,O=0,W=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var k0={type:"change"},Wd={type:"start"},H0={type:"end"},Wh=new Vn,z0=new nn,nT=Math.cos(70*Yn.DEG2RAD),an=new D,Zn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gd=1e-6,$h=class extends za{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new jn,this._lastTargetPosition=new D,this._quat=new jn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new So,this._sphericalDelta=new So,this._scale=1,this._panOffset=new D,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new D,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sT.bind(this),this._onPointerDown=iT.bind(this),this._onPointerUp=rT.bind(this),this._onContextMenu=fT.bind(this),this._onMouseWheel=lT.bind(this),this._onKeyDown=cT.bind(this),this._onTouchStart=hT.bind(this),this._onTouchMove=uT.bind(this),this._onMouseDown=oT.bind(this),this._onMouseMove=aT.bind(this),this._interceptControlDown=dT.bind(this),this._interceptControlUp=pT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(k0),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Zn:i>Math.PI&&(i-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wh.origin.copy(this.object.position),Wh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wh.direction))<nT?this.object.lookAt(this.target):(z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wh.intersectPlane(z0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gd||this._lastTargetPosition.distanceToSquared(this.target)>Gd?(this.dispatchEvent(k0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zn/60*this.autoRotateSpeed*e:Zn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function iT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function rT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(H0),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function oT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Wd)}function aT(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function lT(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(Wd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(H0))}function cT(n){this.enabled!==!1&&this._handleKeyDown(n)}function hT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case bi.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case bi.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Wd)}function uT(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function fT(n){this.enabled!==!1&&n.preventDefault()}function dT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xh=class extends dr{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new La(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}parse(e){function t(c){let h=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let m=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(m,h,_))return!1;return!0}function i(c,h,u){for(let f=0,d=c.length;f<d;f++)if(c[f]!==h.getUint8(u+f))return!1;return!0}function s(c){let h=new DataView(c),u=h.getUint32(80,!0),f,d,m,_=!1,p,g,x,b,y;for(let E=0;E<=70;E++)h.getUint32(E,!1)==1129270351&&h.getUint8(E+4)==82&&h.getUint8(E+5)==61&&(_=!0,p=new Float32Array(u*3*3),g=h.getUint8(E+6)/255,x=h.getUint8(E+7)/255,b=h.getUint8(E+8)/255,y=h.getUint8(E+9)/255);let M=84,T=50,v=new Ct,S=new Float32Array(u*3*3),A=new Float32Array(u*3*3),w=new Be;for(let E=0;E<u;E++){let C=M+E*T,L=h.getFloat32(C,!0),R=h.getFloat32(C+4,!0),N=h.getFloat32(C+8,!0);if(_){let F=h.getUint16(C+48,!0);(F&32768)===0?(f=(F&31)/31,d=(F>>5&31)/31,m=(F>>10&31)/31):(f=g,d=x,m=b)}for(let F=1;F<=3;F++){let O=C+F*12,W=E*3*3+(F-1)*3;S[W]=h.getFloat32(O,!0),S[W+1]=h.getFloat32(O+4,!0),S[W+2]=h.getFloat32(O+8,!0),A[W]=L,A[W+1]=R,A[W+2]=N,_&&(w.setRGB(f,d,m,kn),p[W]=w.r,p[W+1]=w.g,p[W+2]=w.b)}}return v.setAttribute("position",new ot(S,3)),v.setAttribute("normal",new ot(A,3)),_&&(v.setAttribute("color",new ot(p,3)),v.hasColors=!0,v.alpha=y),v}function r(c){let h=new Ct,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,m=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,p=new RegExp("vertex"+_+_+_,"g"),g=new RegExp("normal"+_+_+_,"g"),x=[],b=[],y=[],M=new D,T,v=0,S=0,A=0;for(;(T=u.exec(c))!==null;){S=A;let w=T[0],E=(T=d.exec(w))!==null?T[1]:"";for(y.push(E);(T=f.exec(w))!==null;){let R=0,N=0,F=T[0];for(;(T=g.exec(F))!==null;)M.x=parseFloat(T[1]),M.y=parseFloat(T[2]),M.z=parseFloat(T[3]),N++;for(;(T=p.exec(F))!==null;)x.push(parseFloat(T[1]),parseFloat(T[2]),parseFloat(T[3])),b.push(M.x,M.y,M.z),R++,A++;N!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),R!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}let C=S,L=A-S;h.userData.groupNames=y,h.addGroup(C,L,v),v++}return h.setAttribute("position",new zt(x,3)),h.setAttribute("normal",new zt(b,3)),h}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let h=new Uint8Array(c.length);for(let u=0;u<c.length;u++)h[u]=c.charCodeAt(u)&255;return h.buffer||h}else return c}let l=a(e);return t(l)?s(l):r(o(e))}};function $d(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=V0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=V0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function V0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ot(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var sa=dv(t_());var op=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},V=(n,e,t)=>(op(n,e,"read from private field"),t?t.call(n):e.get(n)),Ke=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},gn=(n,e,t,i)=>(op(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),FT=(n,e,t,i)=>({set _(s){gn(n,e,s,t)},get _(){return V(n,e,i)}}),nt=(n,e,t)=>(op(n,e,"access private method"),t),at=new Uint8Array(8),Zi=new DataView(at.buffer),ln=n=>[(n%256+256)%256],mt=n=>(Zi.setUint16(0,n,!1),[at[0],at[1]]),OT=n=>(Zi.setInt16(0,n,!1),[at[0],at[1]]),i_=n=>(Zi.setUint32(0,n,!1),[at[1],at[2],at[3]]),be=n=>(Zi.setUint32(0,n,!1),[at[0],at[1],at[2],at[3]]),BT=n=>(Zi.setInt32(0,n,!1),[at[0],at[1],at[2],at[3]]),Tr=n=>(Zi.setUint32(0,Math.floor(n/2**32),!1),Zi.setUint32(4,n,!1),[at[0],at[1],at[2],at[3],at[4],at[5],at[6],at[7]]),ap=n=>(Zi.setInt16(0,2**8*n,!1),[at[0],at[1]]),qi=n=>(Zi.setInt32(0,2**16*n,!1),[at[0],at[1],at[2],at[3]]),Kd=n=>(Zi.setInt32(0,2**30*n,!1),[at[0],at[1],at[2],at[3]]),fi=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},tu=n=>n&&n[n.length-1],lp=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Yi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},s_=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},r_=s_(0),o_=n=>[qi(n[0]),qi(n[1]),Kd(n[2]),qi(n[3]),qi(n[4]),Kd(n[5]),qi(n[6]),qi(n[7]),Kd(n[8])],nl=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(nl):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,nl(t)])),Do=n=>n>=0&&n<2**32,jt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ut=(n,e,t,i,s)=>jt(n,[ln(e),i_(t),i??[]],s),kT=n=>{let e=512;return n.fragmented?jt("ftyp",[fi("iso5"),be(e),fi("iso5"),fi("iso6"),fi("mp41")]):jt("ftyp",[fi("isom"),be(e),fi("isom"),n.holdsAvc?fi("avc1"):[],fi("mp41")])},Jd=n=>({type:"mdat",largeSize:n}),zT=n=>({type:"free",size:n}),Kh=(n,e,t=!1)=>jt("moov",null,[HT(e,n),...n.map(i=>VT(i,e)),t?y1(n):null]),HT=(n,e)=>{let t=Yi(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=lp(o.samples);return a.presentationTimestamp+a.duration})),ep),i=Math.max(...e.map(o=>o.id))+1,s=!Do(n)||!Do(t),r=s?Tr:be;return Ut("mvhd",+s,0,[r(n),r(n),be(ep),r(t),qi(1),ap(1),Array(10).fill(0),o_(r_),Array(24).fill(0),be(i)])},VT=(n,e)=>jt("trak",null,[GT(n,e),WT(n,e)]),GT=(n,e)=>{let t=lp(n.samples),i=Yi(t?t.presentationTimestamp+t.duration:0,ep),s=!Do(e)||!Do(i),r=s?Tr:be,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?s_(n.info.rotation):n.info.rotation:o=r_,Ut("tkhd",+s,3,[r(e),r(e),be(n.id),be(0),r(i),Array(8).fill(0),mt(0),mt(0),ap(n.info.type==="audio"?1:0),mt(0),o_(o),qi(n.info.type==="video"?n.info.width:0),qi(n.info.type==="video"?n.info.height:0)])},WT=(n,e)=>jt("mdia",null,[$T(n,e),XT(n.info.type==="video"?"vide":"soun"),qT(n)]),$T=(n,e)=>{let t=lp(n.samples),i=Yi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Do(e)||!Do(i),r=s?Tr:be;return Ut("mdhd",+s,0,[r(e),r(e),be(n.timescale),r(i),mt(21956),mt(0)])},XT=n=>Ut("hdlr",0,0,[fi("mhlr"),fi(n),be(0),be(0),be(0),fi("mp4-muxer-hdlr",!0)]),qT=n=>jt("minf",null,[n.info.type==="video"?YT():ZT(),KT(),QT(n)]),YT=()=>Ut("vmhd",0,1,[mt(0),mt(0),mt(0),mt(0)]),ZT=()=>Ut("smhd",0,0,[mt(0),mt(0)]),KT=()=>jt("dinf",null,[JT()]),JT=()=>Ut("dref",0,0,[be(1)],[jT()]),jT=()=>Ut("url ",0,1),QT=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return jt("stbl",null,[e1(n),d1(n),p1(n),m1(n),g1(n),_1(n),e?x1(n):null])},e1=n=>Ut("stsd",0,0,[be(1)],[n.info.type==="video"?t1(C1[n.info.codec],n):h1(I1[n.info.codec],n)]),t1=(n,e)=>jt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),Array(12).fill(0),mt(e.info.width),mt(e.info.height),be(4718592),be(4718592),be(0),mt(1),Array(32).fill(0),mt(24),OT(65535)],[P1[e.info.codec](e),e.info.decoderConfig.colorSpace?r1(e):null]),n1={bt709:1,bt470bg:5,smpte170m:6},i1={bt709:1,smpte170m:6,"iec61966-2-1":13},s1={rgb:0,bt709:1,bt470bg:5,smpte170m:6},r1=n=>jt("colr",[fi("nclx"),mt(n1[n.info.decoderConfig.colorSpace.primaries]),mt(i1[n.info.decoderConfig.colorSpace.transfer]),mt(s1[n.info.decoderConfig.colorSpace.matrix]),ln((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),o1=n=>n.info.decoderConfig&&jt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),a1=n=>n.info.decoderConfig&&jt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),l1=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ut("vpcC",1,0,[ln(i),ln(s),ln(a),ln(2),ln(2),ln(2),mt(0)])},c1=()=>{let t=(1<<7)+1;return jt("av1C",[t,0,0,0])},h1=(n,e)=>jt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),be(0),mt(e.info.numberOfChannels),mt(16),mt(0),mt(0),qi(e.info.sampleRate)],[L1[e.info.codec](e)]),u1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Ut("esds",0,0,[be(58753152),ln(32+e.byteLength),mt(1),ln(0),be(75530368),ln(18+e.byteLength),ln(64),ln(21),i_(0),be(130071),be(130071),be(92307584),ln(e.byteLength),...e,be(109084800),ln(1),ln(2)])},f1=n=>{var s;let e=3840,t=0,i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return jt("dOps",[ln(0),ln(n.info.numberOfChannels),mt(e),be(n.info.sampleRate),ap(t),ln(0)])},d1=n=>Ut("stts",0,0,[be(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[be(e.sampleCount),be(e.sampleDelta)])]),p1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Ut("stss",0,0,[be(e.length),e.map(([t])=>be(t+1))])},m1=n=>Ut("stsc",0,0,[be(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[be(e.firstChunk),be(e.samplesPerChunk),be(1)])]),g1=n=>Ut("stsz",0,0,[be(0),be(n.samples.length),n.samples.map(e=>be(e.size))]),_1=n=>n.finalizedChunks.length>0&&tu(n.finalizedChunks).offset>=2**32?Ut("co64",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>Tr(e.offset))]):Ut("stco",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>be(e.offset))]),x1=n=>Ut("ctts",0,0,[be(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[be(e.sampleCount),be(e.sampleCompositionTimeOffset)])]),y1=n=>jt("mvex",null,n.map(v1)),v1=n=>Ut("trex",0,0,[be(n.id),be(1),be(0),be(0),be(0)]),n_=(n,e)=>jt("moof",null,[S1(n),...e.map(M1)]),S1=n=>Ut("mfhd",0,0,[be(n)]),a_=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},M1=n=>jt("traf",null,[b1(n),w1(n),E1(n)]),b1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:a_(t)};return Ut("tfhd",0,e,[be(n.id),be(i.duration),be(i.size),be(i.flags)])},w1=n=>Ut("tfdt",1,0,[Tr(Yi(n.currentChunk.startTimestamp,n.timescale))]),E1=n=>{let e=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(a_),s=n.currentChunk.samples.map(_=>Yi(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],h=r.size>1,u=o.size>1,f=!c&&a.size>1,d=l.size>1||[...l].some(_=>_!==0),m=0;return m|=1,m|=4*+c,m|=256*+h,m|=512*+u,m|=1024*+f,m|=2048*+d,Ut("trun",1,m,[be(n.currentChunk.samples.length),be(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?be(i[0]):[],n.currentChunk.samples.map((_,p)=>[h?be(e[p]):[],u?be(t[p]):[],f?be(i[p]):[],d?BT(s[p]):[]])])},T1=n=>jt("mfra",null,[...n.map(A1),R1()]),A1=(n,e)=>Ut("tfra",1,0,[be(n.id),be(63),be(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Tr(Yi(i.startTimestamp,n.timescale)),Tr(i.moofOffset),be(e+1),be(1),be(1)])]),R1=()=>Ut("mfro",0,0,[be(0)]),C1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},P1={avc:o1,hevc:a1,vp9:l1,av1:c1},I1={aac:"mp4a",opus:"Opus"},L1={aac:u1,opus:f1};var au=class{},cp=class extends au{constructor(){super(...arguments),this.buffer=null}},l_=class extends au{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},D1=class extends au{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Sr,Po,c_=class{constructor(){this.pos=0,Ke(this,Sr,new Uint8Array(8)),Ke(this,Po,new DataView(V(this,Sr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){V(this,Po).setUint32(0,n,!1),this.write(V(this,Sr).subarray(0,4))}writeU64(n){V(this,Po).setUint32(0,Math.floor(n/2**32),!1),V(this,Po).setUint32(4,n,!1),this.write(V(this,Sr).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)V(this,Po).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(V(this,Sr));n.length%8!==0&&this.write(V(this,Sr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};Sr=new WeakMap;Po=new WeakMap;var Jh,Er,al,el,jh,jd,N1=class extends c_{constructor(n){super(),Ke(this,jh),Ke(this,Jh,void 0),Ke(this,Er,new ArrayBuffer(2**16)),Ke(this,al,new Uint8Array(V(this,Er))),Ke(this,el,0),gn(this,Jh,n)}write(n){nt(this,jh,jd).call(this,this.pos+n.byteLength),V(this,al).set(n,this.pos),this.pos+=n.byteLength,gn(this,el,Math.max(V(this,el),this.pos))}finalize(){nt(this,jh,jd).call(this,this.pos),V(this,Jh).buffer=V(this,Er).slice(0,Math.max(V(this,el),this.pos))}};Jh=new WeakMap;Er=new WeakMap;al=new WeakMap;el=new WeakMap;jh=new WeakSet;jd=function(n){let e=V(this,Er).byteLength;for(;e<n;)e*=2;if(e===V(this,Er).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(V(this,al),0),gn(this,Er,t),gn(this,al,i)};var U1=2**24,F1=2,il,Mr,tl,_s,ni,nu,Qd,hp,h_,up,u_,sl,iu,fp=class extends c_{constructor(n){var e,t;super(),Ke(this,nu),Ke(this,hp),Ke(this,up),Ke(this,sl),Ke(this,il,void 0),Ke(this,Mr,[]),Ke(this,tl,void 0),Ke(this,_s,void 0),Ke(this,ni,[]),gn(this,il,n),gn(this,tl,((e=n.options)==null?void 0:e.chunked)??!1),gn(this,_s,((t=n.options)==null?void 0:t.chunkSize)??U1)}write(n){V(this,Mr).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var t,i;if(V(this,Mr).length===0)return;let n=[],e=[...V(this,Mr)].sort((s,r)=>s.start-r.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let s=1;s<e.length;s++){let r=n[n.length-1],o=e[s];o.start<=r.start+r.size?r.size=Math.max(r.size,o.start+o.data.byteLength-r.start):n.push({start:o.start,size:o.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of V(this,Mr))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);V(this,tl)?(nt(this,nu,Qd).call(this,s.data,s.start),nt(this,sl,iu).call(this)):(i=(t=V(this,il).options).onData)==null||i.call(t,s.data,s.start)}V(this,Mr).length=0}finalize(){V(this,tl)&&nt(this,sl,iu).call(this,!0)}};il=new WeakMap;Mr=new WeakMap;tl=new WeakMap;_s=new WeakMap;ni=new WeakMap;nu=new WeakSet;Qd=function(n,e){let t=V(this,ni).findIndex(a=>a.start<=e&&e<a.start+V(this,_s));t===-1&&(t=nt(this,up,u_).call(this,e));let i=V(this,ni)[t],s=e-i.start,r=n.subarray(0,Math.min(V(this,_s)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(nt(this,hp,h_).call(this,i,o),i.written[0].start===0&&i.written[0].end===V(this,_s)&&(i.shouldFlush=!0),V(this,ni).length>F1){for(let a=0;a<V(this,ni).length-1;a++)V(this,ni)[a].shouldFlush=!0;nt(this,sl,iu).call(this)}r.byteLength<n.byteLength&&nt(this,nu,Qd).call(this,n.subarray(r.byteLength),e+r.byteLength)};hp=new WeakSet;h_=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};up=new WeakSet;u_=function(n){let t={start:Math.floor(n/V(this,_s))*V(this,_s),data:new Uint8Array(V(this,_s)),written:[],shouldFlush:!1};return V(this,ni).push(t),V(this,ni).sort((i,s)=>i.start-s.start),V(this,ni).indexOf(t)};sl=new WeakSet;iu=function(n=!1){var e,t;for(let i=0;i<V(this,ni).length;i++){let s=V(this,ni)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(t=(e=V(this,il).options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start);V(this,ni).splice(i--,1)}}};var O1=class extends fp{constructor(n){var e;super(new l_({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}))}},ep=1e3,B1=["avc","hevc","vp9","av1"],k1=["aac","opus"],z1=2082844800,H1=["strict","offset","cross-track-offset"],De,He,su,ti,Mn,mn,Io,Lo,dp,br,wr,rl,tp,f_,np,d_,pp,p_,ip,m_,mp,g_,Qh,sp,Xi,gs,gp,__,ol,ru,ou,_p,No,ll,eu,rp,x_=class{constructor(n){if(Ke(this,tp),Ke(this,np),Ke(this,pp),Ke(this,ip),Ke(this,mp),Ke(this,Qh),Ke(this,Xi),Ke(this,gp),Ke(this,ol),Ke(this,ou),Ke(this,No),Ke(this,eu),Ke(this,De,void 0),Ke(this,He,void 0),Ke(this,su,void 0),Ke(this,ti,void 0),Ke(this,Mn,null),Ke(this,mn,null),Ke(this,Io,Math.floor(Date.now()/1e3)+z1),Ke(this,Lo,[]),Ke(this,dp,1),Ke(this,br,[]),Ke(this,wr,[]),Ke(this,rl,!1),nt(this,tp,f_).call(this,n),n.video=nl(n.video),n.audio=nl(n.audio),n.fastStart=nl(n.fastStart),this.target=n.target,gn(this,De,{firstTimestampBehavior:"strict",...n}),n.target instanceof cp)gn(this,He,new N1(n.target));else if(n.target instanceof l_)gn(this,He,new fp(n.target));else if(n.target instanceof D1)gn(this,He,new O1(n.target));else throw new Error(`Invalid target: ${n.target}`);nt(this,ip,m_).call(this),nt(this,np,d_).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(nt(this,eu,rp).call(this),!V(this,De).video)throw new Error("No video track declared.");if(typeof V(this,De).fastStart=="object"&&V(this,Mn).samples.length===V(this,De).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${V(this,De).fastStart.expectedVideoChunks}).`);let o=nt(this,Qh,sp).call(this,V(this,Mn),n,e,t,i,s,r);if(V(this,De).fastStart==="fragmented"&&V(this,mn)){for(;V(this,wr).length>0&&V(this,wr)[0].decodeTimestamp<=o.decodeTimestamp;){let a=V(this,wr).shift();nt(this,Xi,gs).call(this,V(this,mn),a)}o.decodeTimestamp<=V(this,mn).lastDecodeTimestamp?nt(this,Xi,gs).call(this,V(this,Mn),o):V(this,br).push(o)}else nt(this,Xi,gs).call(this,V(this,Mn),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(nt(this,eu,rp).call(this),!V(this,De).audio)throw new Error("No audio track declared.");if(typeof V(this,De).fastStart=="object"&&V(this,mn).samples.length===V(this,De).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${V(this,De).fastStart.expectedAudioChunks}).`);let r=nt(this,Qh,sp).call(this,V(this,mn),n,e,t,i,s);if(V(this,De).fastStart==="fragmented"&&V(this,Mn)){for(;V(this,br).length>0&&V(this,br)[0].decodeTimestamp<=r.decodeTimestamp;){let o=V(this,br).shift();nt(this,Xi,gs).call(this,V(this,Mn),o)}r.decodeTimestamp<=V(this,Mn).lastDecodeTimestamp?nt(this,Xi,gs).call(this,V(this,mn),r):V(this,wr).push(r)}else nt(this,Xi,gs).call(this,V(this,mn),r)}finalize(){if(V(this,rl))throw new Error("Cannot finalize a muxer more than once.");if(V(this,De).fastStart==="fragmented"){for(let e of V(this,br))nt(this,Xi,gs).call(this,V(this,Mn),e);for(let e of V(this,wr))nt(this,Xi,gs).call(this,V(this,mn),e);nt(this,ou,_p).call(this,!1)}else V(this,Mn)&&nt(this,ol,ru).call(this,V(this,Mn)),V(this,mn)&&nt(this,ol,ru).call(this,V(this,mn));let n=[V(this,Mn),V(this,mn)].filter(Boolean);if(V(this,De).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Kh(n,V(this,Io)),r=V(this,He).measureBox(s);e=V(this,He).measureBox(V(this,ti));let o=V(this,He).pos+r+e;for(let a of V(this,Lo)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(V(this,ti).largeSize=!0)}let t=Kh(n,V(this,Io));V(this,He).writeBox(t),V(this,ti).size=e,V(this,He).writeBox(V(this,ti));for(let i of V(this,Lo))for(let s of i.samples)V(this,He).write(s.data),s.data=null}else if(V(this,De).fastStart==="fragmented"){let e=V(this,He).pos,t=T1(n);V(this,He).writeBox(t);let i=V(this,He).pos-e;V(this,He).seek(V(this,He).pos-4),V(this,He).writeU32(i)}else{let e=V(this,He).offsets.get(V(this,ti)),t=V(this,He).pos-e;V(this,ti).size=t,V(this,ti).largeSize=t>=2**32,V(this,He).patchBox(V(this,ti));let i=Kh(n,V(this,Io));if(typeof V(this,De).fastStart=="object"){V(this,He).seek(V(this,su)),V(this,He).writeBox(i);let s=e-V(this,He).pos;V(this,He).writeBox(zT(s))}else V(this,He).writeBox(i)}nt(this,No,ll).call(this),V(this,He).finalize(),gn(this,rl,!0)}};De=new WeakMap;He=new WeakMap;su=new WeakMap;ti=new WeakMap;Mn=new WeakMap;mn=new WeakMap;Io=new WeakMap;Lo=new WeakMap;dp=new WeakMap;br=new WeakMap;wr=new WeakMap;rl=new WeakMap;tp=new WeakSet;f_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof au))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!B1.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!k1.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!H1.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};np=new WeakSet;d_=function(){var n;if(V(this,He).writeBox(kT({holdsAvc:((n=V(this,De).video)==null?void 0:n.codec)==="avc",fragmented:V(this,De).fastStart==="fragmented"})),gn(this,su,V(this,He).pos),V(this,De).fastStart==="in-memory")gn(this,ti,Jd(!1));else if(V(this,De).fastStart!=="fragmented"){if(typeof V(this,De).fastStart=="object"){let e=nt(this,pp,p_).call(this);V(this,He).seek(V(this,He).pos+e)}gn(this,ti,Jd(!0)),V(this,He).writeBox(V(this,ti))}nt(this,No,ll).call(this)};pp=new WeakSet;p_=function(){if(typeof V(this,De).fastStart!="object")return;let n=0,e=[V(this,De).fastStart.expectedVideoChunks,V(this,De).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};ip=new WeakSet;m_=function(){if(V(this,De).video&&gn(this,Mn,{id:1,info:{type:"video",codec:V(this,De).video.codec,width:V(this,De).video.width,height:V(this,De).video.height,rotation:V(this,De).video.rotation??0,decoderConfig:null},timescale:V(this,De).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),V(this,De).audio&&(gn(this,mn,{id:V(this,De).video?2:1,info:{type:"audio",codec:V(this,De).audio.codec,numberOfChannels:V(this,De).audio.numberOfChannels,sampleRate:V(this,De).audio.sampleRate,decoderConfig:null},timescale:V(this,De).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),V(this,De).audio.codec==="aac")){let n=nt(this,mp,g_).call(this,2,V(this,De).audio.sampleRate,V(this,De).audio.numberOfChannels);V(this,mn).info.decoderConfig={codec:V(this,De).audio.codec,description:n,numberOfChannels:V(this,De).audio.numberOfChannels,sampleRate:V(this,De).audio.sampleRate}}};mp=new WeakSet;g_=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};Qh=new WeakSet;sp=function(n,e,t,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,h=nt(this,gp,__).call(this,a,l,n);return a=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Yi(c,n.timescale)}};Xi=new WeakSet;gs=function(n,e){V(this,De).fastStart!=="fragmented"&&n.samples.push(e);let t=Yi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Yi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,V(this,De).fastStart!=="fragmented"){let o=tu(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=tu(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,V(this,De).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Yi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(V(this,De).fastStart==="fragmented"){let r=V(this,Mn)??V(this,mn),o=V(this,De).minFragmentDuration??1;n===r&&e.type==="key"&&s>=o&&(i=!0,nt(this,ou,_p).call(this))}else i=s>=.5}i&&(n.currentChunk&&nt(this,ol,ru).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};gp=new WeakSet;__=function(n,e,t){var o,a;let i=V(this,De).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(V(this,De).firstTimestampBehavior==="offset"||V(this,De).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let l;V(this,De).firstTimestampBehavior==="offset"?l=t.firstDecodeTimestamp:l=Math.min(((o=V(this,Mn))==null?void 0:o.firstDecodeTimestamp)??1/0,((a=V(this,mn))==null?void 0:a.firstDecodeTimestamp)??1/0),e-=l,n-=l}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};ol=new WeakSet;ru=function(n){if(V(this,De).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),V(this,Lo).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||tu(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),V(this,De).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=V(this,He).pos;for(let e of n.currentChunk.samples)V(this,He).write(e.data),e.data=null;nt(this,No,ll).call(this)}};ou=new WeakSet;_p=function(n=!0){if(V(this,De).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[V(this,Mn),V(this,mn)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=FT(this,dp)._++;if(t===1){let a=Kh(e,V(this,Io),!0);V(this,He).writeBox(a)}let i=V(this,He).pos,s=n_(t,e);V(this,He).writeBox(s);{let a=Jd(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=V(this,He).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=V(this,He).measureBox(a)+l),a.size=c,V(this,He).writeBox(a)}for(let a of e){a.currentChunk.offset=V(this,He).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)V(this,He).write(l.data),l.data=null}let r=V(this,He).pos;V(this,He).seek(V(this,He).offsets.get(s));let o=n_(t,e);V(this,He).writeBox(o),V(this,He).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),V(this,Lo).push(a.currentChunk),a.currentChunk=null;n&&nt(this,No,ll).call(this)};No=new WeakSet;ll=function(){V(this,He)instanceof fp&&V(this,He).flush()};eu=new WeakSet;rp=function(){if(V(this,rl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Uo=Math.pow(2,-24),cl=Symbol("SKIP_GENERATION"),lu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[cl]:!1};function Pt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function hl(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function xp(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function cu(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function lt(n,e){return e[n+15]===65535}function yt(n,e){return e[n+6]}function Tt(n,e){return e[n+14]}function gt(n){return n+8}function _t(n,e){let t=e[n+6];return n+t*8}function Fo(n,e){return e[n+7]}function hu(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,m=-1/0,_=-1/0,p=-1/0,g=n.offset||0;for(let x=(e-g)*6,b=(e+t-g)*6;x<b;x+=6){let y=n[x+0],M=n[x+1],T=y-M,v=y+M;T<r&&(r=T),v>l&&(l=v),y<u&&(u=y),y>m&&(m=y);let S=n[x+2],A=n[x+3],w=S-A,E=S+A;w<o&&(o=w),E>c&&(c=E),S<f&&(f=S),S>_&&(_=S);let C=n[x+4],L=n[x+5],R=C-L,N=C+L;R<a&&(a=R),N>h&&(h=N),C<d&&(d=C),C>p&&(p=C)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=m,s[4]=_,s[5]=p}var Ji=8,vp=8,yp=new Int32Array(Ji),Ki=new Float32Array(Ji*6),Oo=new Float32Array(Ji*6),Ci=new Float32Array(6),uu=new Float32Array(6),Gs=new Int32Array(vp),v_=new Float32Array(vp*6);function W1(n,e,t,i){for(let s=0;s<3;s++){let r=e[n+2*s],o=e[n+2*s+1],a=r-o,l=r+o;a<t[i+s]&&(t[i+s]=a),l>t[i+s+3]&&(t[i+s+3]=l)}}function S_(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],s=n[e+5]-n[e+2];return 2*(t*i+i*s+s*t)}function M_(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=hl(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=hl(n),o!==-1&&(a=$1(t,i,s,o));else if(r===2){let l=cu(n),c=1.25*s,h=t.offset||0,u=(i-h)*6,f=(i+s-h)*6;for(let d=0;d<3;d++){let m=e[d],g=(e[d+3]-m)/Ji;if(s<vp){for(let x=0;x<s;x++){let b=u+x*6,y=t[b+2*d],M=x;for(;M>0&&t[Gs[M-1]+2*d]>y;)Gs[M]=Gs[M-1],M--;Gs[M]=b}for(let x=0;x<3;x++)Ci[x]=1/0,Ci[x+3]=-1/0,uu[x]=1/0,uu[x+3]=-1/0;for(let x=s-1;x>=0;x--)xp(Gs[x],t,uu),v_.set(uu,x*6);for(let x=0;x<s-1;x++){xp(Gs[x],t,Ci);let b=t[Gs[x+1]+2*d];if(t[Gs[x]+2*d]===b)continue;let y=x+1,M=s-y,T=cu(Ci)/l,v=S_(v_,y*6)/l,S=1+1.25*(T*y+v*M);S<c&&(o=d,c=S,a=b)}}else{for(let y=0;y<Ji;y++){yp[y]=0;for(let M=0;M<3;M++)Ki[y*6+M]=1/0,Ki[y*6+M+3]=-1/0}for(let y=u;y<f;y+=6){let v=~~((t[y+2*d]-m)/g);v>=Ji&&(v=Ji-1),yp[v]++,W1(y,t,Ki,v*6)}let x=(Ji-1)*6;for(let y=0;y<6;y++)Oo[x+y]=Ki[x+y];for(let y=Ji-2;y>=0;y--){let M=y*6,T=M+6;for(let v=0;v<3;v++)Oo[M+v]=Math.min(Ki[M+v],Oo[T+v]),Oo[M+v+3]=Math.max(Ki[M+v+3],Oo[T+v+3])}let b=0;for(let y=0;y<Ji-1;y++){let M=y*6,T=yp[y];if(T!==0)for(let E=0;E<3;E++)b===0?(Ci[E]=Ki[M+E],Ci[E+3]=Ki[M+E+3]):(Ci[E]=Math.min(Ci[E],Ki[M+E]),Ci[E+3]=Math.max(Ci[E+3],Ki[M+E+3]));b+=T;let v=0,S=0;b!==0&&(v=cu(Ci)/l);let A=s-b;A!==0&&(S=S_(Oo,M+6)/l);let w=1+1.25*(v*b+S*A);w<c&&(o=d,c=w,a=m+g+y*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(n,e,t,i,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function $1(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}function b_(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let f=n[o*e+u];n[o*e+u]=n[a*e+u],n[a*e+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,m=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=m}o++,a--}else return o}}var X1=Math.pow(2,32),Bo=new Float32Array(6),fu=new Float32Array(6);function q1(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=n.primitiveBuffer,m=n.primitiveBufferStride,_=f?SharedArrayBuffer:ArrayBuffer,p=new _(32*Math.max(1,2*Math.ceil(i)-1)),g=new Float32Array(p),x=new Uint32Array(p),b=new Uint16Array(p),y=0,M=!1;return hu(e,t,i,Bo,fu),S(t,i,0),p.slice(0,y*32);function T(A){u&&u((A-r.offset)/r.count)}function v(A,w,E){let C=A*2;x[A+6]=w,b[C+14]=E,b[C+15]=65535,T(w+E)}function S(A,w,E){let C=y++,L=C*8;g.set(Bo,L),!M&&E>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let R=w>c;if(w<=l&&!R||E>=o){v(L,A,w);return}let N=M_(Bo,fu,e,A,w,h),F=N.axis===-1?-1:b_(d,m,e,A,w,N);if(N.axis===-1||F===A||F===A+w){if(!R){v(L,A,w);return}N.axis=Math.max(0,hl(Bo)),F=A+Math.max(1,Math.floor(w/2))}x[L+7]=N.axis;let O=F-A;hu(e,A,O,Bo,fu),S(A,O,E+1);let W=y-C;if(W>X1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");x[L+6]=W;let z=w-O;hu(e,F,z,Bo,fu),S(F,z,E+1)}}function w_(n,e){let t=n.getRootRanges(e.range),i=t[0],s=t[t.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},o=new Float32Array(6*r.count);o.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,o),n._roots=t.map(a=>q1(n,o,a.offset,a.count,e,r))}var Ws=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Sp=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},je=new Sp;var $s,zo,ko=[],du=new Ws(()=>new dt);function E_(n,e,t,i,s,r){$s=du.getPrimitive(),zo=du.getPrimitive(),ko.push($s,zo),je.setBuffer(n._roots[e]);let o=Mp(0,n.geometry,t,i,s,r);je.clearBuffer(),du.releasePrimitive($s),du.releasePrimitive(zo),ko.pop(),ko.pop();let a=ko.length;return a>0&&(zo=ko[a-1],$s=ko[a-2]),o}function Mp(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=je,h=n*2;if(lt(h,l)){let f=yt(n,c),d=Tt(h,l);return Pt(n,a,$s),i(f,d,!1,o,r+n/8,$s)}else{let w=function(C){let{uint16Array:L,uint32Array:R}=je,N=C*2;for(;!lt(N,L);)C=gt(C),N=C*2;return yt(C,R)},E=function(C){let{uint16Array:L,uint32Array:R}=je,N=C*2;for(;!lt(N,L);)C=_t(C,R),N=C*2;return yt(C,R)+Tt(N,L)},f=gt(n),d=_t(n,c),m=f,_=d,p,g,x,b;if(s&&(x=$s,b=zo,Pt(m,a,x),Pt(_,a,b),p=s(x),g=s(b),g<p)){m=d,_=f;let C=p;p=g,g=C,x=b}x||(x=$s,Pt(m,a,x));let y=lt(m*2,l),M=t(x,y,p,o+1,r+m/8),T;if(M===2){let C=w(m),R=E(m)-C;T=i(C,R,!0,o+1,r+m/8,x)}else T=M&&Mp(m,e,t,i,s,r,o+1);if(T)return!0;b=zo,Pt(_,a,b);let v=lt(_*2,l),S=t(b,v,g,o+1,r+_/8),A;if(S===2){let C=w(_),R=E(_)-C;A=i(C,R,!0,o+1,r+_/8,b)}else A=S&&Mp(_,e,t,i,s,r,o+1);return!!A}}var ul=new je.constructor,pu=new je.constructor,Xs=new Ws(()=>new dt),Ho=new dt,Vo=new dt,wp=new dt,Ep=new dt,Tp=!1;function T_(n,e,t,i){if(Tp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Tp=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new Le().copy(t).invert();for(let h=0,u=s.length;h<u;h++){ul.setBuffer(s[h]),l=0;let f=Xs.getPrimitive();Pt(0,ul.float32Array,f),f.applyMatrix4(c);for(let d=0,m=r.length;d<m&&(pu.setBuffer(r[d]),o=Pi(0,0,t,c,i,a,l,0,0,f),pu.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Xs.releasePrimitive(f),ul.clearBuffer(),a+=s[h].byteLength/32,o)break}return Tp=!1,o}function Pi(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,f;h?(u=pu,f=ul):(u=ul,f=pu);let d=u.float32Array,m=u.uint32Array,_=u.uint16Array,p=f.float32Array,g=f.uint32Array,x=f.uint16Array,b=n*2,y=e*2,M=lt(b,_),T=lt(y,x),v=!1;if(T&&M)h?v=s(yt(e,g),Tt(e*2,x),yt(n,m),Tt(n*2,_),l,o+e/8,a,r+n/8):v=s(yt(n,m),Tt(n*2,_),yt(e,g),Tt(e*2,x),a,r+n/8,l,o+e/8);else if(T){let S=Xs.getPrimitive();Pt(e,p,S),S.applyMatrix4(t);let A=gt(n),w=_t(n,m);Pt(A,d,Ho),Pt(w,d,Vo);let E=S.intersectsBox(Ho),C=S.intersectsBox(Vo);v=E&&Pi(e,A,i,t,s,o,r,l,a+1,S,!h)||C&&Pi(e,w,i,t,s,o,r,l,a+1,S,!h),Xs.releasePrimitive(S)}else{let S=gt(e),A=_t(e,g);Pt(S,p,wp),Pt(A,p,Ep);let w=c.intersectsBox(wp),E=c.intersectsBox(Ep);if(w&&E)v=Pi(n,S,t,i,s,r,o,a,l+1,c,h)||Pi(n,A,t,i,s,r,o,a,l+1,c,h);else if(w)if(M)v=Pi(n,S,t,i,s,r,o,a,l+1,c,h);else{let C=Xs.getPrimitive();C.copy(wp).applyMatrix4(t);let L=gt(n),R=_t(n,m);Pt(L,d,Ho),Pt(R,d,Vo);let N=C.intersectsBox(Ho),F=C.intersectsBox(Vo);v=N&&Pi(S,L,i,t,s,o,r,l,a+1,C,!h)||F&&Pi(S,R,i,t,s,o,r,l,a+1,C,!h),Xs.releasePrimitive(C)}else if(E)if(M)v=Pi(n,A,t,i,s,r,o,a,l+1,c,h);else{let C=Xs.getPrimitive();C.copy(Ep).applyMatrix4(t);let L=gt(n),R=_t(n,m);Pt(L,d,Ho),Pt(R,d,Vo);let N=C.intersectsBox(Ho),F=C.intersectsBox(Vo);v=N&&Pi(A,L,i,t,s,o,r,l,a+1,C,!h)||F&&Pi(A,R,i,t,s,o,r,l,a+1,C,!h),Xs.releasePrimitive(C)}}return v}var mu=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!lt(o,t);)r=gt(r),o=r*2;return yt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!lt(o,t);)r=_t(r,e),o=r*2;return yt(r,e)+Tt(o,t)};let s=(r,o,a)=>{let l=o*2,c=lt(l,t);if(!r(a,c,o)&&!c){let u=gt(o),f=_t(o,e);s(r,u,a+1),s(r,f,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return r(o,a,new Float32Array(n,l*4,6),h,u)}else{let c=Fo(l,e);return r(o,a,new Float32Array(n,l*4,6),c)}})}}};var A_="0.10.1";var R_=new dt,Go=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=A_);var gu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...lu,...e},w_(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,Go,0);let[d,m,_,p,g,x]=Go;d<r&&(r=d),p>l&&(l=p),m<o&&(o=m),g>c&&(c=g),_<a&&(a=_),x>h&&(h=x)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=l,i[s+4]=c,i[s+5]=h,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,Go,0);let[a,l,c,h,u,f]=Go,d=(a+h)/2,m=(l+u)/2,_=(c+f)/2,p=(h-a)/2,g=(u-l)/2,x=(f-c)/2,b=(r-s)*6;i[b+0]=d,i[b+1]=p+(Math.abs(d)+p)*Uo,i[b+2]=m,i[b+3]=g+(Math.abs(m)+g)*Uo,i[b+4]=_,i[b+5]=x+(Math.abs(_)+x)*Uo}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(i=>i+e>=2**16)){let i=t.buffer.constructor;t=new Uint32Array(new i(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let i=0,s=t.length;i<s;i++)t[i]+=e}else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;lt(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){mu.setBVH(this,t),mu.traverse(e),mu.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(lt(u,o)){let d=yt(h,r),m=Tt(u,o);this.writePrimitiveRangeBounds(d,m,Go,0),a.set(Go,h)}else{let d=gt(h),m=_t(h,r);for(let _=0;_<3;_++){let p=a[d+_],g=a[d+_+3],x=a[m+_],b=a[m+_+3];a[h+_]=p<x?p:x,a[h+_+3]=g>b?g:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{Pt(0,new Float32Array(i),R_),e.union(R_)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let u=s;s=(f,d,m,_,p)=>u(f,d,m,_,p)?!0:a(f,d,this,r,m,_,o)}else s||(r?s=(u,f,d,m)=>a(u,f,this,r,d,m,o):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=E_(this,u,i,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,i){let{intersectsRanges:s}=i;return T_(this,e,t,s)}};function C_(){return typeof SharedArrayBuffer<"u"}function Ap(n){return n.index?n.index.count:n.attributes.position.count}function qs(n){return Ap(n)/3}function Z1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function P_(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Z1(t,i);n.setIndex(new ot(s,1));for(let r=0;r<t;r++)s[r]=r}}function K1(n,e,t){let i=Ap(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function J1(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Rp(n,e,t){let i=K1(n,e,t),s=J1(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,l=Ap(n)/t,c=[];for(let f of s){let{offset:d,count:m}=f,_=d,p=isFinite(m)?m:l-d,g=d+p;_<a&&g>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function j1(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((c,h)=>c+h.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<n.length;c++){let{offset:h,count:u}=n[c];for(let f=0;f<u;f++)a[l+f]=h+f;l+=u}return a}var _u=class extends gu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!C_())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...lu,...t},t[cl]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=Rp(t,e.range,i),r=j1(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else P_(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new dt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Rp(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var si=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};si.prototype.setFromBox=(function(){let n=new D;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*h+r.z*(1-h);let u=t.dot(n);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var Q1=(function(){let n=new D,e=new D,t=new D;return function(s,r,o){let a=s.start,l=n,c=r.start,h=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(l),d=h.dot(h),m=t.dot(l),p=l.dot(l)*d-f*f,g,x;p!==0?g=(u*f-m*d)/p:g=0,x=(u+g*f)/d,o.x=g,o.y=x}})(),fl=(function(){let n=new Re,e=new D,t=new D;return function(s,r,o,a){Q1(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=e,d=t;if(s.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),I_=(function(){let n=new D,e=new D,t=new nn,i=new vn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=h,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let _=o.getPlane(t);if(Math.abs(_.distanceToPoint(l))<=a){let g=_.projectPoint(l,e);if(o.containsPoint(g))return!0}return!1}})();var eA=["x","y","z"],xs=1e-15,L_=xs*xs;function di(n){return Math.abs(n)<xs}var bn=class extends yn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new si),this.points=[this.a,this.b,this.c],this.plane=new nn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new vn,this.needsUpdate=!0}intersectsSphere(e){return I_(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,s);let u=r[2],f=o[2];u.subVectors(t,i),f.setFromPoints(u,s);let d=r[3],m=o[3];d.subVectors(i,e),m.setFromPoints(d,s);let _=c.length(),p=u.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<xs?p<xs||g<xs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):p<xs?g<xs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<xs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};bn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new vn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),o&&o.copy(n),0;for(let m=0;m<3;m++){let _=(m+1)%3;t.start.copy(c[m]),t.end.copy(c[_]),fl(t,s,n,e),h=n.distanceToSquared(e),h<u&&(u=h,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(u)}})();bn.prototype.intersectsTriangle=(function(){let n=new bn,e=new si,t=new si,i=new D,s=new D,r=new D,o=new D,a=new vn,l=new vn,c=new D,h=new Re,u=new Re;function f(b,y,M,T){let v=i;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?v.copy(b.plane.normal):v.copy(y.plane.normal);let S=b.satBounds,A=b.satAxes;for(let C=1;C<4;C++){let L=S[C],R=A[C];if(e.setFromPoints(R,y.points),L.isSeparated(e)||(o.copy(v).cross(R),e.setFromPoints(o,b.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let w=y.satBounds,E=y.satAxes;for(let C=1;C<4;C++){let L=w[C],R=E[C];if(e.setFromPoints(R,b.points),L.isSeparated(e)||(o.crossVectors(v,R),e.setFromPoints(o,b.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return M&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(b,y,M,T,v,S,A,w,E,C,L){let R=A/(A-w);C.x=T+(v-T)*R,L.start.subVectors(y,b).multiplyScalar(R).add(b),R=A/(A-E),C.y=T+(S-T)*R,L.end.subVectors(M,b).multiplyScalar(R).add(b)}function m(b,y,M,T,v,S,A,w,E,C,L){if(v>0)d(b.c,b.a,b.b,T,y,M,E,A,w,C,L);else if(S>0)d(b.b,b.a,b.c,M,y,T,w,A,E,C,L);else if(w*E>0||A!=0)d(b.a,b.b,b.c,y,M,T,A,w,E,C,L);else if(w!=0)d(b.b,b.a,b.c,M,y,T,w,A,E,C,L);else if(E!=0)d(b.c,b.a,b.b,T,y,M,E,A,w,C,L);else return!0;return!1}function _(b,y,M,T){let v=y.degenerateSegment,S=b.plane.distanceToPoint(v.start),A=b.plane.distanceToPoint(v.end);return di(S)?di(A)?f(b,y,M,T):(M&&(M.start.copy(v.start),M.end.copy(v.start)),b.containsPoint(v.start)):di(A)?(M&&(M.start.copy(v.end),M.end.copy(v.end)),b.containsPoint(v.end)):b.plane.intersectLine(v,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),b.containsPoint(i)):!1}function p(b,y,M){let T=y.a;return di(b.plane.distanceToPoint(T))&&b.containsPoint(T)?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function g(b,y,M){let T=b.degenerateSegment,v=y.a;return T.closestPointToPoint(v,!0,i),v.distanceToSquared(i)<L_?(M&&(M.start.copy(v),M.end.copy(v)),!0):!1}function x(b,y,M,T){if(b.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let v=b.degenerateSegment,S=y.degenerateSegment,A=s,w=r;v.delta(A),S.delta(w);let E=i.subVectors(S.start,v.start),C=A.x*w.y-A.y*w.x;if(di(C))return!1;let L=(E.x*w.y-E.y*w.x)/C,R=-(A.x*E.y-A.y*E.x)/C;if(L<0||L>1||R<0||R>1)return!1;let N=v.start.z+A.z*L,F=S.start.z+w.z*R;return di(N-F)?(M&&(M.start.copy(v.start).addScaledVector(A,L),M.end.copy(v.start).addScaledVector(A,L)),!0):!1}else return y.isDegenerateIntoPoint?g(b,y,M):_(y,b,M,T);else{if(b.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(b.a)<L_?(M&&(M.start.copy(b.a),M.end.copy(b.a)),!0):!1:y.isDegenerateIntoSegment?g(y,b,M):p(y,b,M);if(y.isDegenerateIntoPoint)return p(b,y,M);if(y.isDegenerateIntoSegment)return _(b,y,M,T)}}return function(y,M=null,T=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);let v=x(this,y,M,T);if(v!==void 0)return v;let S=this.plane,A=y.plane,w=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),C=A.distanceToPoint(this.c);di(w)&&(w=0),di(E)&&(E=0),di(C)&&(C=0);let L=w*E,R=w*C;if(L>0&&R>0)return!1;let N=S.distanceToPoint(y.a),F=S.distanceToPoint(y.b),O=S.distanceToPoint(y.c);di(N)&&(N=0),di(F)&&(F=0),di(O)&&(O=0);let W=N*F,z=N*O;if(W>0&&z>0)return!1;s.copy(S.normal),r.copy(A.normal);let $=s.cross(r),j=0,le=Math.abs($.x),xe=Math.abs($.y);xe>le&&(le=xe,j=1),Math.abs($.z)>le&&(j=2);let ee=eA[j],oe=this.a[ee],we=this.b[ee],he=this.c[ee],Fe=y.a[ee],Mt=y.b[ee],Ie=y.c[ee];if(m(this,oe,we,he,L,R,w,E,C,h,a))return f(this,y,M,T);if(m(y,Fe,Mt,Ie,W,z,N,F,O,u,l))return f(this,y,M,T);if(h.y<h.x){let $e=h.y;h.y=h.x,h.x=$e,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let $e=u.y;u.y=u.x,u.x=$e,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();bn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();bn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new vn,s=new vn;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=t[u],m=o[d];this.closestPointToPoint(m,n),f=m.distanceToSquared(n),f<h&&(h=f,a&&a.copy(n),l&&l.copy(m));let _=this[d];o.closestPointToPoint(_,n),f=_.distanceToSquared(n),f<h&&(h=f,a&&a.copy(_),l&&l.copy(n))}for(let u=0;u<3;u++){let f=t[u],d=t[(u+1)%3];i.set(this[f],this[d]);for(let m=0;m<3;m++){let _=t[m],p=t[(m+1)%3];s.set(o[_],o[p]),fl(i,s,n,e);let g=n.distanceToSquared(e);g<h&&(h=g,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(h)}})();var Xt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Le,this.invMatrix=new Le,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new si),this.alignedSatBounds=new Array(3).fill().map(()=>new si),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Xt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?i.x:t.x,d.y=h?i.y:t.y,d.z=u?i.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],u=r[c],f=1<<c,d=s[f];h.subVectors(a,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Xt.prototype.intersectsBox=(function(){let n=new si;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(n.setFromBox(c,t),h.isSeparated(n))return!1}return!0}})();Xt.prototype.intersectsTriangle=(function(){let n=new bn,e=new Array(3),t=new si,i=new si,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],m=l[f];if(t.setFromPoints(m,e),d.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],m=h[f];if(t.setFromPoints(m,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let m=0;m<4;m++){let _=h[m];if(s.crossVectors(d,_),t.setFromPoints(s,e),i.setFromPoints(s,u),t.isSeparated(i))return!1}}return!0}})();Xt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Xt.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Xt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new vn),t=new Array(12).fill().map(()=>new vn),i=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.clampPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let h=a*a,u=o.min,f=o.max,d=this.points,m=1/0;for(let p=0;p<8;p++){let g=d[p];s.copy(g).clamp(u,f);let x=g.distanceToSquared(s);if(x<m&&(m=x,l&&l.copy(g),c&&c.copy(s),x<h))return Math.sqrt(x)}let _=0;for(let p=0;p<3;p++)for(let g=0;g<=1;g++)for(let x=0;x<=1;x++){let b=(p+1)%3,y=(p+2)%3,M=g<<b|x<<y,T=1<<p|g<<b|x<<y,v=d[M],S=d[T];e[_].set(v,S);let w=n[p],E=n[b],C=n[y],L=t[_],R=L.start,N=L.end;R[w]=u[w],R[E]=g?u[E]:f[E],R[C]=x?u[C]:f[C],N[w]=f[w],N[E]=g?u[E]:f[E],N[C]=x?u[C]:f[C],_++}for(let p=0;p<=1;p++)for(let g=0;g<=1;g++)for(let x=0;x<=1;x++){s.x=p?f.x:u.x,s.y=g?f.y:u.y,s.z=x?f.z:u.z,this.closestPointToPoint(s,i);let b=s.distanceToSquared(i);if(b<m&&(m=b,l&&l.copy(i),c&&c.copy(s),b<h))return Math.sqrt(b)}for(let p=0;p<12;p++){let g=e[p];for(let x=0;x<12;x++){let b=t[x];fl(g,b,i,s);let y=i.distanceToSquared(s);if(y<m&&(m=y,l&&l.copy(i),c&&c.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(m)}})();var Cp=class extends Ws{constructor(){super(()=>new bn)}},Gn=new Cp;var dl=new D,Pp=new D;function D_(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:h=>(dl.copy(e).clamp(h.min,h.max),dl.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,dl);let f=e.distanceToSquared(dl);return f<a&&(Pp.copy(dl),a=f,l=u),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(Pp):t.point=Pp.clone(),t.distance=c,t.faceIndex=l,t}var xu=parseInt("187")>=169,tA=parseInt("187")<=161,Ar=new D,Rr=new D,Cr=new D,yu=new Re,vu=new Re,Su=new Re,N_=new D,U_=new D,F_=new D,pl=new D;function nA(n,e,t,i,s,r,o,a){let l;if(r===Sn?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==Jt,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function O_(n,e,t,i,s,r,o,a,l,c,h){Ar.fromBufferAttribute(e,r),Rr.fromBufferAttribute(e,o),Cr.fromBufferAttribute(e,a);let u=nA(n,Ar,Rr,Cr,pl,l,c,h);if(u){if(i){yu.fromBufferAttribute(i,r),vu.fromBufferAttribute(i,o),Su.fromBufferAttribute(i,a),u.uv=new Re;let d=yn.getInterpolation(pl,Ar,Rr,Cr,yu,vu,Su,u.uv);xu||(u.uv=d)}if(s){yu.fromBufferAttribute(s,r),vu.fromBufferAttribute(s,o),Su.fromBufferAttribute(s,a),u.uv1=new Re;let d=yn.getInterpolation(pl,Ar,Rr,Cr,yu,vu,Su,u.uv1);xu||(u.uv1=d),tA&&(u.uv2=u.uv1)}if(t){N_.fromBufferAttribute(t,r),U_.fromBufferAttribute(t,o),F_.fromBufferAttribute(t,a),u.normal=new D;let d=yn.getInterpolation(pl,Ar,Rr,Cr,N_,U_,F_,u.normal);u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1),xu||(u.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(yn.getNormal(Ar,Rr,Cr,f.normal),u.face=f,u.faceIndex=r,xu){let d=new D;yn.getBarycoord(pl,Ar,Rr,Cr,d),u.barycoord=d}}return u}function B_(n){return n&&n.isMaterial?n.side:n}function Wo(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,h=a+2,{index:u,groups:f}=n;n.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:m,uv:_,uv1:p}=n.attributes;if(Array.isArray(e)){let g=i*3;for(let x=0,b=f.length;x<b;x++){let{start:y,count:M,materialIndex:T}=f[x];if(g>=y&&g<y+M){let v=B_(e[T]),S=O_(t,d,m,_,p,l,c,h,v,r,o);if(S)if(S.faceIndex=i,S.face.materialIndex=T,s)s.push(S);else return S}}}else{let g=B_(e),x=O_(t,d,m,_,p,l,c,h,g,r,o);if(x)if(x.faceIndex=i,x.face.materialIndex=0,s)s.push(x);else return x}return null}function Ft(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function k_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++)Wo(l,e,t,h,r,o,a)}function z_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Wo(a,e,t,u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function H_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=h,Ft(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function V_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,m=!1){let _=f*2;if(lt(_,a)){let p=yt(f,o),g=Tt(_,a),x=1/0,b=1/0,y=1/0,M=-1/0,T=-1/0,v=-1/0;for(let S=3*p,A=3*(p+g);S<A;S++){let w=i[S],E=s.getX(w),C=s.getY(w),L=s.getZ(w);E<x&&(x=E),E>M&&(M=E),C<b&&(b=C),C>T&&(T=C),L<y&&(y=L),L>v&&(v=L)}return l[f+0]!==x||l[f+1]!==b||l[f+2]!==y||l[f+3]!==M||l[f+4]!==T||l[f+5]!==v?(l[f+0]=x,l[f+1]=b,l[f+2]=y,l[f+3]=M,l[f+4]=T,l[f+5]=v,!0):!1}else{let p=gt(f),g=_t(f,o),x=m,b=!1,y=!1;if(e){if(!x){let w=p/8+d/32,E=g/8+d/32;b=e.has(w),y=e.has(E),x=!b&&!y}}else b=!0,y=!0;let M=x||b,T=x||y,v=!1;M&&(v=u(p,d,x));let S=!1;T&&(S=u(g,d,x));let A=v||S;if(A)for(let w=0;w<3;w++){let E=p+w,C=g+w,L=l[E],R=l[E+3],N=l[C],F=l[C+3];l[f+w]=L<N?L:N,l[f+w+3]=R>F?R:F}return A}}}function Ln(n,e,t,i,s){let r,o,a,l,c,h,u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,m=t.origin.x,_=t.origin.y,p=t.origin.z,g=e[n],x=e[n+3],b=e[n+1],y=e[n+3+1],M=e[n+2],T=e[n+3+2];return u>=0?(r=(g-m)*u,o=(x-m)*u):(r=(x-m)*u,o=(g-m)*u),f>=0?(a=(b-_)*f,l=(y-_)*f):(a=(y-_)*f,l=(b-_)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-p)*d,h=(T-p)*d):(c=(T-p)*d,h=(M-p)*d),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function G_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++){let f=c?c[h]:h;Wo(l,e,t,f,r,o,a)}}function W_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Wo(a,e,t,l?l[u]:u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function $_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Ft(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function X_(n,e,t,i,s,r,o){je.setBuffer(n._roots[e]),Ln(0,je.float32Array,i,r,o)&&Ip(0,n,t,i,s,r,o),je.clearBuffer()}function Ip(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,h=n*2;if(lt(h,l)){let f=yt(n,c),d=Tt(h,l);k_(e,t,i,f,d,s,r,o)}else{let f=gt(n);Ln(f,a,i,r,o)&&Ip(f,e,t,i,s,r,o);let d=_t(n,c);Ln(d,a,i,r,o)&&Ip(d,e,t,i,s,r,o)}}var iA=["x","y","z"];function q_(n,e,t,i,s,r){je.setBuffer(n._roots[e]);let o=null;return Ln(0,je.float32Array,i,s,r)&&(o=Lp(0,n,t,i,s,r)),je.clearBuffer(),o}function Lp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=n*2;if(lt(c,a)){let u=yt(n,l),f=Tt(c,a);return z_(e,t,i,u,f,s,r)}else{let u=Fo(n,l),f=iA[u],m=i.direction[f]>=0,_,p;m?(_=gt(n),p=_t(n,l)):(_=_t(n,l),p=gt(n));let x=Ln(_,o,i,s,r)?Lp(_,e,t,i,s,r):null;if(x){let M=x.point[f];if(m?M<=o[p+u]:M>=o[p+u+3])return x}let y=Ln(p,o,i,s,r)?Lp(p,e,t,i,s,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var Mu=new dt,$o=new bn,Xo=new bn,ml=new Le,Y_=new Xt,bu=new Xt;function Z_(n,e,t,i){je.setBuffer(n._roots[e]);let s=Dp(0,n,t,i);return je.clearBuffer(),s}function Dp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Y_.set(t.boundingBox.min,t.boundingBox.max,i),s=Y_),lt(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,m=t.attributes.position,_=yt(n,a),p=Tt(l,o);if(ml.copy(i).invert(),t.boundsTree)return Pt(n,r,bu),bu.matrix.copy(ml),bu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>bu.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(i),x.b.applyMatrix4(i),x.c.applyMatrix4(i),x.needsUpdate=!0;for(let b=_*3,y=(p+_)*3;b<y;b+=3)if(Ft(Xo,b,u,f),Xo.needsUpdate=!0,x.intersectsTriangle(Xo))return!0;return!1}});{let g=qs(t);for(let x=_*3,b=(p+_)*3;x<b;x+=3){Ft($o,x,u,f),$o.a.applyMatrix4(ml),$o.b.applyMatrix4(ml),$o.c.applyMatrix4(ml),$o.needsUpdate=!0;for(let y=0,M=g*3;y<M;y+=3)if(Ft(Xo,y,d,m),Xo.needsUpdate=!0,$o.intersectsTriangle(Xo))return!0}}}else{let h=gt(n),u=_t(n,a);return Pt(h,r,Mu),!!(s.intersectsBox(Mu)&&Dp(h,e,t,i,s)||(Pt(u,r,Mu),s.intersectsBox(Mu)&&Dp(u,e,t,i,s)))}}var wu=new Le,Np=new Xt,gl=new Xt,sA=new D,rA=new D,oA=new D,aA=new D;function K_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Np.set(e.boundingBox.min,e.boundingBox.max,t),Np.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Gn.getPrimitive(),d=Gn.getPrimitive(),m=sA,_=rA,p=null,g=null;s&&(p=oA,g=aA);let x=1/0,b=null,y=null;return wu.copy(t).invert(),gl.matrix.copy(wu),n.shapecast({boundsTraverseOrder:M=>Np.distanceToBox(M),intersectsBounds:(M,T,v)=>v<x&&v<o?(T&&(gl.min.copy(M.min),gl.max.copy(M.max),gl.needsUpdate=!0),!0):!1,intersectsRange:(M,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:S=>gl.distanceToBox(S),intersectsBounds:(S,A,w)=>w<x&&w<o,intersectsRange:(S,A)=>{for(let w=S,E=S+A;w<E;w++){Ft(d,3*w,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let C=M,L=M+T;C<L;C++){Ft(f,3*C,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,m,p);if(R<x&&(_.copy(m),g&&g.copy(p),x=R,b=C,y=w),R<r)return!0}}}});{let v=qs(e);for(let S=0,A=v;S<A;S++){Ft(d,3*S,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,E=M+T;w<E;w++){Ft(f,3*w,c,l),f.needsUpdate=!0;let C=f.distanceToTriangle(d,m,p);if(C<x&&(_.copy(m),g&&g.copy(p),x=C,b=w,y=S),C<r)return!0}}}}}),Gn.releasePrimitive(f),Gn.releasePrimitive(d),x===1/0?null:(i.point?i.point.copy(_):i.point=_.clone(),i.distance=x,i.faceIndex=b,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(wu),_.applyMatrix4(wu),s.distance=_.sub(s.point).length(),s.faceIndex=y),i)}function J_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,m=!1){let _=f*2;if(lt(_,a)){let p=yt(f,o),g=Tt(_,a),x=1/0,b=1/0,y=1/0,M=-1/0,T=-1/0,v=-1/0;for(let S=p,A=p+g;S<A;S++){let w=3*n.resolveTriangleIndex(S);for(let E=0;E<3;E++){let C=w+E;C=i?i[C]:C;let L=s.getX(C),R=s.getY(C),N=s.getZ(C);L<x&&(x=L),L>M&&(M=L),R<b&&(b=R),R>T&&(T=R),N<y&&(y=N),N>v&&(v=N)}}return l[f+0]!==x||l[f+1]!==b||l[f+2]!==y||l[f+3]!==M||l[f+4]!==T||l[f+5]!==v?(l[f+0]=x,l[f+1]=b,l[f+2]=y,l[f+3]=M,l[f+4]=T,l[f+5]=v,!0):!1}else{let p=gt(f),g=_t(f,o),x=m,b=!1,y=!1;if(e){if(!x){let w=p/8+d/32,E=g/8+d/32;b=e.has(w),y=e.has(E),x=!b&&!y}}else b=!0,y=!0;let M=x||b,T=x||y,v=!1;M&&(v=u(p,d,x));let S=!1;T&&(S=u(g,d,x));let A=v||S;if(A)for(let w=0;w<3;w++){let E=p+w,C=g+w,L=l[E],R=l[E+3],N=l[C],F=l[C+3];l[f+w]=L<N?L:N,l[f+w+3]=R>F?R:F}return A}}}function j_(n,e,t,i,s,r,o){je.setBuffer(n._roots[e]),Ln(0,je.float32Array,i,r,o)&&Up(0,n,t,i,s,r,o),je.clearBuffer()}function Up(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,h=n*2;if(lt(h,l)){let f=yt(n,c),d=Tt(h,l);G_(e,t,i,f,d,s,r,o)}else{let f=gt(n);Ln(f,a,i,r,o)&&Up(f,e,t,i,s,r,o);let d=_t(n,c);Ln(d,a,i,r,o)&&Up(d,e,t,i,s,r,o)}}var lA=["x","y","z"];function Q_(n,e,t,i,s,r){je.setBuffer(n._roots[e]);let o=null;return Ln(0,je.float32Array,i,s,r)&&(o=Fp(0,n,t,i,s,r)),je.clearBuffer(),o}function Fp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=n*2;if(lt(c,a)){let u=yt(n,l),f=Tt(c,a);return W_(e,t,i,u,f,s,r)}else{let u=Fo(n,l),f=lA[u],m=i.direction[f]>=0,_,p;m?(_=gt(n),p=_t(n,l)):(_=_t(n,l),p=gt(n));let x=Ln(_,o,i,s,r)?Fp(_,e,t,i,s,r):null;if(x){let M=x.point[f];if(m?M<=o[p+u]:M>=o[p+u+3])return x}let y=Ln(p,o,i,s,r)?Fp(p,e,t,i,s,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var Eu=new dt,qo=new bn,Yo=new bn,_l=new Le,ex=new Xt,Tu=new Xt;function tx(n,e,t,i){je.setBuffer(n._roots[e]);let s=Op(0,n,t,i);return je.clearBuffer(),s}function Op(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),ex.set(t.boundingBox.min,t.boundingBox.max,i),s=ex),lt(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,m=t.attributes.position,_=yt(n,a),p=Tt(l,o);if(_l.copy(i).invert(),t.boundsTree)return Pt(n,r,Tu),Tu.matrix.copy(_l),Tu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Tu.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(i),x.b.applyMatrix4(i),x.c.applyMatrix4(i),x.needsUpdate=!0;for(let b=_,y=p+_;b<y;b++)if(Ft(Yo,3*e.resolveTriangleIndex(b),u,f),Yo.needsUpdate=!0,x.intersectsTriangle(Yo))return!0;return!1}});{let g=qs(t);for(let x=_,b=p+_;x<b;x++){let y=e.resolveTriangleIndex(x);Ft(qo,3*y,u,f),qo.a.applyMatrix4(_l),qo.b.applyMatrix4(_l),qo.c.applyMatrix4(_l),qo.needsUpdate=!0;for(let M=0,T=g*3;M<T;M+=3)if(Ft(Yo,M,d,m),Yo.needsUpdate=!0,qo.intersectsTriangle(Yo))return!0}}}else{let h=gt(n),u=_t(n,a);return Pt(h,r,Eu),!!(s.intersectsBox(Eu)&&Op(h,e,t,i,s)||(Pt(u,r,Eu),s.intersectsBox(Eu)&&Op(u,e,t,i,s)))}}var Au=new Le,Bp=new Xt,xl=new Xt,cA=new D,hA=new D,uA=new D,fA=new D;function nx(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Bp.set(e.boundingBox.min,e.boundingBox.max,t),Bp.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Gn.getPrimitive(),d=Gn.getPrimitive(),m=cA,_=hA,p=null,g=null;s&&(p=uA,g=fA);let x=1/0,b=null,y=null;return Au.copy(t).invert(),xl.matrix.copy(Au),n.shapecast({boundsTraverseOrder:M=>Bp.distanceToBox(M),intersectsBounds:(M,T,v)=>v<x&&v<o?(T&&(xl.min.copy(M.min),xl.max.copy(M.max),xl.needsUpdate=!0),!0):!1,intersectsRange:(M,T)=>{if(e.boundsTree){let v=e.boundsTree;return v.shapecast({boundsTraverseOrder:S=>xl.distanceToBox(S),intersectsBounds:(S,A,w)=>w<x&&w<o,intersectsRange:(S,A)=>{for(let w=S,E=S+A;w<E;w++){let C=v.resolveTriangleIndex(w);Ft(d,3*C,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=M,R=M+T;L<R;L++){let N=n.resolveTriangleIndex(L);Ft(f,3*N,c,l),f.needsUpdate=!0;let F=f.distanceToTriangle(d,m,p);if(F<x&&(_.copy(m),g&&g.copy(p),x=F,b=L,y=w),F<r)return!0}}}})}else{let v=qs(e);for(let S=0,A=v;S<A;S++){Ft(d,3*S,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,E=M+T;w<E;w++){let C=n.resolveTriangleIndex(w);Ft(f,3*C,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,m,p);if(L<x&&(_.copy(m),g&&g.copy(p),x=L,b=w,y=S),L<r)return!0}}}}}),Gn.releasePrimitive(f),Gn.releasePrimitive(d),x===1/0?null:(i.point?i.point.copy(_):i.point=_.clone(),i.distance=x,i.faceIndex=b,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(Au),_.applyMatrix4(Au),s.distance=_.sub(s.point).length(),s.faceIndex=y),i)}function kp(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var Ru=new Xt,Cu=new Vn,ix=new D,sx=new Le,rx=new D,zp=["getX","getY","getZ"],Ii=class n extends _u{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new n(t,{...i,[cl]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let h=new ot(e.index,1,!1);t.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let m=0,_=u.byteLength/32;m<_;m++){let p=8*m,g=2*p;lt(g,d)||(f[p+6]=f[p+6]/8-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,f=c+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let m=o[zp[d]](h),_=o[zp[d]](u),p=o[zp[d]](f),g=m;_<g&&(g=_),p<g&&(g=p);let x=m;_>x&&(x=_),p>x&&(x=p),t[i+d]=g,t[i+d+3]=x}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let m=e,_=e+t;m<_;m++){let g=(r?r[m]:m)*3,x=(m-d)*6,b=g+0,y=g+1,M=g+2;a&&(b=a[b],y=a[y],M=a[M]),l||(b=b*u+h,y=y*u+h,M=M*u+h);for(let T=0;T<3;T++){let v,S,A;l?(v=o[f[T]](b),S=o[f[T]](y),A=o[f[T]](M)):(v=c[b+T],S=c[y+T],A=c[M+T]);let w=v;S<w&&(w=S),A<w&&(w=A);let E=v;S>E&&(E=S),A>E&&(E=A);let C=(E-w)/2,L=T*2;i[x+L+0]=w+C,i[x+L+1]=C+(Math.abs(w)+C)*Uo}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;sx.copy(e.matrixWorld).invert(),Cu.copy(t.ray).applyMatrix4(sx),rx.setFromMatrixScale(e.matrixWorld),ix.copy(Cu.direction).multiply(rx);let r=ix.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Cu,s,o,a);l=kp(l,e,t),l&&i.push(l)}else{let l=this.raycast(Cu,s,o,a);for(let c=0,h=l.length;c<h;c++){let u=kp(l[c],e,t);u&&i.push(u)}}return i}refit(e=null){return(this.indirect?J_:V_)(this,e)}raycast(e,t=wi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?j_:X_;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,i,s);return o}raycastFirst(e,t=wi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?Q_:q_;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?tx:Z_;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=Gn.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?$_:H_});return Gn.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=Gn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Gn.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,m,_,p,g,x,b,y)=>{for(let M=_,T=_+p;M<T;M++){let v=e.resolveTriangleIndex(M);Ft(c,v*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let S=d,A=d+m;S<A;S++){let w=this.resolveTriangleIndex(S);if(Ft(o,w*3,a,l),o.needsUpdate=!0,r(o,c,w,v,g,x,b,y))return!0}}return!1};if(s){let d=s;s=function(m,_,p,g,x,b,y,M){return d(m,_,p,g,x,b,y,M)?!0:f(m,_,p,g,x,b,y,M)}}else s=f}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return Ru.set(e.min,e.max,t),Ru.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Ru.intersectsBox(i),intersectsTriangle:i=>Ru.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?nx:K_)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return D_(this,e,t,i,s)}};var yl=[{id:"pla",name:"PLA",density:1.24,tech:"fdm",minWall:.8,maxOverhang:45,note:"Einfach zu drucken, wird ab ca. 55 \xB0C weich (Auto/Sonne)."},{id:"petg",name:"PETG",density:1.27,tech:"fdm",minWall:.8,maxOverhang:40,note:"Z\xE4her und hitzefester als PLA, neigt zu F\xE4den."},{id:"abs",name:"ABS",density:1.04,tech:"fdm",minWall:.8,maxOverhang:45,note:"Hitzefest, braucht geschlossenen Drucker (Verzug)."},{id:"asa",name:"ASA",density:1.07,tech:"fdm",minWall:.8,maxOverhang:45,note:"Wie ABS, UV-best\xE4ndig \u2013 gut f\xFCr drau\xDFen."},{id:"tpu",name:"TPU 95A",density:1.21,tech:"fdm",minWall:1.2,maxOverhang:35,note:"Flexibel. Langsam drucken, \xDCberh\xE4nge schwierig."},{id:"pa",name:"Nylon (PA)",density:1.14,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr z\xE4h, muss trocken gelagert werden."},{id:"pc",name:"PC",density:1.2,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr hitzefest, braucht hohe Temperaturen und Geh\xE4use."},{id:"resin",name:"Resin (Standard)",density:1.12,tech:"sla",minWall:.5,maxOverhang:30,note:"Sehr fein, aber spr\xF6de. Hohle Teile brauchen Ablaufl\xF6cher."}],vl=[{id:"a1mini",name:"Bambu Lab A1 mini",vol:[180,180,180],tech:"fdm"},{id:"a1",name:"Bambu Lab A1",vol:[256,256,256],tech:"fdm"},{id:"p1s",name:"Bambu Lab P1S / X1C",vol:[256,256,256],tech:"fdm"},{id:"mk4",name:"Prusa MK4S",vol:[250,210,220],tech:"fdm"},{id:"prusaxl",name:"Prusa XL",vol:[360,360,360],tech:"fdm"},{id:"mini",name:"Prusa MINI+",vol:[180,180,180],tech:"fdm"},{id:"ender3v3",name:"Creality Ender-3 V3 SE",vol:[220,220,250],tech:"fdm"},{id:"k1",name:"Creality K1 / K1C",vol:[220,220,250],tech:"fdm"},{id:"neptune4",name:"Elegoo Neptune 4 Pro",vol:[225,225,265],tech:"fdm"},{id:"mars",name:"Elegoo Mars 5 (Resin)",vol:[153,77,165],tech:"sla"},{id:"saturn",name:"Elegoo Saturn 4 (Resin)",vol:[218,123,220],tech:"sla"},{id:"photon",name:"Anycubic Photon Mono M5s (Resin)",vol:[218,123,200],tech:"sla"}],hx=[10,15,20,40,100],Pr=new D,Zo=new D,Ko=new D,ox=new D,ax=new D,Ir=new D;function dA(n){if(n.userData.printFacts)return n.userData.printFacts;let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length/3:e.count/3,s=(A,w)=>t?t[A*3+w]:A*3+w,r=0,o=0,a=new Float32Array(i),l=new Float32Array(i*3),c=new Float32Array(i*3);for(let A=0;A<i;A++){Pr.fromBufferAttribute(e,s(A,0)),Zo.fromBufferAttribute(e,s(A,1)),Ko.fromBufferAttribute(e,s(A,2)),r+=Pr.dot(Ir.crossVectors(Zo,Ko)),ox.subVectors(Zo,Pr),ax.subVectors(Ko,Pr),Ir.crossVectors(ox,ax);let w=Ir.length(),E=w/2;a[A]=E,o+=E,w>0&&Ir.divideScalar(w),l.set([Ir.x,Ir.y,Ir.z],A*3),c.set([(Pr.x+Zo.x+Ko.x)/3,(Pr.y+Zo.y+Ko.y)/3,(Pr.z+Zo.z+Ko.z)/3],A*3)}if((r<0?-1:1)<0)for(let A=0;A<l.length;A++)l[A]=-l[A];let u=Math.abs(r)/6,f=1e3,d=new Map,m=new Int32Array(e.count);for(let A=0;A<e.count;A++){let w=Math.round(e.getX(A)*f)+","+Math.round(e.getY(A)*f)+","+Math.round(e.getZ(A)*f),E=d.get(w);E===void 0&&(E=d.size,d.set(w,E)),m[A]=E}let _=new Map;for(let A=0;A<i;A++)for(let w=0;w<3;w++){let E=m[s(A,w)],C=m[s(A,(w+1)%3)];if(E===C)continue;if(E>C){let R=E;E=C,C=R}let L=E*4194304+C;_.set(L,(_.get(L)||0)+1)}let p=0,g=0;for(let A of _.values())A===1?p++:A>2&&g++;let x=0;for(let A=0;A<i;A++)a[A]<1e-8&&x++;let b=new Int32Array(d.size);for(let A=0;A<b.length;A++)b[A]=A;let y=A=>{for(;b[A]!==A;)b[A]=b[b[A]],A=b[A];return A};for(let A=0;A<i;A++){let w=y(m[s(A,0)]),E=y(m[s(A,1)]),C=y(m[s(A,2)]);b[E]=w,b[y(C)]=y(w)}let M=new Set;for(let A=0;A<i;A++)M.add(y(m[s(A,0)]));let T=M.size,v=r<0;n.computeBoundingBox();let S={volume:u,area:o,triCount:i,triArea:a,triNormal:l,triCenter:c,openEdges:p,nonManifold:g,degenerate:x,shells:T,invertedNormals:v,box:n.boundingBox.clone(),thickness:null};return n.userData.printFacts=S,S}function pA(n,e,t=1500){if(e.thickness)return e.thickness;n.boundsTree||(n.boundsTree=new Ii(n,{indirect:!0}));let i=n.boundsTree,s=e.triArea.length,r=new Float64Array(s),o=0;for(let _=0;_<s;_++)o+=e.triArea[_],r[_]=o;let a=new Vn,l=[],c=[],h=e.invertedNormals?-1:1,u=12345,f=()=>(u=u*1103515245+12345&2147483647)/2147483647,d=Math.min(t,s*4);for(let _=0;_<d;_++){let p=f()*o,g=0,x=s-1;for(;g<x;){let S=g+x>>1;r[S]<p?g=S+1:x=S}let b=g,y=e.triNormal[b*3],M=e.triNormal[b*3+1],T=e.triNormal[b*3+2];if(y===0&&M===0&&T===0)continue;a.direction.set(-y,-M,-T),a.origin.set(e.triCenter[b*3],e.triCenter[b*3+1],e.triCenter[b*3+2]).addScaledVector(a.direction,.001);let v=i.raycastFirst(a,Jt);if(!(!v||v.distance<=.001)){if(v.face){let S=v.face.normal;if((S.x*y+S.y*M+S.z*T)*h>-.5)continue}l.push(v.distance),c.push({d:v.distance,t:b})}}l.sort((_,p)=>_-p);let m=_=>l.length?l[Math.min(l.length-1,Math.floor(l.length*_))]:null;return e.thickness={samples:l,points:c,p05:m(.05),p50:m(.5),min:l.length?l[0]:null},e.thickness}var mA=[{name:"wie im Modell (Z oben)",up:new D(0,0,1)},{name:"auf den Kopf gestellt",up:new D(0,0,-1)},{name:"auf die Vorderseite gelegt",up:new D(0,1,0)},{name:"auf die R\xFCckseite gelegt",up:new D(0,-1,0)},{name:"auf die linke Seite gelegt",up:new D(1,0,0)},{name:"auf die rechte Seite gelegt",up:new D(-1,0,0)}];function gA(n,e,t,i,s="fdm"){let r=Math.abs(e.x)>.5?"x":Math.abs(e.y)>.5?"y":"z",o=t[r],a=Math.min(...["x","y","z"].filter(h=>h!==r).map(h=>t[h]));n.height=o;let l=o/Math.max(a,1e-6),c=s==="fdm"?Math.max(0,l-3)*.02*i:0;return n.over-n.bed*.2+c}function lx(n,e,t){return e!==n&&e.score<n.score-.01*t}function _A(n,e,t){let i=-Math.sin(Yn.degToRad(90-t)),s=1/0,r=n.triArea.length;for(let h=0;h<r;h++){let u=n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z;u<s&&(s=u)}let o=0,a=0,l=.05,c=new Uint8Array(r);for(let h=0;h<r;h++){let u=n.triNormal[h*3]*e.x+n.triNormal[h*3+1]*e.y+n.triNormal[h*3+2]*e.z;if(u>=i)continue;if(n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z-s<l&&u<-.99){a+=n.triArea[h];continue}o+=n.triArea[h],c[h]=1}return{over:o,bed:a,mask:c}}function cx(n,e){let t=[n.x,n.y,n.z],i=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];for(let s of i)if(t[s[0]]<=e[0]&&t[s[1]]<=e[1]&&t[s[2]]<=e[2])return!0;return!1}function Sl(n,e,t,i=1.2){let s=n.volume*e.density/1e3;if(e.tech==="sla"||t>=100)return{grams:s,solid:s};let r=Math.min(n.volume,n.area*i),o=Math.max(0,n.volume-r);return{grams:(r+o*t/100)*e.density/1e3,solid:s}}function ux(n,e,t){let i=dA(n),s=pA(n,i),r=i.box.getSize(new D),o=[];cx(r,t.vol)||o.push({code:"BUILD_VOLUME",level:"bad",text:`Passt nicht in den Bauraum (${t.vol.join(" \xD7 ")} mm). Teilen oder anderen Drucker w\xE4hlen.`});let a=xA(i);for(let _ of a)o.push(_);if(s.p05!==null){let _=s.samples.filter(p=>p<e.minWall).length/s.samples.length;s.p05<e.minWall*.5&&_>.02?o.push({code:"WALL_TOO_THIN",level:"bad",text:`Sehr d\xFCnne W\xE4nde (ca. ${qe(s.p05,2)} mm). F\xFCr ${e.name} mindestens ${qe(e.minWall,1)} mm.`}):_>.05&&o.push({code:"THIN_WALLS",level:"warn",text:`${Math.round(_*100)} % der W\xE4nde d\xFCnner als ${qe(e.minWall,1)} mm (d\xFCnnste ca. ${qe(s.p05,2)} mm).`})}let l=mA.map(_=>{let p=_A(i,_.up,e.maxOverhang);return{..._,...p,score:gA(p,_.up,r,i.area,e.tech)}}),c=l[0],h=l.reduce((_,p)=>p.score<_.score?p:_),u=c.over/i.area;if(u>.08?o.push({code:"OVERHANG_SUPPORT",level:e.tech==="sla"?"ok":"warn",text:`${Math.round(u*100)} % der Fl\xE4che \xFCberh\xE4ngen mehr als ${e.maxOverhang}\xB0 \u2013 St\xFCtzen n\xF6tig.`}):u>.01&&o.push({code:"OVERHANG_MINOR",level:"ok",text:`Kleine \xDCberh\xE4nge (${Math.round(u*100)} % der Fl\xE4che), evtl. St\xFCtzen an wenigen Stellen.`}),lx(c,h,i.area)){let _=[];if(h.over<c.over*.9){let p=g=>g<.1?qe(g*100,1):String(Math.round(g*100));_.push(`weniger St\xFCtzen (${p(h.over/i.area)} % statt ${p(u)} %)`)}h.bed>c.bed*1.5+10&&_.push(`mehr Auflage (${qe(h.bed,0)} statt ${qe(c.bed,0)} mm\xB2)`),h.height<r.z*.8&&_.push(`niedriger (${qe(h.height,0)} statt ${qe(r.z,0)} mm)`),o.push({code:"ORIENTATION_TIP",level:"ok",text:`Tipp: ${h.name} \u2013 ${_.length?_.join(", "):"stabiler"}.`})}let f=c.bed/Math.max(r.x*r.y,1e-6);e.tech==="fdm"&&c.bed<20&&r.z>3*Math.sqrt(Math.max(c.bed,1))&&o.push({code:"SMALL_BED_CONTACT",level:"warn",text:`Wenig Auflagefl\xE4che auf dem Druckbett (${qe(c.bed,0)} mm\xB2) \u2013 Brim oder andere Ausrichtung verwenden.`});let d=Math.min(r.x,r.y);e.tech==="fdm"&&r.z>6*d&&r.z>40&&o.push({code:"TALL_THIN",level:"warn",text:"Hoch und schmal \u2013 kann beim Drucken wackeln. Liegend drucken oder Brim."});let m=o.some(_=>_.level==="bad")?"bad":o.some(_=>_.level==="warn")?"warn":"ok";return{dirs:l.map(_=>({name:_.name,up:[_.up.x,_.up.y,_.up.z],over:_.over,bed:_.bed,height:_.height,score:_.score})),facts:i,size:r,thickness:s,issues:o,level:m,overhangMask:c.mask,bedShare:f,geoOk:!a.some(_=>_.level!=="ok"),fits:cx(r,t.vol),overhangShare:u,bedContact:c.bed,bestOrientation:{name:h.name,up:[h.up.x,h.up.y,h.up.z],overhangShare:h.over/i.area,bedContact:h.bed,height:h.height,turn:lx(c,h,i.area)}}}function qe(n,e=1){return n==null||!isFinite(n)?"\u2013":n.toFixed(e).replace(".",",")}function xA(n){let e=[],t=Math.max(n.triCount*1.5,1),i=n.openEdges/t,s=n.nonManifold/t,r=n.openEdges+n.nonManifold;return i>.01?e.push({code:"NOT_CLOSED",level:"bad",geo:!0,text:`Nicht geschlossen: ${n.openEdges} offene Kanten. Kein g\xFCltiger Volumenk\xF6rper \u2013 vor dem Druck reparieren.`}):i>.002&&e.push({code:"SMALL_GAPS",level:"warn",geo:!0,text:`Kleine L\xFCcken in der Oberfl\xE4che (${n.openEdges} offene Kanten). Slicer repariert das meist.`}),s>.002&&e.push({code:"NON_MANIFOLD",level:"warn",geo:!0,text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante).`}),n.invertedNormals&&e.push({code:"INVERTED_NORMALS",level:"warn",geo:!0,text:"Fl\xE4chen zeigen nach innen (Normalen invertiert)."}),e.length||e.push({code:"GEOMETRY_OK",level:"ok",geo:!0,text:r?`Geometrie geschlossen (${r} winzige Netz-N\xE4hte durch die Triangulierung, unkritisch).`:"Geometrie geschlossen und sauber."}),n.shells>1&&e.push({code:"MULTIPLE_SHELLS",level:"ok",geo:!0,text:`Besteht aus ${n.shells} getrennten K\xF6rpern.`}),e}function yA(n,e){let t=new Vn(e.clone(),new D(.5773,.5774,.5775).normalize());return n.raycast(t,Jt).length%2===1}function fx(n,e,t,i=400){t.boundsTree||(t.boundsTree=new Ii(t,{indirect:!0}));let s=e.triArea.length,r=new Float64Array(s),o=0;for(let d=0;d<s;d++)o+=e.triArea[d],r[d]=o;let a=777,l=0,c=0,h=()=>(a=a*1103515245+12345&2147483647)/2147483647,u=t.boundingBox,f=new D;for(let d=0;d<i;d++){let m=h()*o,_=0,p=s-1;for(;_<p;){let g=_+p>>1;r[g]<m?_=g+1:p=g}f.set(e.triCenter[_*3],e.triCenter[_*3+1],e.triCenter[_*3+2]).addScaledVector(new D(e.triNormal[_*3],e.triNormal[_*3+1],e.triNormal[_*3+2]),-.05),u.containsPoint(f)&&(c++,yA(t.boundsTree,f)&&l++)}return{share:l/i,hits:l,tested:c}}function Pu(n){if(n.userData.shapeMesh)return n.userData.shapeMesh;let e=n.attributes.position.array,t=n.index?n.index.array:null,i=t?t.length/3:e.length/9,s=(p,g)=>t?t[p*3+g]:p*3+g,r=new Map,o=e.length/3,a=new Int32Array(o),l=[];for(let p=0;p<o;p++){let g=Math.round(e[p*3]*1e3)+","+Math.round(e[p*3+1]*1e3)+","+Math.round(e[p*3+2]*1e3),x=r.get(g);x===void 0&&(x=r.size,r.set(g,x),l.push(e[p*3],e[p*3+1],e[p*3+2])),a[p]=x}let c=new Float64Array(l),h=new Int32Array(i*3),u=new Float64Array(i*3),f=new Float64Array(i*3),d=new Float64Array(i),m=0;for(let p=0;p<i;p++){let g=a[s(p,0)],x=a[s(p,1)],b=a[s(p,2)];h[p*3]=g,h[p*3+1]=x,h[p*3+2]=b;let y=c[g*3],M=c[g*3+1],T=c[g*3+2],v=c[x*3]-y,S=c[x*3+1]-M,A=c[x*3+2]-T,w=c[b*3]-y,E=c[b*3+1]-M,C=c[b*3+2]-T,L=S*C-A*E,R=A*w-v*C,N=v*E-S*w,F=Math.hypot(L,R,N);m+=y*(c[x*3+1]*c[b*3+2]-c[x*3+2]*c[b*3+1])-M*(c[x*3]*c[b*3+2]-c[x*3+2]*c[b*3])+T*(c[x*3]*c[b*3+1]-c[x*3+1]*c[b*3]),d[p]=F/2,F>0&&(L/=F,R/=F,N/=F),u[p*3]=L,u[p*3+1]=R,u[p*3+2]=N,f[p*3]=y+(v+w)/3,f[p*3+1]=M+(S+E)/3,f[p*3+2]=T+(A+C)/3}if(m<0)for(let p=0;p<u.length;p++)u[p]=-u[p];let _={nt:i,P:c,tri:h,nrm:u,cen:f,area:d,flipped:m<0};return n.userData.shapeMesh=_,_}function Iu(n,e){let t=new Int32Array(n.nt).fill(-1),i=[];e&&e.length&&e.forEach((s,r)=>{let o=[];for(let a=s.first;a<=s.last&&a<n.nt;a++)o.push(a),t[a]=r;i.push({index:r,tris:o})});for(let s of i)Object.assign(s,Hp(n,s.tris));return{faces:i,of:t,brep:i.length>0}}function Hp(n,e){let t=0,i=[0,0,0],s=[0,0,0],r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let c of e){let h=n.area[c];t+=h;for(let u=0;u<3;u++)i[u]+=n.cen[c*3+u]*h,s[u]+=n.nrm[c*3+u]*h;for(let u=0;u<3;u++){let f=n.tri[c*3+u];for(let d=0;d<3;d++){let m=n.P[f*3+d];m<r[d]&&(r[d]=m),m>o[d]&&(o[d]=m)}}}if(t>0)for(let c=0;c<3;c++)i[c]/=t;let a=Math.hypot(s[0],s[1],s[2])||1;for(let c=0;c<3;c++)s[c]/=a;let l=1;for(let c of e)l=Math.min(l,n.nrm[c*3]*s[0]+n.nrm[c*3+1]*s[1]+n.nrm[c*3+2]*s[2]);return{area:t,center:i,normal:s,planar:e.length>0&&l>.9995,min:r,max:o}}function vA(n){let e=[[n[0],n[1],n[2]],[n[1],n[3],n[4]],[n[2],n[4],n[5]]],t=[[1,0,0],[0,1,0],[0,0,1]];for(let i=0;i<30;i++){let s=0,r=1,o=Math.abs(e[0][1]);if(Math.abs(e[0][2])>o&&(s=0,r=2,o=Math.abs(e[0][2])),Math.abs(e[1][2])>o&&(s=1,r=2,o=Math.abs(e[1][2])),o<1e-14)break;let a=(e[r][r]-e[s][s])/(2*e[s][r]),l=Math.sign(a||1)/(Math.abs(a)+Math.sqrt(a*a+1)),c=1/Math.sqrt(l*l+1),h=l*c;for(let u=0;u<3;u++){let f=e[u][s],d=e[u][r];e[u][s]=c*f-h*d,e[u][r]=h*f+c*d}for(let u=0;u<3;u++){let f=e[s][u],d=e[r][u];e[s][u]=c*f-h*d,e[r][u]=h*f+c*d}for(let u=0;u<3;u++){let f=t[u][s],d=t[u][r];t[u][s]=c*f-h*d,t[u][r]=h*f+c*d}}return[0,1,2].map(i=>({val:e[i][i],vec:[t[0][i],t[1][i],t[2][i]]})).sort((i,s)=>i.val-s.val)}function SA(n,e){let t=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),i=t(n);return Math.abs(i)<1e-12?null:[0,1,2].map(s=>t(n.map((r,o)=>r.map((a,l)=>l===s?e[o]:a)))/i)}var Ml=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],dx=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],px=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function MA(n){let e=px(n),t=Math.abs(e[0])>=Math.abs(e[1])&&Math.abs(e[0])>=Math.abs(e[2])?0:Math.abs(e[1])>=Math.abs(e[2])?1:2;e[t]<0&&(e=e.map(o=>-o));let i=Math.abs(e[2])<.9?[0,0,1]:[1,0,0],s=px(dx(i,e)),r=dx(e,s);return{a:e,u:s,v:r}}function mx(n,e){if(e.length<4)return null;let t=[0,0,0,0,0,0],i=0;for(let w of e){let E=n.area[w],C=n.nrm[w*3],L=n.nrm[w*3+1],R=n.nrm[w*3+2];t[0]+=E*C*C,t[1]+=E*C*L,t[2]+=E*C*R,t[3]+=E*L*L,t[4]+=E*L*R,t[5]+=E*R*R,i+=E}if(i<=0)return null;let s=vA(t.map(w=>w/i));if(s[0].val>.003||s[1].val<.02)return null;let r=MA(s[0].vec),o=0,a=0,l=0,c=0,h=0,u=0,f=0,d=0,m=0,_=[];for(let w of e){let E=n.area[w],C=[n.cen[w*3],n.cen[w*3+1],n.cen[w*3+2]],L=[n.nrm[w*3],n.nrm[w*3+1],n.nrm[w*3+2]],R=Ml(C,r.u),N=Ml(C,r.v),F=Ml(L,r.u),O=Ml(L,r.v);_.push([R,N,F,O,Ml(C,r.a),E]),o+=E,c+=E,l+=E*F,h+=E*O,u+=E*(F*F+O*O),f+=E*R,d+=E*N,m+=E*(R*F+N*O)}let p=SA([[o,0,l],[0,c,h],[l,h,u]],[f,d,m]);if(!p)return null;let[g,x]=p,b=0,y=0;for(let[w,E,C,L,,R]of _)b+=R*((w-g)*C+(E-x)*L),y+=R;b/=y;let M=Math.abs(b);if(M<.05||M>1e4)return null;let T=0,v=1/0,S=-1/0,A=[];for(let[w,E,C,L,R]of _){T=Math.max(T,Math.abs(Math.hypot(w-g,E-x)-M));let N=Math.atan2(L,C);A.push(N),v=Math.min(v,R),S=Math.max(S,R)}return T>.06*M+.02?null:{axis:r.a,frame:r,q:[g,x],radius:b,angles:A,axial:[v,S]}}function Lu(n){if(n.length<2)return 360;let e=n.slice().sort((i,s)=>i-s),t=e[0]+2*Math.PI-e[e.length-1];for(let i=1;i<e.length;i++)t=Math.max(t,e[i]-e[i-1]);return t*180/Math.PI}function gx(n){let e=n.frame,t=(n.axial[0]+n.axial[1])/2;return[0,1,2].map(i=>e.u[i]*n.q[0]+e.v[i]*n.q[1]+e.a[i]*t)}function bl(n,e,t,i=!1){let s=new Map;for(let r=0;r<n.nt;r++)for(let o=0;o<3;o++){let a=n.tri[r*3+o],l=n.tri[r*3+(o+1)%3];if(a===l)continue;if(a>l){let u=a;a=l,l=u}let c=a*67108864+l,h=s.get(c);h===void 0?s.set(c,r):h>=0&&((i||e[h]!==e[r])&&t(h,r,a,l),s.set(c,-1))}}function Du(n,e,t,i,s){let r=-1;for(let a=0;a<3;a++){let l=n.tri[t*3+a];l!==i&&l!==s&&(r=l)}return r<0?!1:(n.P[r*3]-n.P[i*3])*n.nrm[e*3]+(n.P[r*3+1]-n.P[i*3+1])*n.nrm[e*3+1]+(n.P[r*3+2]-n.P[i*3+2])*n.nrm[e*3+2]>1e-6}function Nu(n,e,t){let i=new Map;for(let s of e)for(let r=0;r<3;r++){let o=n.tri[s*3+r],a=n.tri[s*3+(r+1)%3];if(o>a){let c=o;o=a,a=c}let l=o*67108864+a;i.set(l,(i.get(l)||0)+1)}for(let[s,r]of i){if(r!==1)continue;let o=Math.floor(s/67108864),a=s%67108864;t.push(n.P[o*3],n.P[o*3+1],n.P[o*3+2],n.P[a*3],n.P[a*3+1],n.P[a*3+2])}return t}var Qt=(n,e=2)=>n==null||!isFinite(n)?null:+(+n).toFixed(e),Dn=(n,e=2)=>n.map(t=>Qt(t,e));var pi=(n,e=1)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",","),cn=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Jo=(n,e)=>[n.nrm[e*3],n.nrm[e*3+1],n.nrm[e*3+2]],Uu=(n,e)=>[n.cen[e*3],n.cen[e*3+1],n.cen[e*3+2]];function _x(n){n.boundsTree||(n.boundsTree=new Ii(n,{indirect:!0}));let e=n.boundsTree,t=new Vn;return(i,s,r=.002)=>{t.origin.set(i[0]+s[0]*r,i[1]+s[1]*r,i[2]+s[2]*r),t.direction.set(s[0],s[1],s[2]);let o=e.raycastFirst(t,Jt);return o?{d:o.distance+r,t:o.faceIndex}:null}}function bA(n,e,t,i){let s=new Map;for(let r of e){let o=i&&t[r]>=0?t[r]:0;s.has(o)||s.set(o,[]),s.get(o).push(r)}return[...s.entries()]}var wA=(()=>{let n=[[0,0,-1]];for(let e=0;e<8;e++){let t=e*Math.PI/4;n.push([Math.cos(t),Math.sin(t),0]),n.push([Math.cos(t)*.7071,Math.sin(t)*.7071,-.7071])}return n})();function xx(n,e,t,i,s,r,o){let a=_x(n),l=1/0;for(let f=2;f<e.P.length;f+=3)l=Math.min(l,e.P[f]);let c=-Math.sin((90-r.overhang)*Math.PI/180),h=[];for(let f=0;f<e.nt;f++){let d=e.nrm[f*3+2];if(d>=c||e.area[f]<=1e-6)continue;let m=Uu(e,f);if(m[2]-l<.1)continue;let _=[m[0]+e.nrm[f*3]*.01,m[1]+e.nrm[f*3+1]*.01,m[2]+d*.01],p=!1;for(let g of wA)if(!a(_,g,.001)){p=!0;break}p||h.push(f)}let u=[];for(let[f,d]of bA(e,h,i,s)){let m=Hp(e,d);if(m.area<1)continue;let _=m.normal[2]<-.995,p=Math.min(m.max[0]-m.min[0],m.max[1]-m.min[1]);if(_&&p<=r.bridgeMax)continue;let g=Math.round(Math.acos(Math.max(-1,Math.min(1,-m.normal[2])))*180/Math.PI);u.push({k:f,tris:d,s:m,flat:_,span:p,overhangDeg:90-g})}u.sort((f,d)=>d.s.area-f.s.area);for(let f of u.slice(0,6)){let d={faces:s&&f.k>=0?[f.k]:[],center_mm:Dn(f.s.center),area_mm2:Qt(f.s.area,1)};f.flat?o({rule:"CAVITY_BRIDGE",level:"warn",...d,span_mm:Qt(f.span,1),target_mm:r.bridgeMax,text:`Br\xFCcke ca. ${pi(f.span,0)} mm in einem Hohlraum (\xFCber ${pi(r.bridgeMax,0)} mm) \u2013 St\xFCtzen dort nicht entfernbar. Decke anschr\xE4gen (Dach/Spitze) oder Teil teilen.`},f.tris):o({rule:"CAVITY_OVERHANG",level:"warn",...d,overhang_deg:f.overhangDeg,target_deg:r.overhang,text:`\xDCberhang ${f.overhangDeg}\xB0 in einem Hohlraum (steiler als ${r.overhang}\xB0 zur Senkrechten) \u2013 St\xFCtzen dort nicht entfernbar. Steiler anschr\xE4gen oder Teil teilen.`},f.tris)}u.length>6&&o({rule:"CAVITY_OVERHANG",level:"warn",faces:[],more:u.length-6,text:`\u2026 und ${u.length-6} weitere Stellen in Hohlr\xE4umen.`})}function yx(n,e,t,i,s,r){let o=_x(n),a=[];for(let h of t.filter(u=>u.planar&&u.area>=20).sort((u,f)=>f.area-u.area))if(a.some(u=>cn(u,h.normal)>.999)||a.push(h.normal),a.length>=6)break;let l=new Set,c=[];for(let h of a){let u=new Map;for(let f of t){if(l.has(f.index)||f.tris.length===0)continue;let d=!0,m=1/0,_=-1/0;for(let b of f.tris){if(Math.abs(cn(Jo(e,b),h))>.08){d=!1;break}for(let y=0;y<3;y++){let M=e.tri[b*3+y],T=e.P[M*3]*h[0]+e.P[M*3+1]*h[1]+e.P[M*3+2]*h[2];m=Math.min(m,T),_=Math.max(_,T)}}if(!d)continue;let p=_-m,g=Math.hypot(f.max[0]-f.min[0],f.max[1]-f.min[1],f.max[2]-f.min[2]);if(p<.15||p>2.5||g>25)continue;let x=Math.round(m*20)+":"+Math.round(_*20);u.has(x)||u.set(x,{lo:m,hi:_,list:[]}),u.get(x).list.push(f)}for(let f of u.values()){if(f.list.length<10)continue;let d=f.list,m=d.map((x,b)=>b),_=x=>m[x]===x?x:m[x]=_(m[x]),p=(x,b)=>[0,1,2].every(y=>x.min[y]-3<=b.max[y]&&b.min[y]-3<=x.max[y]);for(let x=0;x<d.length;x++)for(let b=x+1;b<d.length;b++)p(d[x],d[b])&&(m[_(x)]=_(b));let g=new Map;d.forEach((x,b)=>{let y=_(b);g.has(y)||g.set(y,[]),g.get(y).push(x)});for(let x of g.values()){if(x.length<10)continue;let b=new Set(x.map(O=>O.index));x.forEach(O=>l.add(O.index));let y=[1/0,1/0,1/0],M=[-1/0,-1/0,-1/0];for(let O of x)for(let W=0;W<3;W++)y[W]=Math.min(y[W],O.min[W]),M[W]=Math.max(M[W],O.max[W]);let T=0,v=0,S=0;for(let O of t){let W=O.planar?cn(O.normal,h):0;if(Math.abs(W)<.999||![0,1,2].every($=>O.min[$]-.5<=M[$]&&y[$]-.5<=O.max[$]))continue;let z=cn(O.center,h);if(Math.abs(z-f.hi)<.05)T+=O.area;else if(Math.abs(z-f.lo)<.05)v+=O.area;else continue;S+=W*O.area}let A=S>=0?T:v,w=S>=0?v:T,E=A<w,C=[];for(let O of x){let W=Math.max(1,Math.floor(O.tris.length/12));for(let z=0;z<O.tris.length;z+=W){let $=O.tris[z],j=Jo(e,$),le=E?j.map(K=>-K):j,xe=o(Uu(e,$),le);xe&&xe.d<6&&b.has(i[xe.t])&&cn(Jo(e,xe.t),j)<-.5&&C.push(xe.d)}}if(C.length<5)continue;C.sort((O,W)=>O-W);let L=C[Math.floor(C.length*.1)],R=f.hi-f.lo,N=x.flatMap(O=>O.tris),F=[0,1,2].map(O=>(y[O]+M[O])/2);c.push({raised:E,stroke:L,depth:R,walls:x,tris:N,center:F})}}}for(let h of c.slice(0,6)){let u=h.raised?"Erhabene Schrift/Relief":"Gravierte Schrift/Relief",f={faces:h.walls.map(d=>d.index),center_mm:Dn(h.center),stroke_mm:Qt(h.stroke),depth_mm:Qt(h.depth),raised:h.raised,target_stroke_mm:s.textStroke};h.stroke<s.textStroke?r({rule:"TEXT_STROKE",level:"warn",...f,text:`${u}: Strich ca. ${pi(h.stroke,2)} mm (unter ${pi(s.textStroke)} mm) \u2013 d\xFCnne Striche fallen beim Druck weg. Strich verbreitern oder gr\xF6\xDFere Schrift.`},h.tris):h.depth>=s.textDepth?r({rule:"TEXT_DEPTH",level:"ok",...f,target_depth_mm:s.textDepth,text:`${u}: Strich ${pi(h.stroke,2)} mm passt, ${h.raised?"H\xF6he":"Tiefe"} ${pi(h.depth,2)} mm \u2013 unter ${pi(s.textDepth)} mm reicht und spart Zeit.`},h.tris):r({rule:"TEXT_OK",level:"ok",...f,text:`${u}: Strich ${pi(h.stroke,2)} mm, ${h.raised?"H\xF6he":"Tiefe"} ${pi(h.depth,2)} mm \u2013 passt.`},h.tris)}}function EA(n){let e=[[n[0],n[1],n[2]],[n[1],n[3],n[4]],[n[2],n[4],n[5]]],t=[[1,0,0],[0,1,0],[0,0,1]];for(let i=0;i<30;i++){let s=0,r=1,o=Math.abs(e[0][1]);if(Math.abs(e[0][2])>o&&(s=0,r=2,o=Math.abs(e[0][2])),Math.abs(e[1][2])>o&&(s=1,r=2,o=Math.abs(e[1][2])),o<1e-14)break;let a=(e[r][r]-e[s][s])/(2*e[s][r]),l=Math.sign(a||1)/(Math.abs(a)+Math.sqrt(a*a+1)),c=1/Math.sqrt(l*l+1),h=l*c;for(let u=0;u<3;u++){let f=e[u][s],d=e[u][r];e[u][s]=c*f-h*d,e[u][r]=h*f+c*d}for(let u=0;u<3;u++){let f=e[s][u],d=e[r][u];e[s][u]=c*f-h*d,e[r][u]=h*f+c*d}for(let u=0;u<3;u++){let f=t[u][s],d=t[u][r];t[u][s]=c*f-h*d,t[u][r]=h*f+c*d}}return[0,1,2].map(i=>({val:e[i][i],vec:[t[0][i],t[1][i],t[2][i]]})).sort((i,s)=>i.val-s.val)}function TA(n,e){if(e.length<12)return null;let t=[0,0,0,0,0,0],i=0;for(let C of e){let L=n.area[C],[R,N,F]=Jo(n,C);t[0]+=L*R*R,t[1]+=L*R*N,t[2]+=L*R*F,t[3]+=L*N*N,t[4]+=L*N*F,t[5]+=L*F*F,i+=L}if(i<=0)return null;let s=EA(t.map(C=>C/i)),r,o;Math.abs(s[1].val-s[2].val)<Math.abs(s[0].val-s[1].val)?(r=s[0],o=[s[1],s[2]]):(r=s[2],o=[s[0],s[1]]);let a=(o[0].val+o[1].val)/2;if(Math.abs(o[0].val-o[1].val)>.25*a)return null;let l=Math.sqrt(Math.max(0,r.val));if(l<.35||l>.95)return null;let c=r.vec,h=Math.abs(c[2])<.9?[0,0,1]:[1,0,0],u=[h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]],f=Math.hypot(...u);u=u.map(C=>C/f);let d=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],m=0,_=0,p=0,g=0,x=0;for(let C of e){let L=n.area[C],R=Uu(n,C),N=Jo(n,C),F=cn(N,u),O=cn(N,d),W=Math.hypot(F,O);if(W<1e-6)continue;F/=W,O/=W;let z=cn(R,u),$=cn(R,d),j=1-F*F,le=-F*O,xe=1-O*O;m+=L*j,_+=L*le,p+=L*xe,g+=L*(j*z+le*$),x+=L*(le*z+xe*$)}let b=m*p-_*_;if(Math.abs(b)<1e-12)return null;let y=(g*p-x*_)/b,M=(m*x-_*g)/b,T=1/0,v=-1/0,S=1/0,A=-1/0,w=0,E=[];for(let C of e){for(let O=0;O<3;O++){let W=n.tri[C*3+O],z=[n.P[W*3],n.P[W*3+1],n.P[W*3+2]],$=Math.hypot(cn(z,u)-y,cn(z,d)-M),j=cn(z,c);T=Math.min(T,$),v=Math.max(v,$),S=Math.min(S,j),A=Math.max(A,j)}let L=Uu(n,C),R=Jo(n,C),N=cn(L,u)-y,F=cn(L,d)-M;w+=n.area[C]*Math.sign(N*cn(R,u)+F*cn(R,d)),E.push(Math.atan2(F,N))}return{axis:c,u,v:d,q:[y,M],rmin:T,rmax:v,hmin:S,hmax:A,external:w>0,angles:E,cosA:l}}function vx(n,e,t,i){let s=[];for(let o of e){if(o.planar)continue;let a=TA(n,o.tris);a&&a.rmax-a.rmin<.45*a.rmax&&s.push({...a,faces:[o.index],tris:o.tris.slice()})}let r=[];for(let o of s){let a=o.u.map((h,u)=>h*o.q[0]+o.v[u]*o.q[1]),l=r.find(h=>Math.abs(cn(h.axis,o.axis))>.995&&Math.hypot(...[0,1,2].map(u=>a[u]-h.P[u]-h.axis[u]*cn([a[0]-h.P[0],a[1]-h.P[1],a[2]-h.P[2]],h.axis)))<.05*o.rmax+.05&&o.external===h.external);if(!l){r.push({...o,P:a});continue}l.faces.push(...o.faces),l.tris.push(...o.tris),l.angles.push(...o.angles),l.rmin=Math.min(l.rmin,o.rmin),l.rmax=Math.max(l.rmax,o.rmax);let c=cn(l.axis,o.axis)>0?1:-1;l.hmin=Math.min(l.hmin,c>0?o.hmin:-o.hmax),l.hmax=Math.max(l.hmax,c>0?o.hmax:-o.hmin)}for(let o of r){let a=o.rmax-o.rmin,l=o.hmax-o.hmin;if(a<.12||l<3*a||Lu(o.angles)>40)continue;let c=2*o.rmax,h=c>=3?Math.round(c):Math.round(c*2)/2,u=o.external?"Au\xDFengewinde":"Innengewinde",f=[0,1,2].map(m=>o.P[m]+o.axis[m]*(o.hmin+o.hmax)/2),d={faces:o.faces,center_mm:Dn(f),axis:Dn(o.axis,3),diameter_mm:Qt(c),depth_mm:Qt(a),length_mm:Qt(l,1),external:o.external,target_min_mm:t.threadMin};c<t.threadMin-.25?i({rule:"SMALL_THREAD",level:"warn",...d,text:`Modelliertes ${u} ca. M${pi(h,h%1?1:0)} \u2013 unter M${pi(t.threadMin,0)} druckt es nicht sauber. ${o.external?"Glatten Stift drucken und Gewinde schneiden oder Metallschraube nehmen.":"Kernloch f\xFCr selbstschneidende Schraube oder Gewindeeinsatz vorsehen."}`},o.tris):i({rule:"THREAD_OK",level:"ok",...d,text:`Modelliertes ${u} ca. M${pi(h,h%1?1:0)} \u2013 druckbar, am besten mit der Achse senkrecht zur Platte.`},o.tris)}}var Lr={loose:{name:"Locker \u2013 PLA (Bambu A1)",teardrop:5,lineWall:.45,minHole:2,minPin:1.8,fitMin:.2,fitMax:.3,cornerLen:3,overhang:50,bridgeMax:10,textStroke:.9,textDepth:.9,threadMin:5},strict:{name:"Streng \u2013 PETG (Prusa XL)",teardrop:3,lineWall:.45,minHole:2,minPin:1.8,fitMin:.25,fitMax:.4,cornerLen:3,overhang:45,bridgeMax:6,textStroke:.9,textDepth:.9,threadMin:5}},Sx=[["teardrop","Waagrechtes Loch: Tropfenform ab \xD8","mm",.5],["minHole","Kleinste Bohrung \xD8","mm",.1],["minPin","D\xFCnnster Stift \xD8","mm",.1],["lineWall","Wand d\xFCnner als eine Linie unter","mm",.05],["fitMin","Spiel an F\xFCgestellen mindestens","mm",.05],["fitMax","Spiel an F\xFCgestellen h\xF6chstens","mm",.05],["cornerLen","Scharfe Innenecke melden ab L\xE4nge","mm",1],["overhang","Hohlraum: \xDCberhang h\xF6chstens (zur Senkrechten)","\xB0",5],["bridgeMax","Hohlraum: Br\xFCcke h\xF6chstens","mm",1],["textStroke","Schrift: Strich mindestens","mm",.1],["textDepth","Schrift: Tiefe/H\xF6he reicht bis","mm",.1],["threadMin","Modelliertes Gewinde erst ab M","",1]];var ys=(n,e=1)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",",");function AA(n,e){let t=[];for(let s of e){if(s.planar||s.tris.length<4)continue;let r=mx(n,s.tris);r&&t.push({...r,faces:[s.index],tris:s.tris.slice()})}let i=[];for(let s of t){let r=Math.abs(s.radius),o=i.find(a=>Math.sign(a.radius)===Math.sign(s.radius)&&Math.abs(a.axis[0]*s.axis[0]+a.axis[1]*s.axis[1]+a.axis[2]*s.axis[2])>.999&&Math.abs(Math.abs(a.radius)-r)<.03*r+.01&&Math.hypot(a.q[0]-s.q[0],a.q[1]-s.q[1])<.03*r+.02&&s.axial[0]<a.axial[1]+.1&&a.axial[0]<s.axial[1]+.1);if(!o){i.push({...s,angles:s.angles.slice()});continue}o.angles.push(...s.angles),o.faces.push(...s.faces),o.tris.push(...s.tris),o.axial=[Math.min(o.axial[0],s.axial[0]),Math.max(o.axial[1],s.axial[1])]}return i}function Mx(n,e,t,i){let s=Pu(n),{faces:r,of:o,brep:a}=Iu(s,e),l=[],c=[],h=(d,m,_)=>{let p=c.length;m&&Nu(s,m,c),_&&c.push(..._),l.push({...d,_seg:[p,c.length]})};if(a)for(let d of AA(s,r)){if(Lu(d.angles)>50)continue;let m=2*Math.abs(d.radius),_=Math.abs(d.axis[2])<.17,p={faces:d.faces,center_mm:Dn(gx(d)),axis:Dn(d.axis,3),diameter_mm:Qt(m),length_mm:Qt(d.axial[1]-d.axial[0],1)};d.radius<0?m<i.minHole?h({rule:"SMALL_HOLE",level:"warn",...p,target_mm:i.minHole,text:`Bohrung \xD8 ${ys(m,2)} mm kleiner als \xD8 ${ys(i.minHole)} mm \u2013 w\xE4chst beim Druck zu. Vergr\xF6\xDFern oder sp\xE4ter aufbohren.`},d.tris):_&&m>=i.teardrop&&h({rule:"TEARDROP_HOLE",level:"warn",...p,target_mm:i.teardrop,text:`Waagrechtes rundes Loch \xD8 ${ys(m,1)} mm (ab \xD8 ${ys(i.teardrop)} mm) \u2013 Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, sonst St\xFCtzen im Loch.`},d.tris):m<i.minPin&&h({rule:"THIN_PIN",level:"warn",...p,target_mm:i.minPin,text:`Stift \xD8 ${ys(m,2)} mm d\xFCnner als \xD8 ${ys(i.minPin)} mm \u2013 bricht leicht. Verst\xE4rken.`},d.tris)}if(t&&t.points){let d=new Map;for(let m of t.points){if(m.d>=i.lineWall||m.d<.005)continue;let _=a&&o[m.t]>=0?o[m.t]:"c"+m.t,p=d.get(_)||{n:0,min:1/0,t:m.t};p.n++,m.d<p.min&&(p.min=m.d,p.t=m.t),d.set(_,p)}for(let[m,_]of d){if(_.n<2)continue;let p=typeof m=="number"?r[m]:null;h({rule:"WALL_BELOW_LINE",level:"bad",faces:p?[p.index]:[],center_mm:Dn([s.cen[_.t*3],s.cen[_.t*3+1],s.cen[_.t*3+2]]),measured_mm:Qt(_.min),target_mm:.9,samples:_.n,text:`Wand ca. ${ys(_.min,2)} mm \u2013 d\xFCnner als eine Linie (${ys(i.lineWall,2)} mm), der Slicer l\xE4sst sie weg. Auf \u2265 0,9 mm verst\xE4rken.`},p?p.tris:[_.t])}}if(a){let d=new Map;bl(s,o,(_,p,g,x)=>{let b=r[o[_]],y=r[o[p]];if(!b||!y||!b.planar||!y.planar)return;let M=s.nrm[_*3]*s.nrm[p*3]+s.nrm[_*3+1]*s.nrm[p*3+1]+s.nrm[_*3+2]*s.nrm[p*3+2];if(M>.5||!Du(s,_,p,g,x))return;let T=Math.min(b.index,y.index)+"-"+Math.max(b.index,y.index),v=d.get(T)||{len:0,faces:[b.index,y.index],lines:[],ang:Math.acos(Math.max(-1,Math.min(1,M)))},S=Math.hypot(s.P[g*3]-s.P[x*3],s.P[g*3+1]-s.P[x*3+1],s.P[g*3+2]-s.P[x*3+2]);v.len+=S,v.lines.push(s.P[g*3],s.P[g*3+1],s.P[g*3+2],s.P[x*3],s.P[x*3+1],s.P[x*3+2]),d.set(T,v)});let m=[...d.values()].filter(_=>_.len>=i.cornerLen).sort((_,p)=>p.len-_.len);for(let _ of m.slice(0,5)){let p=_.lines,g=p.length/3,x=[0,0,0];for(let b=0;b<p.length;b+=3)x[0]+=p[b]/g,x[1]+=p[b+1]/g,x[2]+=p[b+2]/g;h({rule:"SHARP_INNER_CORNER",level:"ok",faces:_.faces,center_mm:Dn(x),length_mm:Qt(_.len,1),inner_angle_deg:Math.round(180-_.ang*180/Math.PI),target_radius_mm:[.5,1],text:`Scharfe Innenecke (${ys(_.len,0)} mm lang, ${Math.round(180-_.ang*180/Math.PI)}\xB0) \u2013 falls tragend, Radius 0,5\u20131 mm.`},null,p)}m.length>5&&l.push({rule:"SHARP_INNER_CORNER",level:"ok",faces:[],more:m.length-5,text:`\u2026 und ${m.length-5} weitere scharfe Innenecken.`})}let u=d=>{try{d()}catch(m){console.error(m)}};i.overhang!==void 0&&u(()=>xx(n,s,r,o,a,i,h)),a&&i.textStroke!==void 0&&u(()=>yx(n,s,r,o,i,h)),a&&i.threadMin!==void 0&&u(()=>vx(s,r,i,h));let f=l.some(d=>d.level==="bad")?"bad":l.some(d=>d.level==="warn")?"warn":"ok";return{findings:l,level:f,brep:a,seg:new Float32Array(c)}}function bx(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var Vp={ridgeWidth:.03,ridgeAngle:45,stepMax:.3,stepMin:5e-4,minArea:1,bulgeMin:.03,bulgeTangentDeg:8,bulgeReach:2};var jo=(n,e=2)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",","),RA=(n,e,t)=>n.min[0]-t<=e.max[0]&&e.min[0]-t<=n.max[0]&&n.min[1]-t<=e.max[1]&&e.min[1]-t<=n.max[1]&&n.min[2]-t<=e.max[2]&&e.min[2]-t<=n.max[2];function wx(n,e,t={}){let i={...Vp,...t},s=Pu(n),{faces:r,of:o,brep:a}=Iu(s,e),l=[],c=[],h=(y,M,T)=>{let v=c.length;M&&Nu(s,M,c),T&&c.push(...T),l.push({...y,_seg:[v,c.length]})};if(!a)return{findings:[],level:"ok",brep:!1,seg:new Float32Array(0)};for(let y of r){let M=Math.hypot(y.max[0]-y.min[0],y.max[1]-y.min[1],y.max[2]-y.min[2]);if(M<.3||y.area<=0)continue;let T=y.area/M;T>=i.ridgeWidth||h({kind:"THIN_RIDGE",sub:"sliver_face",level:"warn",faces:[y.index],center_mm:Dn(y.center),length_mm:Qt(M,1),width_mm:Qt(T,3),text:`Schmaler Fl\xE4chenstreifen ${jo(T,3)} \xD7 ${jo(M,1)} mm \u2013 Grat oder Rest einer Schnittkante.`},y.tris)}let u=Math.cos(Math.PI-i.ridgeAngle*Math.PI/180),f=new Map;bl(s,o,(y,M,T,v)=>{let S=s.nrm[y*3]*s.nrm[M*3]+s.nrm[y*3+1]*s.nrm[M*3+1]+s.nrm[y*3+2]*s.nrm[M*3+2];if(S>u||Du(s,y,M,T,v))return;let A=o[y],w=o[M],E=Math.min(A,w)+"-"+Math.max(A,w),C=f.get(E)||{len:0,faces:[A,w],lines:[],c:S};C.len+=Math.hypot(s.P[T*3]-s.P[v*3],s.P[T*3+1]-s.P[v*3+1],s.P[T*3+2]-s.P[v*3+2]),C.c=Math.min(C.c,S),C.lines.push(s.P[T*3],s.P[T*3+1],s.P[T*3+2],s.P[v*3],s.P[v*3+1],s.P[v*3+2]),f.set(E,C)});for(let y of[...f.values()].filter(M=>M.len>=.3).sort((M,T)=>T.len-M.len).slice(0,15)){let M=y.lines,T=M.length/3,v=[0,0,0];for(let A=0;A<M.length;A+=3)v[0]+=M[A]/T,v[1]+=M[A+1]/T,v[2]+=M[A+2]/T;let S=Math.round(180-Math.acos(Math.max(-1,y.c))*180/Math.PI);h({kind:"THIN_RIDGE",sub:"knife_edge",level:"warn",faces:y.faces,center_mm:Dn(v),length_mm:Qt(y.len,1),inner_angle_deg:S,text:`Spitzer Grat (${S}\xB0 Innenwinkel, ${jo(y.len,1)} mm lang) \u2013 druckt ausgefranst, bricht leicht.`},null,M)}let d=r.filter(y=>y.planar&&y.area>=i.minArea),m=new Map;for(let y of d){let M=y.normal.map(T=>Math.round(T*50)).join(",");m.has(M)||m.set(M,[]),m.get(M).push(y)}let _=[];for(let y of m.values())for(let M=0;M<y.length;M++)for(let T=M+1;T<y.length;T++){let v=y[M],S=y[T];if(v.normal[0]*S.normal[0]+v.normal[1]*S.normal[1]+v.normal[2]*S.normal[2]<.99995)continue;let w=Math.abs((S.center[0]-v.center[0])*v.normal[0]+(S.center[1]-v.center[1])*v.normal[1]+(S.center[2]-v.center[2])*v.normal[2]);w<i.stepMin||w>i.stepMax||RA(v,S,w+.05)&&_.push({A:v,B:S,off:w})}_.sort((y,M)=>y.off-M.off);for(let y of _.slice(0,15)){let M=y.A.area<y.B.area?y.A:y.B,T=y.off<.01;h({kind:"MINI_STEP",sub:T?"offset_seam":"mini_step",level:"warn",faces:[y.A.index,y.B.index],center_mm:Dn(M.center),normal:Dn(y.A.normal,3),offset_mm:Qt(y.off,4),text:T?`Versetzte Naht in einer Wand (${jo(y.off*1e3,0)} \xB5m Versatz) \u2013 Fl\xE4chen sollten b\xFCndig sein.`:`Mini-Stufe in einer Wand (${jo(y.off,3)} mm) \u2013 druckt als sichtbare Kante, meist ungewollt.`},M.tris)}_.length>15&&l.push({kind:"MINI_STEP",level:"warn",faces:[],more:_.length-15,text:`\u2026 und ${_.length-15} weitere Mini-Stufen.`});let p=new Map;bl(s,o,(y,M,T,v)=>{let S=y,A=M;r[o[y]].planar&&(S=M,A=y);let w=r[o[S]],E=r[o[A]];if(w.planar||!E.planar||E.area<i.minArea||s.nrm[S*3]*E.normal[0]+s.nrm[S*3+1]*E.normal[1]+s.nrm[S*3+2]*E.normal[2]<Math.cos(i.bulgeTangentDeg*Math.PI/180))return;let L=w.index+"-"+E.index,R=p.get(L)||{C:w,Pf:E,verts:new Set};R.verts.add(T),R.verts.add(v),p.set(L,R)});let g=[],x=i.bulgeReach*i.bulgeReach;for(let y of p.values()){let M=y.Pf.normal,T=M[0]*y.Pf.center[0]+M[1]*y.Pf.center[1]+M[2]*y.Pf.center[2],v=M[0]*y.C.center[0]+M[1]*y.C.center[1]+M[2]*y.C.center[2]-T<0,S=[...y.verts],A=new Set,w=0,E=null;for(let C of y.C.tris)for(let L=0;L<3;L++){let R=s.tri[C*3+L];if(A.has(R))continue;A.add(R);let N=s.P[R*3],F=s.P[R*3+1],O=s.P[R*3+2],W=!1;for(let $ of S){let j=N-s.P[$*3],le=F-s.P[$*3+1],xe=O-s.P[$*3+2];if(j*j+le*le+xe*xe<x){W=!0;break}}if(!W)continue;let z=(M[0]*N+M[1]*F+M[2]*O-T)*(v?1:-1);z>w&&(w=z,E=[N,F,O])}w>=i.bulgeMin&&g.push({j:y,worst:w,at:E,convex:v})}g.sort((y,M)=>M.worst-y.worst);for(let y of g.slice(0,10))h({kind:"BULGE",sub:y.convex?"bulge":"dent",level:"warn",faces:[y.j.C.index,y.j.Pf.index],center_mm:Dn(y.at),height_mm:Qt(y.worst,3),text:`${y.convex?"Beule":"Delle"} an einer Rundung (${jo(y.worst,2)} mm \xFCber die anschlie\xDFende Fl\xE4che) \u2013 oft dort, wo eine Rundung auf eine Aussparung trifft. Rundung neu erzeugen oder gl\xE4tten.`},y.j.C.tris);g.length>10&&l.push({kind:"BULGE",level:"warn",faces:[],more:g.length-10,text:`\u2026 und ${g.length-10} weitere Beulen/Dellen.`});let b=l.length?"warn":"ok";return{findings:l,level:b,brep:!0,seg:new Float32Array(c)}}function Ex(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var ku=[["weld","Punkte verschwei\xDFen","F\xFCgt doppelte Punkte an Fl\xE4chenn\xE4hten zusammen."],["degenerate","Entartete Dreiecke entfernen","Dreiecke ohne Fl\xE4che (Nadeln, Doppelpunkte)."],["duplicates","Doppelte und innere Fl\xE4chen entfernen","Gleiche Dreiecke doppelt, oder als Innenwand gegeneinander."],["orient","Normalen einheitlich nach au\xDFen","Dreht falsch herum liegende Dreiecke um."],["holes","L\xF6cher schlie\xDFen","F\xFCllt offene R\xE4nder glatt, passend zur W\xF6lbung der Umgebung. Die R\xE4nder selbst bleiben scharf."],["slivers","Splitter entfernen","L\xF6scht winzige lose Teilk\xF6rper (Bruchst\xFCcke)."]];function Ur(n,e){let t=n.attributes.position,i=n.index?n.index.array:null,s=i?i.length/3:t.count/3,r=1/e,o=new Map,a=[],l=new Int32Array(t.count);for(let h=0;h<t.count;h++){let u=t.getX(h),f=t.getY(h),d=t.getZ(h),m=Math.round(u*r),_=Math.round(f*r),p=Math.round(d*r),g=-1;for(let x=-1;x<=1&&g<0;x++)for(let b=-1;b<=1&&g<0;b++)for(let y=-1;y<=1&&g<0;y++){let M=o.get(m+x+","+(_+b)+","+(p+y));if(M!==void 0){let T=M*3;Math.abs(a[T]-u)<=e&&Math.abs(a[T+1]-f)<=e&&Math.abs(a[T+2]-d)<=e&&(g=M)}}g<0&&(g=a.length/3,a.push(u,f,d),o.set(m+","+_+","+p,g)),l[h]=g}let c=new Int32Array(s*3);for(let h=0;h<s*3;h++)c[h]=l[i?i[h]:h];return{verts:new Float64Array(a),tris:c,before:t.count}}function CA(n){let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length:e.count,s=new Float64Array(e.count*3);for(let o=0;o<e.count;o++)s[o*3]=e.getX(o),s[o*3+1]=e.getY(o),s[o*3+2]=e.getZ(o);let r=new Int32Array(i);for(let o=0;o<i;o++)r[o]=t?t[o]:o;return{verts:s,tris:r}}function Bu(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3,o=t[s]-t[i],a=t[s+1]-t[i+1],l=t[s+2]-t[i+2],c=t[r]-t[i],h=t[r+1]-t[i+1],u=t[r+2]-t[i+2],f=a*u-l*h,d=l*c-o*u,m=o*h-a*c;return Math.sqrt(f*f+d*d+m*m)/2}function wl(n,e){let t=[],i=[],s=0;for(let r=0;r<n.tris.length/3;r++)e(r)?(t.push(n.tris[r*3],n.tris[r*3+1],n.tris[r*3+2]),n.fid&&i.push(n.fid[r])):s++;return n.tris=Int32Array.from(t),n.fid&&(n.fid=Int32Array.from(i)),s}var El=(n,e)=>n<e?n*67108864+e:e*67108864+n;function Ax(n){let e=n.tris.length/3,t=new Map,i=new Map;for(let a=0;a<e;a++)for(let l=0;l<3;l++){let c=n.tris[a*3+l],h=n.tris[a*3+(l+1)%3];if(c===h)continue;let u=El(c,h);t.set(u,(t.get(u)||0)+1);let f=c*67108864+h;i.set(f,(i.get(f)||0)+1)}let s=0,r=0,o=0;for(let[a,l]of t)if(l===1)s++;else if(l>2)r++;else{let c=Math.floor(a/67108864),h=a%67108864;((i.get(c*67108864+h)||0)===2||(i.get(h*67108864+c)||0)===2)&&o++}return{open:s,nonManifold:r,flipped:o,und:t}}function PA(n){let e=n.verts.length/3,t=n.tris.length/3,i=new Int32Array(e);for(let a=0;a<e;a++)i[a]=a;let s=a=>{for(;i[a]!==a;)i[a]=i[i[a]],a=i[a];return a};for(let a=0;a<t;a++){let l=s(n.tris[a*3]),c=s(n.tris[a*3+1]),h=s(n.tris[a*3+2]);i[c]=l,i[s(h)]=s(l)}let r=new Int32Array(t),o=new Map;for(let a=0;a<t;a++){let l=s(n.tris[a*3]);o.has(l)||o.set(l,o.size),r[a]=o.get(l)}return{comp:r,count:o.size}}function Rx(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3;return t[i]*(t[s+1]*t[r+2]-t[s+2]*t[r+1])-t[i+1]*(t[s]*t[r+2]-t[s+2]*t[r])+t[i+2]*(t[s]*t[r+1]-t[s+1]*t[r])}function Gp(n){let{comp:e,count:t}=PA(n),i=Array.from({length:t},()=>({tris:0,vol6:0,min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),s=n.verts;for(let r=0;r<n.tris.length/3;r++){let o=i[e[r]];o.tris++,o.vol6+=Rx(n,r);for(let a=0;a<3;a++){let l=n.tris[r*3+a]*3;for(let c=0;c<3;c++)s[l+c]<o.min[c]&&(o.min[c]=s[l+c]),s[l+c]>o.max[c]&&(o.max[c]=s[l+c])}}for(let r of i)r.diag=Math.hypot(r.max[0]-r.min[0],r.max[1]-r.min[1],r.max[2]-r.min[2]);return{comp:e,st:i}}function Wp(n){let e=n.tris.length/3,t=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3],h=El(l,c);t.set(h,(t.get(h)||0)+1)}let i=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3];l===c||t.get(El(l,c))!==1||(i.has(c)||i.set(c,[]),i.get(c).push(l))}let s=[],r=0;for(let o of[...i.keys()])for(;i.has(o)&&i.get(o).length;){let a=[o],l=o,c=!1;for(let h=0;h<1e5;h++){let u=i.get(l);if(!u||!u.length)break;let f=u.pop();if(u.length||i.delete(l),f===o){c=!0;break}a.push(f),l=f}c&&a.length>=3?s.push(a):r++}return{loops:s,complex:r}}function vs(n,e={}){let t=e.tol||.001,i=CA(n),s=Ur(n,t),r=s.tris.length/3,o=0,a=1e-6;for(let x=0;x<r;x++){let b=s.tris[x*3],y=s.tris[x*3+1],M=s.tris[x*3+2];(b===y||y===M||b===M||Bu(s,x)<a)&&o++}wl(s,x=>{let b=s.tris[x*3],y=s.tris[x*3+1],M=s.tris[x*3+2];return b!==y&&y!==M&&b!==M&&Bu(s,x)>=a});let l=new Set,c=0;for(let x=0;x<s.tris.length/3;x++){let b=[s.tris[x*3],s.tris[x*3+1],s.tris[x*3+2]].sort((y,M)=>y-M).join(",");l.has(b)?c++:l.add(b)}let h=Ax(s),{st:u}=Gp(s),f=Math.max(...u.map(x=>Math.abs(x.vol6)),0),d=u.filter(x=>x.tris<4||x.diag<.2||Math.abs(x.vol6)<f*1e-4).length,m=u.filter(x=>x.vol6<0&&x.tris>=4).length,_=0;for(let x of u)_+=x.vol6;let p=Wp(s),g={tris:r,vertsRaw:i.verts.length/3,verts:s.verts.length/3,seamPoints:i.verts.length/3-s.verts.length/3,openEdges:h.open,nonManifold:h.nonManifold,flippedEdges:h.flipped,degenerate:o,duplicates:c,shells:u.length,slivers:d,invertedShells:m,holes:p.loops.length,complexHoles:p.complex,volume:Math.abs(_)/6,selfIntersections:null};if(e.collectEdges){let x=[];for(let[b,y]of h.und){if(y===2)continue;let M=Math.floor(b/67108864),T=b%67108864;if(x.push(s.verts[M*3],s.verts[M*3+1],s.verts[M*3+2],s.verts[T*3],s.verts[T*3+1],s.verts[T*3+2]),x.length>6e5)break}g.markSegments=new Float32Array(x)}return e.selfIntersect&&(g.selfIntersections=r<=(e.maxSelfTris||4e5)?LA(s):-1),g.issues=IA(g),g.level=g.issues.some(x=>x.level==="bad")?"bad":g.issues.some(x=>x.level==="warn")?"warn":"ok",g}function IA(n){let e=[];return n.openEdges&&e.push({level:n.openEdges>.002*n.tris*1.5?"bad":"warn",code:"OPEN_EDGES",text:`${n.openEdges} offene Kanten in ${n.holes} Loch/L\xF6chern \u2013 nicht wasserdicht`}),n.nonManifold&&e.push({level:"warn",code:"NON_MANIFOLD",text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante)`}),n.flippedEdges&&e.push({level:"warn",code:"FLIPPED",text:`${n.flippedEdges} Kanten mit falsch herum liegenden Nachbardreiecken`}),n.invertedShells&&e.push({level:"warn",code:"INVERTED",text:`${n.invertedShells} K\xF6rper mit nach innen zeigenden Normalen`}),n.degenerate&&e.push({level:"info",code:"DEGENERATE",text:`${n.degenerate} entartete Dreiecke ohne Fl\xE4che (st\xF6ren den Druck nicht, werden beim Reparieren entfernt)`}),n.duplicates&&e.push({level:"warn",code:"DUPLICATES",text:`${n.duplicates} doppelte Dreiecke`}),n.slivers&&e.push({level:"warn",code:"SLIVERS",text:`${n.slivers} winzige lose Splitter`}),n.selfIntersections>0&&e.push({level:"warn",code:"SELF_INTERSECT",text:`${n.selfIntersections} sich schneidende Dreieckspaare (Selbst\xFCberschneidung oder \xFCberlappende K\xF6rper)`}),n.selfIntersections===-1&&e.push({level:"info",code:"SELF_SKIPPED",text:"Selbst\xFCberschneidung nicht gepr\xFCft (Netz zu gro\xDF)"}),n.shells>1&&e.push({level:"info",code:"SHELLS",text:`${n.shells} getrennte K\xF6rper im Objekt`}),n.seamPoints>0&&e.push({level:"info",code:"SEAMS",text:`${n.seamPoints} doppelte Punkte an Fl\xE4chenn\xE4hten (normal bei STEP, werden verschwei\xDFt)`}),e.some(t=>t.level!=="info")||e.unshift({level:"ok",code:"OK",text:"Wasserdicht, mannigfaltig und richtig ausgerichtet"}),e}function LA(n){let e=$p(n),t=new Ii(e,{maxLeafSize:8}),i=e.index.array,s=0,r=(a,l)=>{for(let c=0;c<3;c++)for(let h=0;h<3;h++)if(i[a*3+c]===i[l*3+h])return!0;return!1},o=new vn;return t.bvhcast(t,new Le,{intersectsTriangles(a,l,c,h){return c>=h||r(c,h)?!1:(a.intersectsTriangle(l,o)&&o.distance()>1e-4&&s++,s>1e5)}}),e.dispose(),s}function Tl(n,e,t={}){let i=t.tol||.01,s=[],r=(l,c)=>s.push({cmd:l,res:c}),o;if(e.weld?(o=Ur(n,i),r(`weld(toleranz = ${i} mm)`,`${o.before} \u2192 ${o.verts.length/3} Punkte`)):o=Ur(n,1e-6),o.fid=Cx(t.brepFaces,o.tris.length/3),e.degenerate){let l=wl(o,c=>{let h=o.tris[c*3],u=o.tris[c*3+1],f=o.tris[c*3+2];return h!==u&&u!==f&&h!==f&&Bu(o,c)>=1e-6});r("remove_degenerate(min_fl\xE4che = 1e-6 mm\xB2)",`${l} Dreiecke entfernt`)}if(e.duplicates){let l=new Map;for(let f=0;f<o.tris.length/3;f++){let d=[o.tris[f*3],o.tris[f*3+1],o.tris[f*3+2]].sort((m,_)=>m-_).join(",");l.has(d)||l.set(d,[]),l.get(d).push(f)}let c=new Set,h=0,u=0;for(let f of l.values()){if(f.length<2)continue;let d=x=>{let b=o.tris[x*3],y=o.tris[x*3+1],M=o.tris[x*3+2],T=Math.min(b,y,M);return T===b?y<M:T===y?M<b:b<y},m=f.filter(d),_=f.filter(x=>!d(x)),p=Math.min(m.length,_.length);for(let x=0;x<p;x++)c.add(m[x]),c.add(_[x]),u+=2;let g=m.length>p?m.slice(p):_.slice(p);for(let x=1;x<g.length;x++)c.add(g[x]),h++}wl(o,f=>!c.has(f)),r("remove_duplicates()",`${h} doppelte, ${u} Innenwand-Dreiecke entfernt`)}if(e.slivers){let{comp:l,st:c}=Gp(o),h=Math.max(...c.map(d=>Math.abs(d.vol6)),0),u=c.map(d=>d.tris<4||d.diag<.2||Math.abs(d.vol6)<h*1e-4),f=wl(o,d=>!u[l[d]]);r("remove_slivers(min_gr\xF6\xDFe = 0.2 mm)",`${u.filter(Boolean).length} Splitter (${f} Dreiecke) entfernt`)}if(e.holes){let{loops:l,complex:c}=Wp(o),h=t.maxHole||2e3,u=0,f=0,d=0,m=Array.from(o.verts),_=Array.from(o.tris),p=new Set;for(let y of l)for(let M of y)p.add(M);let g=new Map,x=new Map;for(let y=0;y<o.tris.length/3;y++)for(let M=0;M<3;M++){let T=o.tris[y*3+M];if(!p.has(T))continue;g.has(T)||(g.set(T,new Set),x.set(T,[])),g.get(T).add(o.tris[y*3+(M+1)%3]),g.get(T).add(o.tris[y*3+(M+2)%3]);let v=o.tris[y*3]*3,S=o.tris[y*3+1]*3,A=o.tris[y*3+2]*3,w=o.verts,E=w[S]-w[v],C=w[S+1]-w[v+1],L=w[S+2]-w[v+2],R=w[A]-w[v],N=w[A+1]-w[v+1],F=w[A+2]-w[v+2],O=C*F-L*N,W=L*R-E*F,z=E*N-C*R,$=Math.hypot(O,W,z);$>0&&x.get(T).push([O/$,W/$,z/$])}let b=o.fid?Array.from(o.fid):null;for(let y of l){if(y.length>h){d++;continue}let M=DA(y,m,{rimNb:g,rimN:x});for(let T of M)_.push(T);if(b)for(let T=0;T<M.length/3;T++)b.push(-1);f+=M.length/3,u++}o.verts=Float64Array.from(m),o.tris=Int32Array.from(_),b&&(o.fid=Int32Array.from(b)),r(`fill_holes(max_kanten = ${h})`,`${u} L\xF6cher mit ${f} Dreiecken geschlossen${d?`, ${d} zu gro\xDF`:""}${c?`, ${c} verzweigte R\xE4nder \xFCbersprungen`:""}`)}if(e.orient){let l=NA(o);r("orient_normals(nach_au\xDFen)",`${l.flipped} Dreiecke umgedreht, ${l.shellsFlipped} K\xF6rper gewendet`)}return{geometry:UA(o),log:s}}function DA(n,e,t={}){let i=n.length;if(i===3)return[n[0],n[1],n[2]];let s=n.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),r=0,o=0,a=0,l=0,c=0,h=0;for(let S=0;S<i;S++){let A=s[S],w=s[(S+1)%i];r+=(A[1]-w[1])*(A[2]+w[2]),o+=(A[2]-w[2])*(A[0]+w[0]),a+=(A[0]-w[0])*(A[1]+w[1]),l+=A[0],c+=A[1],h+=A[2]}l/=i,c/=i,h/=i;let u=Math.hypot(r,o,a),f=()=>{let S=0,A=0;for(let F=0;F<i;F++){let O=s[F],W=s[(F+1)%i];S+=Math.hypot(O[0]-W[0],O[1]-W[1],O[2]-W[2]),A+=Math.hypot(O[0]-l,O[1]-c,O[2]-h)}S/=i,A/=i;let w=Math.max(1,Math.min(12,Math.round(A/Math.max(S,1e-9)))),E=e.length/3,C=[n];for(let F=1;F<w;F++){let O=F/w,W=[];for(let z=0;z<i;z++)W.push(e.length/3),e.push(s[z][0]+(l-s[z][0])*O,s[z][1]+(c-s[z][1])*O,s[z][2]+(h-s[z][2])*O);C.push(W)}let L=e.length/3;e.push(l,c,h);let R=[];for(let F=0;F<w-1;F++){let O=C[F],W=C[F+1];for(let z=0;z<i;z++){let $=(z+1)%i;R.push(O[z],O[$],W[$],O[z],W[$],W[z])}}let N=C[w-1];for(let F=0;F<i;F++)R.push(N[F],N[(F+1)%i],L);if(L>E||w>1){let F=new Map,O=(z,$)=>{z>=E&&(F.has(z)||F.set(z,new Set),F.get(z).add($))};for(let z=0;z<R.length;z+=3){let $=R[z],j=R[z+1],le=R[z+2];O($,j),O($,le),O(j,$),O(j,le),O(le,$),O(le,j)}let W=[...F.keys()];for(let z=0;z<60;z++)for(let $ of W){let j=0,le=0,xe=0,K=F.get($);for(let ee of K)j+=e[ee*3],le+=e[ee*3+1],xe+=e[ee*3+2];e[$*3]=j/K.size,e[$*3+1]=le/K.size,e[$*3+2]=xe/K.size}if(t.rimNb){let z=new Map(F);for(let xe of n){let K=new Set(t.rimNb.get(xe)||[]);for(let ee=0;ee<R.length;ee+=3)for(let oe=0;oe<3;oe++)R[ee+oe]===xe&&(K.add(R[ee+(oe+1)%3]),K.add(R[ee+(oe+2)%3]));z.set(xe,K)}let $=new Map,j=xe=>{let K=z.get(xe),ee=0,oe=0,we=0;for(let he of K)ee+=e[he*3],oe+=e[he*3+1],we+=e[he*3+2];return[ee/K.size-e[xe*3],oe/K.size-e[xe*3+1],we/K.size-e[xe*3+2]]},le=Math.min(4e3,Math.round(3e6/Math.max(W.length,1)));for(let xe=0;xe<le;xe++){let K=0;for(let ee of z.keys())$.set(ee,j(ee));for(let ee of W){let oe=z.get(ee),we=$.get(ee),he=0,Fe=0,Mt=0,Ie=0,$e=0;for(let _n of oe){let Et=$.get(_n);Et&&(he+=Et[0],Fe+=Et[1],Mt+=Et[2],Ie+=1/z.get(_n).size,$e++)}if(!$e)continue;let ct=1+Ie/oe.size,Je=.8*(he/$e-we[0])/ct,Yt=.8*(Fe/$e-we[1])/ct,$t=.8*(Mt/$e-we[2])/ct;e[ee*3]-=Je,e[ee*3+1]-=Yt,e[ee*3+2]-=$t,K=Math.max(K,Math.abs(Je),Math.abs(Yt),Math.abs($t))}if(K<S*1e-5)break}}}return R};if(u<1e-12||i>400)return f();let d=new D(r/u,o/u,a/u),m=new D,_=new D;m.set(Math.abs(d.x)<.9?1:0,Math.abs(d.x)<.9?0:1,0).cross(d).normalize(),_.crossVectors(d,m);let p=s.map(S=>[S[0]*m.x+S[1]*m.y+S[2]*m.z,S[0]*_.x+S[1]*_.y+S[2]*_.z]),g=0;for(let S of s)g=Math.max(g,Math.abs((S[0]-l)*d.x+(S[1]-c)*d.y+(S[2]-h)*d.z));let x=0;for(let S of s)x=Math.max(x,Math.hypot(S[0]-l,S[1]-c,S[2]-h));if(g>x*.05)return f();if(t.rimN){let S=1;for(let A of n)for(let w of t.rimN.get(A)||[])S=Math.min(S,Math.abs(w[0]*d.x+w[1]*d.y+w[2]*d.z));if(S<Math.cos(10*Math.PI/180)&&S>Math.cos(80*Math.PI/180))return f()}let b=[...Array(i).keys()],y=[],M=(S,A,w)=>(p[A][0]-p[S][0])*(p[w][1]-p[S][1])-(p[A][1]-p[S][1])*(p[w][0]-p[S][0]),T=(S,A,w,E)=>{let C=M(A,w,S),L=M(w,E,S),R=M(E,A,S);return C>0&&L>0&&R>0},v=0;for(;b.length>3&&v++<i*i;){let S=!1;for(let A=0;A<b.length;A++){let w=b[(A+b.length-1)%b.length],E=b[A],C=b[(A+1)%b.length];if(M(w,E,C)<=1e-12)continue;let L=!0;for(let R of b)if(R!==w&&R!==E&&R!==C&&T(R,w,E,C)){L=!1;break}if(L){y.push(n[w],n[E],n[C]),b.splice(A,1),S=!0;break}}if(!S)return f()}return b.length===3&&y.push(n[b[0]],n[b[1]],n[b[2]]),y}function NA(n){let e=n.tris.length/3,t=n.tris,i=new Map;for(let m=0;m<e;m++)for(let _=0;_<3;_++){let p=El(t[m*3+_],t[m*3+(_+1)%3]);i.has(p)||i.set(p,[]),i.get(p).push(m)}let s=(m,_,p)=>{for(let g=0;g<3;g++)if(t[m*3+g]===_&&t[m*3+(g+1)%3]===p)return!0;return!1},r=m=>{let _=t[m*3+1];t[m*3+1]=t[m*3+2],t[m*3+2]=_},o=new Uint8Array(e),a=new Int32Array(e).fill(-1),l=0,c=0;for(let m=0;m<e;m++){if(o[m])continue;let _=[m];for(o[m]=1,a[m]=c;_.length;){let p=_.pop();for(let g=0;g<3;g++){let x=t[p*3+g],b=t[p*3+(g+1)%3],y=i.get(El(x,b));if(!y||y.length!==2)continue;let M=y[0]===p?y[1]:y[0];o[M]||(s(M,x,b)&&(r(M),l++),o[M]=1,a[M]=c,_.push(M))}}c++}let h=new Float64Array(c);for(let m=0;m<e;m++)h[a[m]]+=Rx(n,m);let u=new Uint8Array(c);for(let[m,_]of i)_.length!==2&&(u[a[_[0]]]=1);for(let m=0;m<c;m++)u[m]&&(h[m]=0);let f=0,d=new Uint8Array(c);for(let m=0;m<c;m++)h[m]<0&&(d[m]=1,f++);for(let m=0;m<e;m++)d[a[m]]&&r(m);return{flipped:l,shellsFlipped:f}}function $p(n){let e=new Ct;return e.setAttribute("position",new ot(Float32Array.from(n.verts),3)),e.setIndex(new ot(Uint32Array.from(n.tris),1)),e}function UA(n){return Px(n.verts,n.tris,Xp,n.fid,1)}function Cx(n,e){if(!n||!n.length)return null;let t=new Int32Array(e).fill(-1);return n.forEach((i,s)=>{for(let r=i.first;r<=i.last&&r<e;r++)t[r]=s}),t}var Xp=40;function Px(n,e,t=Xp,i=null,s=1){let r=e.length/3,o=n.length/3,a=new Float64Array(r*3),l=new Float64Array(r);for(let y=0;y<r;y++){let M=e[y*3]*3,T=e[y*3+1]*3,v=e[y*3+2]*3,S=n[T]-n[M],A=n[T+1]-n[M+1],w=n[T+2]-n[M+2],E=n[v]-n[M],C=n[v+1]-n[M+1],L=n[v+2]-n[M+2],R=A*L-w*C,N=w*E-S*L,F=S*C-A*E,O=Math.hypot(R,N,F);l[y]=O,O>0&&(a[y*3]=R/O,a[y*3+1]=N/O,a[y*3+2]=F/O)}let c=null;if(i){let y=new Map,M=new Map,T=new Set;for(let v=0;v<r;v++){let S=i[v];if(S<0||!l[v])continue;M.set(S,(M.get(S)||0)+1);let A=y.get(S);A?a[v*3]*a[A*3]+a[v*3+1]*a[A*3+1]+a[v*3+2]*a[A*3+2]<.99985&&T.add(S):y.set(S,v)}c=new Uint8Array(r);for(let v=0;v<r;v++){let S=i[v];S>=0&&!T.has(S)&&M.get(S)>=s&&(c[v]=1)}}let h=new Int32Array(o+1);for(let y=0;y<e.length;y++)h[e[y]+1]++;for(let y=0;y<o;y++)h[y+1]+=h[y];let u=h.slice(0,o),f=new Int32Array(e.length);for(let y=0;y<e.length;y++)f[u[e[y]]++]=y;let d=Math.cos(t*Math.PI/180),m=[],_=[],p=new Uint32Array(e.length),g=[],x=y=>{for(;g[y]!==y;)g[y]=g[g[y]],y=g[y];return y};for(let y=0;y<o;y++){let M=h[y],T=h[y+1],v=T-M;if(!v)continue;g.length=v;for(let w=0;w<v;w++)g[w]=w;let S=new Map;for(let w=0;w<v;w++){let E=f[M+w],C=E/3|0;for(let L=0;L<3;L++){let R=e[C*3+L];if(R===y)continue;let N=S.get(R);if(N===void 0){S.set(R,w);continue}let F=f[M+N]/3|0,O=a[C*3]*a[F*3]+a[C*3+1]*a[F*3+1]+a[C*3+2]*a[F*3+2],W=c&&i[C]===i[F];if(!(c&&!W&&(c[C]||c[F]))&&(O>=d||!l[C]||!l[F])){let $=x(w),j=x(N);$!==j&&(g[$]=j)}}}let A=new Map;for(let w=0;w<v;w++){let E=x(w),C=A.get(E);C===void 0&&(C=m.length/3,A.set(E,C),m.push(n[y*3],n[y*3+1],n[y*3+2]),_.push(0,0,0));let L=f[M+w],R=L/3|0,N=l[R];_[C*3]+=a[R*3]*N,_[C*3+1]+=a[R*3+1]*N,_[C*3+2]+=a[R*3+2]*N,p[L]=C}}for(let y=0;y<_.length;y+=3){let M=Math.hypot(_[y],_[y+1],_[y+2])||1;_[y]/=M,_[y+1]/=M,_[y+2]/=M}let b=new Ct;return b.setAttribute("position",new ot(Float32Array.from(m),3)),b.setAttribute("normal",new ot(Float32Array.from(_),3)),b.setIndex(new ot(m.length/3>65535?p:Uint16Array.from(p),1)),b.computeBoundingBox(),b}function qp(n,e=null,t=Xp){let i=Ur(n,1e-4);return Px(i.verts,i.tris,t,Cx(e,i.tris.length/3),3)}function Ix(n){let e=0;for(let u of n)e+=(u.geometry.index?u.geometry.index.count:u.geometry.attributes.position.count)/3;let t=new ArrayBuffer(84+e*50),i=new DataView(t),s="Jannis CAD Compiler export";for(let u=0;u<s.length;u++)i.setUint8(u,s.charCodeAt(u));i.setUint32(80,e,!0);let r=84,o=new D,a=new D,l=new D,c=new D,h=new D;for(let u of n){let f=u.geometry.attributes.position,d=u.geometry.index,m=d?d.count:f.count;for(let _=0;_<m;_+=3){let p=d?d.getX(_):_,g=d?d.getX(_+1):_+1,x=d?d.getX(_+2):_+2;o.fromBufferAttribute(f,p),a.fromBufferAttribute(f,g),l.fromBufferAttribute(f,x),c.subVectors(a,o).cross(h.subVectors(l,o)).normalize();for(let b of[c,o,a,l])i.setFloat32(r,b.x,!0),i.setFloat32(r+4,b.y,!0),i.setFloat32(r+8,b.z,!0),r+=12;i.setUint16(r,0,!0),r+=2}}return new Blob([t],{type:"model/stl"})}var Tx=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[e]);function Lx(n){let e=[],t=[];n.forEach((a,l)=>{let c=l+1,h=$p(Ur(a.geometry,1e-5)),u=h.attributes.position,f=h.index,d=[];for(let g=0;g<u.count;g++)d.push(`<vertex x="${+u.getX(g).toFixed(5)}" y="${+u.getY(g).toFixed(5)}" z="${+u.getZ(g).toFixed(5)}"/>`);let m=[],_=f?f.count:u.count;for(let g=0;g<_;g+=3)m.push(`<triangle v1="${f?f.getX(g):g}" v2="${f?f.getX(g+1):g+1}" v3="${f?f.getX(g+2):g+2}"/>`);let p=a.color?` pid="1" pindex="${l}"`:"";e.push(`<object id="${c+1}" name="${Tx(a.name)}" type="model"${p}><mesh><vertices>${d.join("")}</vertices><triangles>${m.join("")}</triangles></mesh></object>`),t.push(`<item objectid="${c+1}"/>`)});let s=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Jannis CAD</metadata><resources><basematerials id="1">${n.map(a=>`<base name="${Tx(a.name)}" displaycolor="#${(a.color||"AAAAAA").toUpperCase()}"/>`).join("")}</basematerials>${e.join("")}</resources><build>${t.join("")}</build></model>`;return BA([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",s]],"model/3mf")}var FA=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function OA(n){let e=4294967295;for(let t=0;t<n.length;t++)e=FA[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function BA(n,e){let t=new TextEncoder,i=[],s=[],r=0;for(let[l,c]of n){let h=typeof c=="string"?t.encode(c):c,u=t.encode(l),f=OA(h),d=new DataView(new ArrayBuffer(30));d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(8,0,!0),d.setUint32(14,f,!0),d.setUint32(18,h.length,!0),d.setUint32(22,h.length,!0),d.setUint16(26,u.length,!0),i.push(d.buffer,u,h);let m=new DataView(new ArrayBuffer(46));m.setUint32(0,33639248,!0),m.setUint16(4,20,!0),m.setUint16(6,20,!0),m.setUint32(16,f,!0),m.setUint32(20,h.length,!0),m.setUint32(24,h.length,!0),m.setUint16(28,u.length,!0),m.setUint32(42,r,!0),s.push(m.buffer,u),r+=30+u.length+h.length}let o=s.reduce((l,c)=>l+(c.byteLength||c.length),0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,o,!0),a.setUint32(16,r,!0),new Blob([...i,...s,a.buffer],{type:e})}var mi=n=>{let e=(+(+n).toFixed(6)).toString();return e==="-0"&&(e="0"),e=e.replace(/e/,"E"),e.includes(".")?e:e.includes("E")?e.replace("E",".E"):e+"."},ji=n=>"'"+String(n).replace(/\\/g,"\\\\").replace(/'/g,"''").replace(/[^\x20-\x7e]/g,e=>{let t=e.codePointAt(0);return t<65536?"\\X2\\"+t.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":"_"})+"'",Qi=new D,Fu=new D,Ou=new D,Dr=new D,Nr=new D;function kA(n,e,t){let i=t/3,s=new Int32Array(t);for(let p=0;p<t;p++)s[p]=e?e.getX(p):p;let r=new Float64Array(i*3),o=new Float64Array(i),a=new Uint8Array(i),l=new Uint8Array(i);for(let p=0;p<i;p++){if(Qi.fromBufferAttribute(n,s[p*3]),Fu.fromBufferAttribute(n,s[p*3+1]),Ou.fromBufferAttribute(n,s[p*3+2]),s[p*3]===s[p*3+1]||s[p*3+1]===s[p*3+2]||s[p*3]===s[p*3+2])continue;Dr.subVectors(Fu,Qi).cross(Nr.subVectors(Ou,Qi));let g=Dr.length(),x=Math.max(Qi.distanceTo(Fu),Fu.distanceTo(Ou),Ou.distanceTo(Qi));if(g<1e-12){l[p]=2,a[p]=1;continue}Dr.divideScalar(g),g/Math.max(x,1e-12)<2e-4&&(l[p]=1),r[p*3]=Dr.x,r[p*3+1]=Dr.y,r[p*3+2]=Dr.z,o[p]=Dr.dot(Qi),a[p]=1}let c=67108864,h=new Map;for(let p=0;p<i;p++)if(a[p])for(let g=0;g<3;g++)h.set(s[p*3+g]*c+s[p*3+(g+1)%3],p);let u=(p,g)=>{for(let x=0;x<3;x++)if(Qi.fromBufferAttribute(n,s[p*3+x]),Math.abs(Qi.x*r[g*3]+Qi.y*r[g*3+1]+Qi.z*r[g*3+2]-o[g])>2e-4)return!1;return!0},f=new Int32Array(i).fill(-1),d=[],m=p=>({normal:new D(r[p*3],r[p*3+1],r[p*3+2]),loops:[[s[p*3],s[p*3+1],s[p*3+2]]]}),_=[];for(let p=0;p<i;p++)a[p]&&!l[p]&&_.push(p);for(let p=0;p<i;p++)a[p]&&l[p]&&_.push(p);for(let p of _){if(!a[p]||f[p]>=0)continue;if(l[p]){f[p]=d.length,l[p]===1&&d.push(m(p));continue}let g=d.length,x=[p];f[p]=g;for(let S=0;S<x.length;S++){let A=x[S];for(let w=0;w<3;w++){let E=s[A*3+w],C=s[A*3+(w+1)%3],L=h.get(C*c+E);if(!(L===void 0||f[L]>=0)){if(l[L]){u(L,p)&&(f[L]=g,x.push(L));continue}r[L*3]*r[p*3]+r[L*3+1]*r[p*3+1]+r[L*3+2]*r[p*3+2]<.9999995||Math.abs(o[L]-o[p])>2e-4||(f[L]=g,x.push(L))}}}if(x.length===1){for(let S of x)l[S]!==2&&d.push(m(S));continue}let b=new Set(x),y=new Map,M=!1;for(let S of x)for(let A=0;A<3;A++){let w=s[S*3+A],E=s[S*3+(A+1)%3],C=h.get(E*c+w);if(!(C!==void 0&&b.has(C))){if(y.has(w)){M=!0;break}y.set(w,E)}}let T=[];if(!M){let S=new Set;for(let A of y.keys()){if(S.has(A))continue;let w=[],E=A,C=0;for(;!S.has(E)&&C++<1e6;)if(S.add(E),w.push(E),E=y.get(E),E===void 0){M=!0;break}if(M||E!==A){M=!0;break}T.push(w)}}let v=new D(r[p*3],r[p*3+1],r[p*3+2]);if(!M){let S=E=>{let C=new D,L=new D,R=new D;for(let N=0;N<E.length;N++)L.fromBufferAttribute(n,E[N]),R.fromBufferAttribute(n,E[(N+1)%E.length]),C.add(L.clone().cross(R));return C.dot(v)/2},A=T.map(S);if(A.filter(E=>E>0).length!==1)M=!0;else{let E=A.findIndex(L=>L>0),C=[T[E],...T.filter((L,R)=>R!==E)];if(C.some(L=>L.length<3))M=!0;else{d.push({normal:v,loops:C});continue}}}for(let S of x)l[S]!==2&&d.push(m(S))}return d}function Yp(n,e="model"){let t=[],i=0,s=w=>(t.push(`#${++i}=${w};`),i),r=s("APPLICATION_CONTEXT('automotive design')");s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${r})`);let o=s(`PRODUCT_CONTEXT('',#${r},'mechanical')`),a=s(`PRODUCT_DEFINITION_CONTEXT('part definition',#${r},'design')`),l=s("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=s("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),h=s("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),u=s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07),#${l},'distance_accuracy_value','confusion accuracy')`),f=s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${u}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${l},#${c},#${h}))REPRESENTATION_CONTEXT('Context3D','3D'))`),d=()=>{let w=s("CARTESIAN_POINT('',(0.,0.,0.))"),E=s("DIRECTION('',(0.,0.,1.))"),C=s("DIRECTION('',(1.,0.,0.))");return s(`AXIS2_PLACEMENT_3D('',#${w},#${E},#${C})`)},m=w=>{let E=s(`PRODUCT(${ji(w)},${ji(w)},'',(#${o}))`),C=s(`PRODUCT_DEFINITION_FORMATION('','',#${E})`),L=s(`PRODUCT_DEFINITION('design','',#${C},#${a})`),R=s(`PRODUCT_DEFINITION_SHAPE('','',#${L})`);return{p:E,pd:L,pds:R}},_=m(e),p=d(),g=n.map(()=>d()),x=s(`SHAPE_REPRESENTATION(${ji(e)},(#${p}${g.map(w=>",#"+w).join("")}),#${f})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${_.pds},#${x})`);let b=[],y=[_.p],M=0;n.forEach((w,E)=>{let C=m(w.name);y.push(C.p);let L,R=[];if(w.brep){let N=new Map,F=w.brep(()=>++i,(z,$)=>N.set(z,$));for(let[z,$]of N)t.push(`#${z}=${$};`);R=F.solids;let O=d(),W=F.kinds.every(z=>z==="MANIFOLD_SOLID_BREP"||z==="BREP_WITH_VOIDS");L=s(`${W?"ADVANCED_BREP_SHAPE_REPRESENTATION":"SHAPE_REPRESENTATION"}(${ji(w.name)},(${R.map(z=>"#"+z).join(",")},#${O}),#${F.ctx||f})`),T(w,E,C,L,O),M++}else{let N=v(w,C);L=N.rep,R=[N.item]}if(w.color){let N=w.color.replace("#",""),F=parseInt(N.slice(0,2),16)/255,O=parseInt(N.slice(2,4),16)/255,W=parseInt(N.slice(4,6),16)/255,z=s(`COLOUR_RGB('',${mi(F)},${mi(O)},${mi(W)})`),$=s(`FILL_AREA_STYLE_COLOUR('',#${z})`),j=s(`FILL_AREA_STYLE('',(#${$}))`),le=s(`SURFACE_STYLE_FILL_AREA(#${j})`),xe=s(`SURFACE_SIDE_STYLE('',(#${le}))`),K=s(`SURFACE_STYLE_USAGE(.BOTH.,#${xe})`),ee=s(`PRESENTATION_STYLE_ASSIGNMENT((#${K}))`);for(let oe of R)b.push(s(`STYLED_ITEM('color',(#${ee}),#${oe})`))}});function T(w,E,C,L,R){s(`SHAPE_DEFINITION_REPRESENTATION(#${C.pds},#${L})`);let N=s(`NEXT_ASSEMBLY_USAGE_OCCURRENCE('${E+1}',${ji(w.name)},'',#${_.pd},#${C.pd},$)`),F=s(`PRODUCT_DEFINITION_SHAPE('','',#${N})`),O=s(`ITEM_DEFINED_TRANSFORMATION('','',#${R},#${g[E]})`),W=s(`(REPRESENTATION_RELATIONSHIP('','',#${L},#${x})REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION(#${O})SHAPE_REPRESENTATION_RELATIONSHIP())`);s(`CONTEXT_DEPENDENT_SHAPE_REPRESENTATION(#${W},#${F})`)}function v(w,E){let C=n.indexOf(w),L=$p(Ur(w.geometry,1e-4)),R=L.attributes.position,N=L.index,F=N?N.count:R.count,O=new Int32Array(R.count);for(let ee=0;ee<R.count;ee++)O[ee]=s(`CARTESIAN_POINT('',(${mi(R.getX(ee))},${mi(R.getY(ee))},${mi(R.getZ(ee))}))`);let W=[],z=(ee,oe,we)=>{Nr.subVectors(we,ee),Nr.addScaledVector(oe,-Nr.dot(oe)).normalize();let he=s(`DIRECTION('',(${mi(oe.x)},${mi(oe.y)},${mi(oe.z)}))`),Fe=s(`DIRECTION('',(${mi(Nr.x)},${mi(Nr.y)},${mi(Nr.z)}))`);return s(`PLANE('',#${s(`AXIS2_PLACEMENT_3D('',#${O[ee.i]},#${he},#${Fe})`)})`)},$=ee=>{let oe=new D().fromBufferAttribute(R,ee);return oe.i=ee,oe};for(let ee of kA(R,N,F)){let oe=$(ee.loops[0][0]),we=$(ee.loops[0][1]),he=z(oe,ee.normal,we),Fe=ee.loops.map((Mt,Ie)=>{let $e=s(`POLY_LOOP('',(${Mt.map(ct=>"#"+O[ct]).join(",")}))`);return s(`${Ie===0?"FACE_OUTER_BOUND":"FACE_BOUND"}('',#${$e},.T.)`)});W.push(s(`FACE_SURFACE('',(${Fe.map(Mt=>"#"+Mt).join(",")}),#${he},.T.)`))}let j=w.closed!==!1,le;if(j){let ee=s(`CLOSED_SHELL('',(${W.map(oe=>"#"+oe).join(",")}))`);le=s(`FACETED_BREP(${ji(w.name)},#${ee})`)}else{let ee=s(`OPEN_SHELL('',(${W.map(oe=>"#"+oe).join(",")}))`);le=s(`SHELL_BASED_SURFACE_MODEL(${ji(w.name)},(#${ee}))`)}let xe=d(),K=s(j?`FACETED_BREP_SHAPE_REPRESENTATION(${ji(w.name)},(#${le},#${xe}),#${f})`:`MANIFOLD_SURFACE_SHAPE_REPRESENTATION(${ji(w.name)},(#${le},#${xe}),#${f})`);return T(w,C,E,K,xe),{rep:K,item:le}}b.length&&s(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${b.map(w=>"#"+w).join(",")}),#${f})`),s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${y.map(w=>"#"+w).join(",")}))`);let S=new Date().toISOString().slice(0,19);return`ISO-10303-21;
HEADER;
FILE_DESCRIPTION((${M===n.length?"'Jannis CAD export (exact B-rep)'":"'Jannis CAD Compiler export (faceted)'"}),'2;1');
FILE_NAME(${ji(e+".step")},'${S}',(''),(''),'Jannis CAD','Jannis CAD','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;
`}function Zp(n,e={}){let t=e.tol||.01,i=e.max||20,s=x=>Math.round(x*1e3)/1e3,r=Ur(n,t);wl(r,x=>{let b=r.tris[x*3],y=r.tris[x*3+1],M=r.tris[x*3+2];return b!==y&&y!==M&&b!==M&&Bu(r,x)>=1e-6});let o=r.verts,a=x=>[o[x*3],o[x*3+1],o[x*3+2]],l=Wp(r).loops.map(x=>{let b=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0],M=0,T=[0,0,0];return x.forEach((v,S)=>{let A=a(v),w=a(x[(S+1)%x.length]);M+=Math.hypot(A[0]-w[0],A[1]-w[1],A[2]-w[2]);for(let E=0;E<3;E++)T[E]+=A[E]/x.length,b[E]=Math.min(b[E],A[E]),y[E]=Math.max(y[E],A[E])}),{edges:x.length,center_mm:T.map(s),size_mm:y.map((v,S)=>s(v-b[S])),perimeter_mm:s(M)}}).sort((x,b)=>b.perimeter_mm-x.perimeter_mm),c=Ax(r),h=new Map;for(let[x,b]of c.und){if(b<=2)continue;let y=Math.floor(x/67108864),M=x%67108864,T=a(y),v=a(M),S=[(T[0]+v[0])/2,(T[1]+v[1])/2,(T[2]+v[2])/2],A=S.map(E=>Math.floor(E)).join(","),w=h.get(A)||{edges:0,faces_at_edge:0,s:[0,0,0]};w.edges++,w.faces_at_edge=Math.max(w.faces_at_edge,b);for(let E=0;E<3;E++)w.s[E]+=S[E];h.set(A,w)}let u=[...h.values()].map(x=>({edges:x.edges,faces_at_edge:x.faces_at_edge,center_mm:x.s.map(b=>s(b/x.edges))})).sort((x,b)=>b.edges-x.edges),{st:f}=Gp(r),d=Math.max(...f.map(x=>Math.abs(x.vol6)),0),m=x=>({center_mm:x.min.map((b,y)=>s((b+x.max[y])/2)),size_mm:x.min.map((b,y)=>s(x.max[y]-b))}),_=f.filter(x=>x.tris<4||x.diag<.2||Math.abs(x.vol6)<d*1e-4).map(x=>({triangles:x.tris,...m(x)})),p=f.filter(x=>x.vol6<0&&x.tris>=4).map(x=>({triangles:x.tris,...m(x)})),g=x=>({total:x.length,items:x.slice(0,i)});return{open_edge_loops:g(l),non_manifold_clusters:g(u),slivers:g(_),inverted_bodies:g(p)}}var vt=(n,e=2)=>n==null||!isFinite(n)?null:+n.toFixed(e),gi=n=>[vt(n.x??n[0]),vt(n.y??n[1]),vt(n.z??n[2])],zu={"0,0,1":null,"0,0,-1":{axis:"X",deg:180},"0,1,0":{axis:"X",deg:90},"0,-1,0":{axis:"X",deg:-90},"1,0,0":{axis:"Y",deg:-90},"-1,0,0":{axis:"Y",deg:90}};function zA(n,e){if(!n||!n.length)return null;let t=n.map(s=>s.first),i=new Int32Array(e).fill(-1);return n.forEach((s,r)=>{for(let o=s.first;o<=s.last&&o<e;o++)i[o]=r}),{of:i,count:t.length}}function Dx(n,e){let t=0,i=new D,s=new D,r=1,o=new D;for(let a of e){let l=n.triArea[a];t+=l,i.x+=n.triCenter[a*3]*l,i.y+=n.triCenter[a*3+1]*l,i.z+=n.triCenter[a*3+2]*l,s.x+=n.triNormal[a*3]*l,s.y+=n.triNormal[a*3+1]*l,s.z+=n.triNormal[a*3+2]*l}t>0&&i.divideScalar(t),s.normalize();for(let a of e)o.set(n.triNormal[a*3],n.triNormal[a*3+1],n.triNormal[a*3+2]),r=Math.min(r,o.dot(s));return{area:t,center:i,normal:s,planar:r>.9995}}function Nx(n,e,t,i){let s=new Map;for(let r of n){let o=t&&t.of[r]>=0?"f"+t.of[r]:"g"+Math.floor(e.triCenter[r*3]/i)+","+Math.floor(e.triCenter[r*3+1]/i)+","+Math.floor(e.triCenter[r*3+2]/i);s.has(o)||s.set(o,[]),s.get(o).push(r)}return s}function Ux(n,e,t){return n[0]!=="f"?{brep_face_index:null,surface:"mesh_region"}:{brep_face_index:+n.slice(1),surface:t.planar?"planar":"curved"}}var HA=/komponent|kaufteil|zukauf|normteil|purchased|component|hardware|elektronik|vendor|referenz/i;function Hu(n){let e=n.some(({p:t})=>(t.path||[]).some(i=>/druck|print/i.test(i)));return new Map(n.map(({p:t})=>{let i=(t.path||[]).join(" / "),s=e?/druck|print/i.test(i):!HA.test(i);return[t,s?"printed":"reference"]}))}function VA(n,e,t,i,s,r){let o=e.facts,a=o.triArea.length,l=zA(n.brepFaces,a),c=e.size,h=Math.max(2,Math.max(c.x,c.y,c.z)/20),u=e.thickness,f=(u.points||[]).filter(S=>S.d<t.minWall),d=Nx(f.map(S=>S.t),o,l,h),m=new Map;for(let S of f)(!m.has(S.t)||m.get(S.t)>S.d)&&m.set(S.t,S.d);let _=[...d].map(([S,A])=>{let w=S[0]==="f"&&l?n.brepFaces[+S.slice(1)]:null,E=w?Array.from({length:w.last-w.first+1},(R,N)=>w.first+N):A,C=Dx(o,E),L=A.map(R=>m.get(R)).sort((R,N)=>R-N);return{...Ux(S,l,C),center_mm:gi(C.center),normal:gi(C.normal),face_area_mm2:vt(C.area,1),measured_thickness_mm:{min:vt(L[0]),median:vt(L[Math.floor(L.length/2)])},required_mm:t.minWall,samples:A.length}}).sort((S,A)=>S.measured_thickness_mm.min-A.measured_thickness_mm.min).slice(0,12),p=new D(0,0,1),g=[];for(let S=0;S<a;S++)e.overhangMask&&e.overhangMask[S]&&g.push(S);let x=Nx(g,o,l,h),b=o.box.min.z,y=[...x].map(([S,A])=>{let w=Dx(o,A),E=Yn.radToDeg(Math.asin(Math.min(1,Math.max(0,-w.normal.dot(p)))));return{...Ux(S,l,w),center_mm:gi(w.center),normal:gi(w.normal),overhang_area_mm2:vt(w.area,1),overhang_angle_deg:vt(E,0),allowed_deg:t.maxOverhang,height_above_bed_mm:vt(w.center.z-b,1)}}).filter(S=>S.overhang_area_mm2>=1).sort((S,A)=>A.overhang_area_mm2-S.overhang_area_mm2).slice(0,12),M=Sl(o,t,s),T=(e.dirs||[]).map(S=>({up_vector:S.up,rotation_to_print:zu[S.up.join(",")],description:S.name,overhang_mm2:vt(S.over,0),overhang_share:vt(S.over/o.area,3),bed_contact_mm2:vt(S.bed,0)})),v=e.bestOrientation;return{name:n.name,step_path:n.path||[],color:"#"+n.color.getHexString(),verdict:e.level,bbox_mm:{min:gi(o.box.min),max:gi(o.box.max),size:gi(c)},volume_mm3:vt(o.volume,1),surface_mm2:vt(o.area,1),weight_g:vt(M.grams,2),weight_solid_g:vt(M.solid,2),fits_build_volume:e.fits,brep_faces:l?l.count:null,mesh_check:r?{watertight:r.openEdges===0,open_edges:r.openEdges,holes:r.holes,non_manifold_edges:r.nonManifold,flipped_edges:r.flippedEdges,inverted_shells:r.invertedShells,degenerate_triangles:r.degenerate,duplicate_triangles:r.duplicates,shells:r.shells,slivers:r.slivers,note:"Nach Verschwei\xDFen der STEP-Fl\xE4chenn\xE4hte (0,01 mm) gepr\xFCft; reine Tessellierungsn\xE4hte z\xE4hlen nicht als Fehler."}:null,walls:{required_min_mm:t.minWall,p05_mm:vt(u.p05),median_mm:vt(u.p50),min_sample_mm:vt(u.min),samples:u.samples.length,thin_regions:_},overhangs:{share:vt(e.overhangShare,3),allowed_deg:t.maxOverhang,regions:y},bed_contact_mm2:vt(e.bedContact,1),orientation:{current_up:[0,0,1],best:{up_vector:v.up,rotation_to_print:zu[v.up.join(",")],description:v.name,overhang_share:vt(v.overhangShare,3)},candidates:T},issues:e.issues.map(S=>({code:S.code,level:S.level,text:S.text})),print_rules:e.rules?bx(e.rules):null,_bestKey:v.up.join(",")}}function GA(n,e){let t=[],i=n.slice(0,40),s={},r={},o=new Le;for(let a=0;a<i.length;a++)for(let l=a+1;l<i.length;l++){let c=i[a],h=i[l];if(!c.r.facts.box.clone().expandByScalar(1).intersectsBox(h.r.facts.box))continue;let f=c.p.mesh.geometry,d=h.p.mesh.geometry;f.boundsTree||(f.boundsTree=new Ii(f,{indirect:!0}));try{if(!f.boundsTree.closestPointToGeometry(d,o,s,r,0,1.5))continue;let _=s.distance;t.push({a:c.p.name,b:h.p.name,min_gap_mm:vt(_,3),point_a_mm:_>1e-4?gi(s.point):null,point_b_mm:_>1e-4?gi(r.point):null})}catch{}e&&e()}return t}var WA=n=>Math.ceil(n/.4-1e-9)*.4;function Ox({results:n,mat:e,printer:t,ruleProfile:i,infill:s,interference:r,appVersion:o,sourceFile:a,designBox:l,compilerResults:c}){let h=Hu(n),u=i||Lr.loose,f=n.map(({p:E,r:C})=>({role:h.get(E),...VA(E,C,e,t,s,c&&c.get(E))})),d=GA(n).filter(E=>{let C=f.find(R=>R.name===E.a),L=f.find(R=>R.name===E.b);return C&&C.role==="printed"||L&&L.role==="printed"}),m=r&&r.overlaps?r.overlaps:[],_=[],p=0,g=E=>_.push({id:"A"+ ++p,...E}),x=5;for(let E of f){if(E.role==="reference"){delete E._bestKey;continue}let C=E.mesh_check;C&&(C.open_edges||C.non_manifold_edges||C.flipped_edges||C.inverted_shells||C.duplicate_triangles)&&g({part:E.name,type:"repair_mesh",priority:C.open_edges?"high":"medium",detail:{open_edges:C.open_edges,holes:C.holes,non_manifold_edges:C.non_manifold_edges,flipped_edges:C.flipped_edges,duplicate_triangles:C.duplicate_triangles,inverted_shells:C.inverted_shells},how:"Im CAD: K\xF6rper schlie\xDFen (Sew/Heal, fehlende Fl\xE4chen erg\xE4nzen). Schnell: Compiler-Reiter \u2192 Reparieren \u2192 STL/3MF."}),E.fits_build_volume||g({part:E.name,type:"split_or_scale",priority:"high",detail:{size_mm:E.bbox_mm.size,build_volume_mm:t.vol}});for(let R of E.walls.thin_regions.slice(0,x))g({part:E.name,type:"thicken_wall",priority:R.measured_thickness_mm.min<e.minWall*.5?"high":"medium",target:{brep_face_index:R.brep_face_index,center_mm:R.center_mm,normal:R.normal},detail:{measured_min_mm:R.measured_thickness_mm.min,target_mm:vt(Math.max(e.minWall,WA(e.minWall)),2)}});for(let R of E.overhangs.regions.slice(0,x))R.overhang_area_mm2<Math.max(5,E.surface_mm2*.005)||g({part:E.name,type:"reduce_overhang",priority:R.overhang_angle_deg>=80&&R.overhang_area_mm2>50?"high":"low",target:{brep_face_index:R.brep_face_index,center_mm:R.center_mm,normal:R.normal},detail:{angle_deg:R.overhang_angle_deg,allowed_deg:R.allowed_deg,area_mm2:R.overhang_area_mm2,height_above_bed_mm:R.height_above_bed_mm},options:["Fase/Schr\xE4ge auf max. "+R.allowed_deg+"\xB0 zur Senkrechten","Bohrungen als Tropfenform","Teil drehen (siehe reorient)","St\xFCtzstruktur im Slicer"]});let L=E.orientation.best;E._bestKey!=="0,0,1"&&L.overhang_share<E.overhangs.share*.6&&E.overhangs.share>.02&&g({part:E.name,type:"reorient",priority:"low",detail:{up_vector:L.up_vector,rotation_to_print:L.rotation_to_print,overhang_share_before:E.overhangs.share,overhang_share_after:L.overhang_share}});for(let R of E.print_rules||[]){if(R.more)continue;let N={brep_face_index:R.brep_face_index,center_mm:R.center_mm,...R.axis?{axis:R.axis}:{}};R.rule==="TEARDROP_HOLE"?g({part:E.name,type:"teardrop_hole",priority:"medium",target:N,detail:{diameter_mm:R.diameter_mm,length_mm:R.length_mm,teardrop_from_mm:R.target_mm},how:"Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, Spitze nach oben (+Z). Unterer Halbkreis und Durchmesser bleiben."}):R.rule==="SMALL_HOLE"?g({part:E.name,type:"enlarge_hole",priority:"medium",target:N,detail:{diameter_mm:R.diameter_mm,target_min_mm:R.target_mm},how:"Bohrung vergr\xF6\xDFern oder als Bohr-Vorlage kleiner lassen und sp\xE4ter aufbohren (bei Passbohrung nachfragen)."}):R.rule==="THIN_PIN"?g({part:E.name,type:"thicken_pin",priority:"medium",target:N,detail:{diameter_mm:R.diameter_mm,target_min_mm:R.target_mm}}):R.rule==="WALL_BELOW_LINE"?g({part:E.name,type:"wall_below_line",priority:"high",target:N,detail:{measured_mm:R.measured_mm,target_mm:R.target_mm,line_width_mm:u.lineWall},how:"Der Slicer l\xE4sst W\xE4nde unter einer Linienbreite weg: auf \u2265 0,9 mm verst\xE4rken oder bewusst entfernen."}):R.rule==="CAVITY_BRIDGE"?g({part:E.name,type:"cavity_bridge",priority:"medium",target:N,detail:{span_mm:R.span_mm,max_bridge_mm:R.target_mm,area_mm2:R.area_mm2},how:"Br\xFCcke liegt in einem Hohlraum, St\xFCtzen dort nicht entfernbar: Decke als Dach/Spitze (\u2264 45\xB0 zur Senkrechten) anschr\xE4gen, Spannweite verk\xFCrzen oder Teil teilen."}):R.rule==="CAVITY_OVERHANG"?g({part:E.name,type:"cavity_overhang",priority:"medium",target:N,detail:{overhang_deg:R.overhang_deg,max_overhang_deg:R.target_deg,area_mm2:R.area_mm2},how:"\xDCberhang in einem Hohlraum, St\xFCtzen dort nicht entfernbar: steiler anschr\xE4gen oder Teil teilen."}):R.rule==="TEXT_STROKE"?g({part:E.name,type:"widen_text_stroke",priority:"medium",target:N,detail:{stroke_mm:R.stroke_mm,target_min_mm:R.target_stroke_mm,depth_mm:R.depth_mm,raised:R.raised},how:"Strich auf \u2265 0,9 mm verbreitern (fettere oder gr\xF6\xDFere Schrift). Text und Lage bleiben."}):R.rule==="TEXT_DEPTH"?g({part:E.name,type:"reduce_text_depth",priority:"low",target:N,detail:{depth_mm:R.depth_mm,enough_mm:R.target_depth_mm,raised:R.raised},how:"Optional: Tiefe/H\xF6he auf ca. 0,6 mm verringern."}):R.rule==="SMALL_THREAD"?g({part:E.name,type:"replace_small_thread",priority:"medium",target:N,detail:{diameter_mm:R.diameter_mm,external:R.external,min_thread_mm:R.target_min_mm},how:R.external?"Gewinde entfernen, glatten Stift mit Kerndurchmesser lassen (sp\xE4ter schneiden) oder Metallschraube vorsehen.":"Gewinde entfernen: Kernloch f\xFCr selbstschneidende Schraube oder Aufnahme f\xFCr Gewindeeinsatz."}):R.rule==="SHARP_INNER_CORNER"&&g({part:E.name,type:"round_inner_corner",priority:"low",target:N,detail:{length_mm:R.length_mm,inner_angle_deg:R.inner_angle_deg,target_radius_mm:R.target_radius_mm},how:"Nur wenn die Ecke Last tr\xE4gt (Schnapphaken, Clip, Steg): Innenradius 0,5\u20131 mm. Sonst lassen."})}E.issues.some(R=>R.code==="SMALL_BED_CONTACT")&&g({part:E.name,type:"improve_bed_contact",priority:"medium",detail:{bed_contact_mm2:E.bed_contact_mm2},options:["flache Auflagefl\xE4che erg\xE4nzen","Brim","andere Ausrichtung"]}),delete E._bestKey}let b=e.tech==="sla"?.1:u.fitMin,y=e.tech==="sla"?.2:u.fitMax;for(let E of d){let C=m.find(L=>L.a===E.a&&L.b===E.b||L.a===E.b&&L.b===E.a);E.status=C?"overlap":E.min_gap_mm<.02?"touching":E.min_gap_mm<b*.9?"too_tight":"ok",C&&(E.overlap_surface_share=vt(C.surfaceShare,3)),E.status!=="ok"&&g({part:E.a+" \u2194 "+E.b,type:"adjust_clearance",priority:E.status==="overlap"?"high":E.status==="too_tight"?"medium":"low",note:E.status==="touching"?"Fl\xE4chen ber\xFChren sich. Bei fest verbundenen Teilen (Kleben, Schrauben) ok; bei Steck- oder Schiebepassung Spiel einplanen.":E.status==="overlap"?"Volumen \xFCberschneiden sich \u2013 im Druck nicht montierbar.":"Spalt kleiner als \xFCbliches Druckspiel.",target:{point_a_mm:E.point_a_mm,point_b_mm:E.point_b_mm},detail:{min_gap_mm:E.min_gap_mm,status:E.status,target_gap_mm:{press_fit:.1,sliding_fit:vt((b+y)/2,2),range:[b,y],loose_fit:vt(y+.1,2)}}})}let M={high:0,medium:1,low:2};_.sort((E,C)=>M[E.priority]-M[C.priority]),_.forEach((E,C)=>{E.id="A"+(C+1)});let T=l,v=0,S=0,A=0;for(let E of f)v+=E.volume_mm3,S+=E.weight_g,A+=E.weight_solid_g;let w=f.some(E=>E.verdict==="bad")?"bad":f.some(E=>E.verdict==="warn")?"warn":"ok";return{schema:"jannis-cad/print-analysis@2",generator:{app:"Jannis CAD",version:o,created:new Date().toISOString()},source_file:a,units:"mm",coordinate_system:"Koordinaten der Quelldatei (unexplodiert, unverschoben). Z = oben = Druckrichtung, Druckbett = kleinstes Z des Teils.",roles:"role = printed (wird gedruckt, alle Pr\xFCfungen) oder reference (Kauf-/Elektronikteil laut STEP-Struktur: nur Passung/Abstand zu den Druckteilen wird bewertet).",face_reference:"brep_face_index = 0-basierter Index der Fl\xE4che im K\xF6rper in TopExp_Explorer-Reihenfolge (OpenCascade, wie occt-import-js / CadQuery shape.Faces()). center_mm + normal identifizieren die Fl\xE4che auch ohne Index.",settings:{material:{id:e.id,name:e.name,density_g_cm3:e.density,technology:e.tech,min_wall_mm:e.minWall,max_overhang_deg:e.maxOverhang},printer:{id:t.id,name:t.name,build_volume_mm:t.vol,technology:t.tech},infill_percent:e.tech==="sla"?100:s,fit_clearance_mm:[b,y],print_rules:e.tech==="fdm"?{profile:u.name,teardrop_from_mm:u.teardrop,min_hole_mm:u.minHole,min_pin_mm:u.minPin,line_wall_mm:u.lineWall,fit_clearance_mm:[u.fitMin,u.fitMax],sharp_corner_min_length_mm:u.cornerLen,cavity_max_overhang_deg:u.overhang,cavity_max_bridge_mm:u.bridgeMax,text_min_stroke_mm:u.textStroke,text_enough_depth_mm:u.textDepth,thread_min_m:u.threadMin,not_checked:["Radius zur Platte"],orientation:"wie im Modell, Z = oben"}:null},summary:{verdict:w,overall_size_mm:gi(T.getSize(new D)),overall_bbox_mm:{min:gi(T.min),max:gi(T.max)},parts_analyzed:f.length,parts_printed:f.filter(E=>E.role==="printed").length,parts_reference:f.filter(E=>E.role==="reference").map(E=>E.name),volume_mm3:vt(v,1),weight_g:vt(S,2),weight_solid_g:vt(A,2),actions:{high:_.filter(E=>E.priority==="high").length,medium:_.filter(E=>E.priority==="medium").length,low:_.filter(E=>E.priority==="low").length}},fix_actions:_,clearances:d,parts:f}}var Fx={ok:"gut druckbar",warn:"druckbar mit Einschr\xE4nkungen",bad:"problematisch"},$A={repair_mesh:"Netz reparieren",split_or_scale:"Teilen/Skalieren",thicken_wall:"Wand verst\xE4rken",reduce_overhang:"\xDCberhang entsch\xE4rfen",reorient:"Anders ausrichten",improve_bed_contact:"Auflage verbessern",adjust_clearance:"Spiel anpassen",teardrop_hole:"Loch als Tropfen",enlarge_hole:"Bohrung vergr\xF6\xDFern",thicken_pin:"Stift verst\xE4rken",wall_below_line:"Wand unter einer Linie",round_inner_corner:"Innenecke runden"},Vt=(n,e=1)=>n==null?"\u2013":qe(n,e),Fr=n=>n?`(${n.map(e=>Vt(e,1)).join(", ")})`:"\u2013";function Bx(n){let e=[];if(e.push(`# Druck-Auswertung: ${n.source_file}`),e.push(`${n.generator.app} ${n.generator.version} \xB7 Schema ${n.schema} \xB7 ${n.settings.material.name} auf ${n.settings.printer.name} (${n.settings.printer.build_volume_mm.join(" \xD7 ")} mm) \xB7 Infill ${n.settings.infill_percent} %`),e.push(""),e.push("## Aufgabe f\xFCr Claude"),e.push("Die STEP-Datei liegt bei (sonst bitte anfordern). Arbeite die Liste **Korrekturen** von oben nach unten ab:"),e.push("1. Ordne jede Korrektur der Fl\xE4che im Modell zu: \xFCber `brep_face_index` (Reihenfolge wie CadQuery `shape.Faces()`), sonst \xFCber `center_mm` und `normal`."),e.push("2. Pr\xFCfe, ob die Korrektur konstruktiv sinnvoll ist (Funktion, Passung, Optik). Begr\xFCnde, wenn du eine verwirfst."),e.push("3. \xC4ndere das Modell parametrisch (z. B. CadQuery) mit den Zielwerten aus der Liste und gib eine neue STEP-Datei aus."),e.push("4. Antworte mit einer Tabelle `id | umgesetzt ja/nein | \xC4nderung in mm | Grund` und dem Skript."),e.push("Koordinaten in mm, Z = Druckrichtung, Werte gelten f\xFCr das unexplodierte Modell."),n.settings.print_rules){let t=n.settings.print_rules;e.push(`Druckregeln (Profil ${t.profile}): nur was der Slicer nicht selbst l\xF6st. Gewollte Sichtradien und Funktionsma\xDFe nicht ohne R\xFCckfrage \xE4ndern; \`round_inner_corner\` nur umsetzen, wo die Ecke Last tr\xE4gt. Nach der \xC4nderung: 0 offene Kanten, W\xE4nde \u2265 0,85 mm, nach Booleschen Operationen UnifySameDomain (Toleranz 1e-4).`)}if(e.push(""),e.push(`## Ergebnis: ${Fx[n.summary.verdict]}`),n.summary.parts_reference.length&&e.push(`Referenzteile (nicht gedruckt, nur Passung gepr\xFCft): ${n.summary.parts_reference.join(", ")}`),e.push(`Au\xDFenma\xDFe ${n.summary.overall_size_mm.map(t=>Vt(t)).join(" \xD7 ")} mm \xB7 ${n.summary.parts_analyzed} Teile \xB7 ca. ${Vt(n.summary.weight_g)} g (massiv ${Vt(n.summary.weight_solid_g)} g) \xB7 Korrekturen: ${n.summary.actions.high} hoch, ${n.summary.actions.medium} mittel, ${n.summary.actions.low} niedrig`),e.push(""),e.push("## Korrekturen"),!n.fix_actions.length)e.push("Keine n\xF6tig.");else{e.push("| id | Prio | Teil | Was | Wo (Fl\xE4che, Punkt mm) | Ist \u2192 Soll |"),e.push("|---|---|---|---|---|---|");for(let t of n.fix_actions){let i=t.target||{},s=i.brep_face_index!==void 0&&i.brep_face_index!==null?`F${[].concat(i.brep_face_index).join("/")} ${Fr(i.center_mm)}`:i.center_mm?Fr(i.center_mm):i.point_a_mm?Fr(i.point_a_mm):"\u2013",r=t.detail||{},o="";t.type==="thicken_wall"?o=`${Vt(r.measured_min_mm,2)} \u2192 \u2265 ${Vt(r.target_mm,1)} mm`:t.type==="reduce_overhang"?o=`${r.angle_deg}\xB0 (${Vt(r.area_mm2,0)} mm\xB2) \u2192 \u2264 ${r.allowed_deg}\xB0`:t.type==="adjust_clearance"?o=`${r.status==="overlap"?"\xDCberschneidung":r.status==="touching"?"ber\xFChren sich":Vt(r.min_gap_mm,2)+" mm"} \u2192 ${Vt(r.target_gap_mm.sliding_fit,1)} mm Spiel`:t.type==="reorient"?o=`${r.rotation_to_print?"drehen "+r.rotation_to_print.axis+" "+r.rotation_to_print.deg+"\xB0":""}: \xDCberhang ${Math.round(r.overhang_share_before*100)} % \u2192 ${Math.round(r.overhang_share_after*100)} %`:t.type==="repair_mesh"?o=[r.open_edges&&`${r.open_edges} offene Kanten`,r.non_manifold_edges&&`${r.non_manifold_edges} nicht-mannigfaltig`,r.flipped_edges&&`${r.flipped_edges} gedrehte Kanten`,r.duplicate_triangles&&`${r.duplicate_triangles} doppelte Dreiecke`,r.inverted_shells&&"Normalen innen"].filter(Boolean).join(", "):t.type==="split_or_scale"?o=`${r.size_mm.map(a=>Vt(a)).join("\xD7")} > ${r.build_volume_mm.join("\xD7")}`:t.type==="teardrop_hole"?o=`\xD8 ${Vt(r.diameter_mm,1)} waagrecht \u2192 Tropfen/Raute`:t.type==="enlarge_hole"||t.type==="thicken_pin"?o=`\xD8 ${Vt(r.diameter_mm,2)} \u2192 \u2265 ${Vt(r.target_min_mm,1)} mm`:t.type==="wall_below_line"?o=`${Vt(r.measured_mm,2)} \u2192 \u2265 ${Vt(r.target_mm,1)} mm`:t.type==="round_inner_corner"?o=`${Vt(r.length_mm,0)} mm, ${r.inner_angle_deg}\xB0 \u2192 R 0,5\u20131 (falls tragend)`:t.type==="improve_bed_contact"&&(o=`${Vt(r.bed_contact_mm2,0)} mm\xB2 Auflage`),e.push(`| ${t.id} | ${t.priority} | ${t.part} | ${$A[t.type]||t.type} | ${s} | ${o} |`)}}e.push(""),e.push("## Teile");for(let t of n.parts)if(t.role!=="reference"){e.push(`### ${t.name} \u2013 ${Fx[t.verdict]}`),e.push(`- Pfad: ${t.step_path.join(" / ")||"\u2013"} \xB7 ${t.brep_faces??"\u2013"} B-rep-Fl\xE4chen \xB7 Box ${Fr(t.bbox_mm.min)} \u2013 ${Fr(t.bbox_mm.max)}, Gr\xF6\xDFe ${t.bbox_mm.size.map(i=>Vt(i)).join(" \xD7 ")} mm`),e.push(`- ${Vt(t.weight_g)} g \xB7 Wand p05 ${Vt(t.walls.p05_mm,2)} mm / Median ${Vt(t.walls.median_mm,2)} mm (Soll \u2265 ${Vt(t.walls.required_min_mm,1)}) \xB7 \xDCberhang ${Math.round(t.overhangs.share*100)} % \xB7 Auflage ${Vt(t.bed_contact_mm2,0)} mm\xB2`),t.mesh_check&&e.push(`- Netz: ${t.mesh_check.watertight?"wasserdicht":`${t.mesh_check.open_edges} offene Kanten in ${t.mesh_check.holes} L\xF6chern`}, ${t.mesh_check.non_manifold_edges} nicht-mannigfaltige Kanten, ${t.mesh_check.shells} K\xF6rper`);for(let i of t.issues)i.level!=="ok"&&e.push(`- [${i.level}] ${i.text}`);for(let i of t.print_rules||[])e.push(`- [Regel${i.level==="ok"?", Hinweis":""}] ${i.text}${i.center_mm?` bei ${Fr(i.center_mm)}`:""}`)}if(n.clearances.length){e.push(""),e.push("## Abst\xE4nde zwischen Teilen (unter 1,5 mm)");for(let t of n.clearances)e.push(`- ${t.a} \u2194 ${t.b}: ${Vt(t.min_gap_mm,2)} mm bei ${Fr(t.point_a_mm)} \u2013 ${t.status}`)}return e.push(""),e.push("## Maschinenlesbare Daten"),e.push("```json"),e.push(JSON.stringify(n)),e.push("```"),e.join(`
`)}var XA=new Set(["MANIFOLD_SOLID_BREP","BREP_WITH_VOIDS","FACETED_BREP","SHELL_BASED_SURFACE_MODEL"]),zx=/('(?:[^']|'')*')|#(\d+)/g;function qA(n){let e=new Map,t=n.indexOf("DATA;");if(t<0)return e;let i=t+5,s=n.length;for(;i<s;){let r=n.indexOf("#",i);if(r<0)break;let o=n.indexOf("=",r);if(o<0)break;let a=+n.slice(r+1,o).trim(),l=o+1,c=!1;for(;l<s;l++){let u=n.charCodeAt(l);if(u===39)c=!c;else if(u===59&&!c)break}let h=n.slice(o+1,l).trim();if(i=l+1,!!Number.isFinite(a)){if(h.startsWith("("))e.set(a,{type:"COMPLEX",args:h});else{let u=h.indexOf("(");e.set(a,{type:h.slice(0,u).trim().toUpperCase(),args:h.slice(u+1,h.lastIndexOf(")"))})}if(n.startsWith("ENDSEC",YA(n,i)))break}}return e}function YA(n,e){for(;e<n.length&&/\s/.test(n[e]);)e++;return e}function Ot(n){let e=[],t=0,i=!1,s="";for(let r=0;r<n.length;r++){let o=n[r];if(o==="'"&&(i=!i),!i){if(o==="(")t++;else if(o===")")t--;else if(o===","&&t===0){e.push(s.trim()),s="";continue}}s+=o}return(s.trim()!==""||e.length)&&e.push(s.trim()),e}var St=n=>n&&n[0]==="#"?+n.slice(1):null,Rl=n=>{let e=[];return n.replace(zx,(t,i,s)=>(s&&e.push(+s),t)),e},kx=n=>n&&n[0]==="'"?n.slice(1,-1).replace(/''/g,"'"):"",Al=n=>n.replace(/[()]/g,"").split(",").map(e=>parseFloat(e));function Kp(n){let e=[],t=1,i=n;for(;t<i.length-1;){for(;t<i.length&&/\s/.test(i[t]);)t++;let s=i.indexOf("(",t);if(s<0)break;let r=i.slice(t,s).trim().toUpperCase(),o=0,a=!1,l=s;for(;l<i.length;l++){let c=i[l];if(c==="'")a=!a;else if(!a){if(c==="(")o++;else if(c===")"&&(o--,o===0))break}}e.push({type:r,args:i.slice(s+1,l)}),t=l+1}return e}function Hx(n){let e=qA(n);if(!e.size)return null;let t=S=>e.get(S),i=S=>{let A=t(S);if(!A||A.type!=="AXIS2_PLACEMENT_3D")return new Le;let w=Ot(A.args),E=Al(Ot(t(St(w[1])).args)[1]),C=St(w[2])?Al(Ot(t(St(w[2])).args)[1]):[0,0,1],L=St(w[3])?Al(Ot(t(St(w[3])).args)[1]):[1,0,0],R=new D(...C).normalize(),N=new D(...L);N.addScaledVector(R,-N.dot(R)).normalize();let F=new D().crossVectors(R,N);return new Le().makeBasis(N,F,R).setPosition(E[0],E[1],E[2])},s=S=>{let A=t(S);if(!A)return null;if(A.type==="ITEM_DEFINED_TRANSFORMATION"){let w=Ot(A.args);return i(St(w[3])).multiply(i(St(w[2])).invert())}return null},r=new Map,o=new Map,a=new Map,l=new Map,c=new Map,h=new Map,u=new Map,f=new Map,d=(S,A,w)=>{u.has(S)||u.set(S,[]),u.get(S).push({rep:A,T:w})},m=(S,A)=>{for(let[w,E]of[[S,A],[A,S]])f.has(w)||f.set(w,[]),f.get(w).push(E)},_=0;for(let[S,A]of e){let w=A.type;if(w==="PRODUCT_DEFINITION"){let E=Ot(A.args),C=t(St(E[2])),L=C&&t(St(Ot(C.args)[2]));if(L){let R=Ot(L.args);l.set(S,kx(R[1])||kx(R[0]))}}else if(w==="PRODUCT_DEFINITION_SHAPE")c.set(S,St(Ot(A.args)[2]));else if(w==="NEXT_ASSEMBLY_USAGE_OCCURRENCE"){let E=Ot(A.args);h.set(St(E[4]),St(E[3]))}else if(/SHAPE_REPRESENTATION$|^SHAPE_REPRESENTATION$/.test(w)&&w!=="CONTEXT_DEPENDENT_SHAPE_REPRESENTATION"&&w!=="SHAPE_DEFINITION_REPRESENTATION"){let E=Ot(A.args);r.set(S,Rl(E[1])),o.set(S,St(E[2]))}else if(w==="SHAPE_REPRESENTATION_RELATIONSHIP"||w==="REPRESENTATION_RELATIONSHIP"){let E=Ot(A.args);m(St(E[2]),St(E[3]))}else if(w==="COMPLEX"){let E=Kp(A.args),C=E.find(R=>R.type==="REPRESENTATION_RELATIONSHIP"),L=E.find(R=>R.type==="REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");if(C&&L){let R=Ot(C.args),N=s(St(Ot(L.args)[0]));if(!N){_++;continue}d(St(R[3]),St(R[2]),N)}else if(C){let R=Ot(C.args);m(St(R[2]),St(R[3]))}else if(E.some(R=>/SHAPE_REPRESENTATION$/.test(R.type))){let R=E.find(F=>F.type==="REPRESENTATION")||E.find(F=>/SHAPE_REPRESENTATION$/.test(F.type)),N=Ot(R.args);N.length>=3&&(r.set(S,Rl(N[1])),o.set(S,St(N[2])))}}}let p=new Set(h.keys()),g=[];for(let[,S]of e){if(S.type!=="SHAPE_DEFINITION_REPRESENTATION")continue;let A=Ot(S.args),w=c.get(St(A[0])),E=St(A[1]);w==null||!l.has(w)||(a.set(E,l.get(w)),p.has(w)||g.push(E))}let x=[],b=(S,A,w,E)=>{if(E.has(S))return;E=new Set(E),E.add(S);let C=a.get(S)||w,L=[];for(let R of r.get(S)||[]){let N=t(R);if(N){if(XA.has(N.type))L.push(R);else if(N.type==="MAPPED_ITEM"){let F=Ot(N.args),O=t(St(F[1]));if(!O)continue;let W=Ot(O.args),z=i(St(F[2])).multiply(i(St(W[0])).invert());b(St(W[1]),A.clone().multiply(z),C,E)}}}L.length&&x.push({name:C,solids:L,T:A.clone(),ctx:o.get(S)});for(let R of f.get(S)||[])b(R,A,C,E);for(let R of u.get(S)||[])b(R.rep,A.clone().multiply(R.T),C,E)};for(let S of g)b(S,new Le,a.get(S)||"",new Set);let y=new Map;for(let S of x){let A=S.solids.join(",")+"|"+S.T.elements.map(w=>w.toFixed(6)).join(",");y.has(A)||y.set(A,S)}let M=[...y.values()];if(!M.length)return null;let T=new Set(M.map(S=>ZA(e,S.ctx)));if(T.size!==1||T.has(null))return null;let v=[...T][0];for(let S of M)S.box=Wx(e,S.solids,S.T,v);return{E:e,instances:M,scale:v,unsupported:_}}function ZA(n,e){let t=n.get(e);if(!t)return null;let i=[];if(t.type==="COMPLEX"){let s=Kp(t.args).find(r=>r.type==="GLOBAL_UNIT_ASSIGNED_CONTEXT");s&&i.push(...Rl(s.args))}for(let s of i){let r=Vx(n,s,0);if(r)return r}return null}var KA={$:1e3,".MILLI.":1,".CENTI.":10,".DECI.":100,".KILO.":1e6,".MICRO.":.001};function Vx(n,e,t){let i=n.get(e);if(!i||t>4||i.type!=="COMPLEX")return null;let s=Kp(i.args);if(!s.some(a=>a.type==="LENGTH_UNIT"))return null;let r=s.find(a=>a.type==="SI_UNIT");if(r){let a=Ot(r.args);return/METRE/.test(a[1]||"")?KA[a[0]]??null:null}let o=s.find(a=>a.type==="CONVERSION_BASED_UNIT");if(o){let a=n.get(St(Ot(o.args)[1]));if(!a)return null;let l=Ot(a.args),c=parseFloat(l[0].replace(/^[A-Z_]+\(|\)$/g,"")),h=Vx(n,St(l[1]),t+1);return h&&c?c*h:null}return null}function Gx(n,e){let t=new Set,i=[...e];for(;i.length;){let s=i.pop();if(t.has(s))continue;let r=n.get(s);if(r){t.add(s);for(let o of Rl(r.args))t.has(o)||i.push(o)}}return t}function Wx(n,e,t,i){let s=new dt,r=new D,o=Gx(n,e),a=!1,l=c=>{let h=n.get(c);if(!h||h.type!=="CARTESIAN_POINT")return;let u=Al(Ot(h.args)[1]);u.length===3&&(s.expandByPoint(r.set(u[0],u[1],u[2]).applyMatrix4(t).multiplyScalar(i)),a=!0)};for(let c of o){let h=n.get(c);h.type==="VERTEX_POINT"?l(St(Ot(h.args)[1])):h.type==="POLY_LOOP"&&Rl(h.args).forEach(l)}if(!a)for(let c of o)l(c);return s}function $x(n,e,t,i){let s=t.getSize(new D),r=t.getCenter(new D),o=.02*s.length()+.3,a=f=>f.getCenter(new D).distanceTo(r)+f.getSize(new D).distanceTo(s),l=null,c=1/0,h=(f,d)=>{let m=f.solids.join(",")+"|"+f.T.elements.join(",");if(i.has(m))return;let _=a(f.box)-(d?.001:0);_<c&&(c=_,l={...f,key:m})},u=t.clone().expandByScalar(o);for(let f of n.instances)f.name===e&&u.containsBox(f.box)&&h(f,!0);if(l)c=Math.min(c,0);else for(let f of n.instances)h(f,f.name===e);if(!(c<=o)){for(let f of n.instances)if(f.solids.length>1)for(let d of f.solids)f.single||(f.single=new Map),f.single.has(d)||f.single.set(d,{name:f.name,solids:[d],T:f.T,ctx:f.ctx,box:Wx(n.E,[d],f.T,n.scale)}),h(f.single.get(d),f.name===e)}return!(c<=o)||l.T.determinant()<0?null:(i.add(l.key),l)}function Xx(n,e,t){return(i,s)=>{let{E:r,scale:o}=n,a=new Le().makeScale(o,o,o),c=new Le().makeScale(1/o,1/o,1/o).clone().multiply(t).multiply(a).multiply(e.T),h=new ze().setFromMatrix4(c),u=Gx(r,o===1?e.solids:e.solids.concat([e.ctx])),f=new Map;for(let p of u)f.set(p,i());let d=new D,m=p=>{if(Math.abs(p)<1e-12)return"0.";let g=(+p.toPrecision(15)).toString().replace("e","E");return g.includes(".")||(g=g.includes("E")?g.replace("E",".E"):g+"."),g};for(let p of u){let g=r.get(p),x=g.args;if(g.type==="CARTESIAN_POINT"||g.type==="DIRECTION"){let b=Ot(x),y=Al(b[1]);y.length===3&&(d.set(y[0],y[1],y[2]),g.type==="CARTESIAN_POINT"?d.applyMatrix4(c):d.applyMatrix3(h).normalize(),x=`${b[0]},(${m(d.x)},${m(d.y)},${m(d.z)})`)}x=x.replace(zx,(b,y,M)=>y||"#"+f.get(+M)),s(f.get(p),g.type==="COMPLEX"?x:`${g.type}(${x})`)}let _=e.solids.map(p=>r.get(p).type);return{solids:e.solids.map(p=>f.get(p)),ctx:o===1?null:f.get(e.ctx),kinds:_}}}var B=n=>document.querySelector(n),py=[],JA=B("#viewport"),Gt=new zh({antialias:!0,powerPreference:"high-performance"});Gt.setPixelRatio(Math.min(window.devicePixelRatio,2));Gt.setSize(window.innerWidth,window.innerHeight);Gt.localClippingEnabled=!0;JA.appendChild(Gt.domElement);var Tn=new Sa;Tn.background=new Be(1777446);sn.DEFAULT_UP.set(0,0,1);var Lt=new zn(40,window.innerWidth/window.innerHeight,.1,1e5);Lt.up.set(0,0,1);var it=new pr(-1,1,1,-1,-1e5,1e5);it.up.set(0,0,1);var ut=Lt;Lt.position.set(150,-200,120);Tn.add(new Na(16777215,4477030,1.6));var om=new Fa(16777215,1.6);om.position.set(.4,.6,1);Lt.add(om.clone());it.add(om.clone());Tn.add(Lt);Tn.add(it);var Dt=my(ut);function my(n,e){let t=new $h(n,Gt.domElement);return t.enableDamping=!0,t.dampingFactor=.12,t.rotateSpeed=.9,t.zoomSpeed=1.1,t.screenSpacePanning=!0,t.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},e&&t.target.copy(e),t.addEventListener("change",At),t.addEventListener("end",()=>{typeof Ui<"u"&&Ui&&Js&&(B("#sl-zoom").value=Math.round(Math.log(zy()/100)/Math.log(4)*100))}),t}var $u=new zi;Tn.add($u);var wt=null,Br=new zi;Tn.add(Br);var tm=!0;function At(){tm=!0}var gy=new Ba;function _y(){requestAnimationFrame(_y);let n=Math.min(gy.getDelta(),.1);if(typeof nr<"u"&&nr)return;Dt.autoRotate&&(Il+=2*Math.PI/60*Dt.autoRotateSpeed*n,Zs+=n,Cy()&&zr());let e=Dt.update(n);(tm||e)&&(tm=!1,vR(),Gt.render(Tn,ut))}_y();window.addEventListener("resize",()=>{Gt.setSize(window.innerWidth,window.innerHeight),Lt.aspect=window.innerWidth/window.innerHeight,Lt.updateProjectionMatrix(),Bl(),tf()});var X={parts:[],modelBox:new dt,modelCenter:new D,modelSize:1,selected:null,edges:!0,xray:!1,explode:0,section:{on:!1,axis:"z",t:.5,flip:!1},measuring:!1,measurePts:[]},Nl=new nn(new D(0,0,-1),0),Qo=null,jA=0,Cl=new Map;function QA(){return Qo||(Qo=new Worker("worker.js"),Qo.onmessage=n=>{let e=Cl.get(n.data.id);e&&(Cl.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data.result))},Qo.onerror=n=>{for(let e of Cl.values())e.reject(new Error("Worker: "+(n.message||"Fehler")));Cl.clear(),Qo=null}),Qo}var Jp=null;function eR(){return Jp||(Jp=new Promise((n,e)=>{let t=document.createElement("script");t.src="occt-import-js.js",t.onload=()=>window.occtimportjs({locateFile:i=>i}).then(n,e),t.onerror=()=>e(new Error("OpenCascade konnte nicht geladen werden")),document.head.appendChild(t)})),Jp}var qx=!1;async function xy(n,e,t){let i=e.slice(0);if(!qx)try{return await tR(n,e,t)}catch(a){if(!/Worker/.test(a.message))throw a;qx=!0}let s=await eR(),r=t==="fine"?5e-4:t==="coarse"?.004:.0015,o=s.ReadFile(n,new Uint8Array(i),{linearUnit:"millimeter",linearDeflectionType:"bounding_box_ratio",linearDeflection:r,angularDeflection:t==="fine"?.2:.5});if(!o||!o.success)throw new Error("Datei konnte nicht gelesen werden.");for(let a of o.meshes)a.attributes.position.array=new Float32Array(a.attributes.position.array),a.attributes.normal&&(a.attributes.normal.array=new Float32Array(a.attributes.normal.array)),a.index.array=new Uint32Array(a.index.array);return o}function tR(n,e,t){return new Promise((i,s)=>{let r=++jA;Cl.set(r,{resolve:i,reject:s}),QA().postMessage({id:r,format:n,buffer:e,quality:t},[e])})}function nR(n,e){let t=(n.split(".").pop()||"").toLowerCase();if(t==="step"||t==="stp")return"step";if(t==="iges"||t==="igs")return"iges";if(t==="brep"||t==="brp")return"brep";if(t==="stl")return"stl";let i=new TextDecoder().decode(e.slice(0,400));return i.includes("ISO-10303-21")?"step":i.includes("DBRep_DrawableShape")||i.includes("CASCADE Topology")?"brep":/^.{72}S\s*\d+\s*$/m.test(i)?"iges":/^\s*solid/.test(i)||e.length>84?"stl":null}async function ju(n,e,t){let i=t&&t.url?null:e.slice(0),s=new Uint8Array(e),r=nR(n,s);if(!r){st("Unbekanntes Dateiformat");return}On(),Fi(`Lade ${n} \u2026`);let o=performance.now();try{let a;if(Ss=null,r==="stl"){let c=new Xh().parse(e);a=[{name:n.replace(/\.[^.]+$/,""),geometry:c,color:null,faceColors:null}]}else{sf(`OpenCascade liest ${r.toUpperCase()} \u2026`);let c=B("#sel-quality").value,h=r==="step"&&new TextDecoder().decode(new Uint8Array(e,0,Math.min(800,e.byteLength))).includes("Jannis CAD Compiler export"),u=r==="step"?new TextDecoder().decode(s):null,f=await xy(r,e,c);a=yy(f,h),Ss=u?{text:u,brep:void 0}:null}if(!a.length)throw new Error("Keine Geometrie in der Datei gefunden.");iR(a),B("#file-name").textContent=n,Es(),B("#empty-state").hidden=!0,document.body.classList.remove("no-model"),Ys=!1,nm=50,setTimeout(()=>ff(),0),window.__applyChosenBg&&window.__applyChosenBg(),VR(n,i,t&&t.url?t.url:null);let l=((performance.now()-o)/1e3).toFixed(1);st(`${a.length} ${a.length===1?"Teil":"Teile"} geladen (${l} s)`),bR(n),Wn=n,BR(),aa()}catch(a){console.error(a),st("Fehler: "+a.message,4e3)}finally{Ts()}}function yy(n,e=!1){let t=[],i=(s,r,o)=>{let a=s.name||"";if(e&&(s.meshes||[]).length){let l=[],c=[],h=0,u=null;for(let d of s.meshes){let m=n.meshes[d],_=new Ct;_.setAttribute("position",new ot(m.attributes.position.array,3)),_.setIndex(new ot(m.index.array,1)),l.push(_),u=u||m.color||null;for(let p of m.brep_faces||[])c.push({first:p.first+h,last:p.last+h,color:null});h+=m.index.array.length/3}let f=l.length===1?l[0]:$d(l);t.push({name:a||r||`Teil ${t.length+1}`,path:o,geometry:qp(f,c),color:u,faceColors:null,brepFaces:c})}for(let l of e?[]:s.meshes||[]){let c=n.meshes[l],h=new Ct;h.setAttribute("position",new ot(c.attributes.position.array,3)),c.attributes.normal&&h.setAttribute("normal",new ot(c.attributes.normal.array,3)),h.setIndex(new ot(c.index.array,1)),c.attributes.normal||h.computeVertexNormals(),t.push({name:c.name||a||r||`Teil ${t.length+1}`,path:o,geometry:h,color:c.color||null,faceColors:c.brep_faces&&c.brep_faces.some(u=>u.color)?c.brep_faces:null,brepFaces:c.brep_faces||null})}for(let l of s.children||[])i(l,l.name||r,l.name?o.concat([l.name]):o)};return i(n.root,n.root.name,n.root.name?[n.root.name]:[]),t}var Yx=[9413567,13215339,8369050,11898815,12554127,9420735,10724259];function Zx(n){return new Pa({color:n,metalness:.05,roughness:.55,side:Jt,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function iR(n){vy(),n.forEach((e,t)=>{let i=e.color?new Be(e.color[0],e.color[1],e.color[2]):new Be(Yx[t%Yx.length]),s=Zx(i),r=e.geometry;if(e.faceColors){let l=[s],c=new Map;for(let h of e.faceColors){let u=0;if(h.color){let f=h.color.join(",");c.has(f)||(c.set(f,l.length),l.push(Zx(new Be(h.color[0],h.color[1],h.color[2])))),u=c.get(f)}r.addGroup(h.first*3,(h.last-h.first+1)*3,u)}s=l}r.computeBoundingBox();let o=new Xn(r,s);o.userData.partIndex=t,$u.add(o);let a=r.boundingBox.getCenter(new D);X.parts.push({id:"p"+t,path:e.path||[],mesh:o,name:e.name,color:i.clone(),origColor:i.clone(),visible:!0,transparent:!1,center:a,edges:null,brepFaces:e.brepFaces||null})}),X.modelBox.setFromObject($u),X.modelBox.getCenter(X.modelCenter),X.modelSize=Math.max(X.modelBox.getSize(new D).length(),.001),rR(),lR(),Ol(),oa(),ri(),$r(),cm("iso"),X.edges&&Qu()}function sR(n){let e=Math.max(n,.001)/20,t=Math.pow(10,Math.floor(Math.log10(e)));for(let i of[1,2,5,10])if(i*t>=e*.999)return i*t;return 10*t}function rR(){let n=X.modelBox.getSize(new D),e=Math.max(n.x,n.y),t=sR(e),i=Math.max(2,Math.ceil(e*2/t/2)*2);wt=new ka(i*t,i,3818064,2764858),wt.rotation.x=Math.PI/2,wt.position.set(X.modelCenter.x,X.modelCenter.y,X.modelBox.min.z-.01),wt.visible=B("#tg-grid").checked,document.body.classList.contains("light-bg")&&(wt.material.color=new Be(13883615)),Tn.add(wt);let s=`${t.toLocaleString("de-DE")} mm`;B("#grid-step").textContent=`(${s})`,B("#grid-badge").textContent=`Raster ${s}`,Fl()}function Fl(){B("#grid-badge").hidden=!(wt&&wt.visible)}function vy(){try{Ms.length=0,_i="rep"}catch{}Fn(null),fm();for(let n of X.parts)n.mesh.geometry.dispose(),(Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]).forEach(e=>e.dispose()),n.edges&&(n.edges.geometry.dispose(),n.edges.material.dispose()),n.origGeometry&&n.origGeometry!==n.mesh.geometry&&n.origGeometry.dispose(),n.repGeometry&&n.repGeometry!==n.mesh.geometry&&n.repGeometry.dispose();$u.clear(),X.parts=[],ER.clear(),wt&&(Tn.remove(wt),wt.geometry.dispose(),wt=null),B("#grid-step").textContent="",Fl(),B("#sl-explode2").value=0,X.explode=0,X.tree=null,X.units=[]}var Kx=0;function Qu(){let n=++Kx,e=0,t=()=>{if(n!==Kx)return;let i=performance.now()+25;for(;e<X.parts.length&&performance.now()<i;){let s=X.parts[e++];if(!s.edges){let r=new Aa(s.mesh.geometry,28),o=new Hi({color:1053722,transparent:!0,opacity:.75});s.edges=new Fs(r,o),s.edges.raycast=()=>{},s.mesh.add(s.edges),Di(s)}s.edges.visible=X.edges}At(),e<X.parts.length&&setTimeout(t,0)};t()}function Sy(n){return Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]}function Di(n){let e=X.section.on?[Nl]:[],t=X.xray||n.transparent;for(let i of Sy(n))i.transparent=t,i.opacity=t?.28:1,i.depthWrite=!t,i.emissive.setHex(Pl.has(n)?2056104:0),i.clippingPlanes=e,i.needsUpdate=!0;n.edges&&(n.edges.material.clippingPlanes=e,n.edges.material.color.setHex(Pl.has(n)?5088255:1053722),n.edges.visible=X.edges,n.edges.material.opacity=t?.3:.75),n.mesh.visible=n.visible,n.mesh.renderOrder=t?1:0}function Ol(){X.parts.forEach(Di),At()}var Pl=new Set;function Ni(n){return n?n.mesh?[n]:n.all:[]}function Fn(n){let e=[...Pl];X.selected=n,Pl=new Set(Ni(n));for(let t of e)Di(t);for(let t of Pl)Di(t);B("#selection-chip").hidden=!n||X.measuring,n&&(B("#selection-name").textContent=n.mesh?n.name:`${n.name} (${n.all.length} Teile)`),ef(),document.querySelectorAll("#parts-list [data-key]").forEach(t=>t.classList.toggle("sel",!!n&&t.dataset.key===n.id)),At()}function My(n){if(!n||!X.units)return[];if(X.units.includes(n))return[n];let e=new Set(Ni(n));return X.units.filter(t=>Ni(t).every(i=>e.has(i)))}function ef(){let n=document.getElementById("sel-move");if(!n)return;let e=My(X.selected),t=e.length>0&&e.every(i=>i.animate&&i.explodeMode!=="fixed");n.textContent=t?"Bewegung: an":"Bewegung: aus",n.classList.toggle("on",t)}function ra(n){let e=new dt;for(let t of n)e.expandByObject(t.mesh);return e}var by=0;function jp(n,e){return{id:"n"+ ++by,name:n,parent:e,children:[],parts:[],all:[],open:!1,explodeMode:"auto"}}function oR(n){return(n||"").trim().split(/\s+/)[0].toLowerCase()}function aR(n){let e=n.map(i=>i.trim().split(/\s+/)),t=[];for(let i=0;i<e[0].length&&e.every(s=>s[i]===e[0][i]);i++)t.push(e[0][i]);return t.join(" ")||n[0]}function lR(){by=0;let n=jp("",null);for(let r of X.parts){let o=n;for(let a of r.path){let l=o.children.find(c=>c.name===a);l||(l=jp(a,o),o.children.push(l)),o=l}o.parts.push(r)}let e=r=>{r.children.forEach(e);let o=[];for(let a of r.children)!a.children.length&&a.parts.length===1?r.parts.push(a.parts[0]):o.push(a);r.children=o};e(n);let t=r=>{if(r.children.forEach(t),r.parts.length<3)return;let o=new Map;for(let l of r.parts){let c=oR(l.name);o.has(c)||o.set(c,[]),o.get(c).push(l)}if(o.size===1&&!r.children.length)return;let a=[];for(let l of o.values())if(l.length>=2){let c=jp(aR(l.map(h=>h.name)),r);c.parts=l,c.prefix=!0,r.children.push(c)}else a.push(l[0]);r.parts=a};for(t(n);!n.parts.length&&n.children.length===1;)n=n.children[0];n.parent=null;let i=r=>{r.all=r.parts.slice();for(let o of r.children)o.parent=r===n?null:r,i(o),r.all.push(...o.all)};i(n),X.tree=n;for(let r of X.parts)r.center=r.mesh.geometry.boundingBox.getCenter(new D);let s=r=>{let o=r!==n&&!r.children.length&&r.parts.every(a=>a.name===r.name);if(r.prefix||o){r.isUnit=!0,r.center=ra(r.all).getCenter(new D);return}r.children.forEach(s)};s(n),am()}function am(){X.units=[];let n=e=>{if(e.isUnit){if(e.split)for(let t of e.all)t.unit=t,t.explodeMode||(t.explodeMode=e.explodeMode||"auto"),t.animate===void 0&&(t.animate=!!e.animate),X.units.push(t);else X.units.push(e),e.all.forEach(t=>t.unit=e);return}for(let t of e.parts)t.unit=t,t.explodeMode=t.explodeMode||"auto",X.units.push(t);e.children.forEach(n)};n(X.tree)}function wy(){let n=[],e=t=>{n.push(t),t.children.forEach(e)};return X.tree&&e(X.tree),n}function cR(n){let e=[],t=n.mesh?hR(n):n.parent;for(;t&&t!==X.tree;)e.push(t),t=t.parent;return e}function hR(n){let e=t=>{if(t.parts.includes(n))return t;for(let i of t.children){let s=e(i);if(s)return s}return null};return e(X.tree)}var Jx=[["#4da3ff","Hellblau"],["#2f6fd6","Blau"],["#8fa3bf","Graublau"],["#2bb673","Gr\xFCn"],["#7fb39a","Mint"],["#f2c94c","Gelb"],["#c9a66b","Sand"],["#f2994a","Orange"],["#eb5757","Rot"],["#bf8f8f","Altrosa"],["#b58fbf","Flieder"],["#9b51e0","Lila"],["#f5f5f5","Wei\xDF"],["#a3a3a3","Grau"],["#4f4f4f","Anthrazit"],["#1c1c1c","Schwarz"]];function uR(n){let e=[...new Set(n.map(o=>"#"+o.color.getHexString()))],i=n.every(o=>o.color.equals(o.origColor))?"orig":e.length===1?e[0]:"mixed",s=Jx.some(([o])=>o===i);return{html:['<option value="orig">Original aus Datei</option>'].concat(i==="mixed"?['<option value="mixed">Gemischt</option>']:[]).concat(Jx.map(([o,a])=>`<option value="${o}">${a}</option>`)).concat(i.startsWith("#")&&!s?[`<option value="${i}">Eigene (${i})</option>`]:[]).concat(['<option value="custom">Eigene Farbe \u2026</option>']).join(""),cur:i,swatch:e.length===1?e[0]:null}}function jx(n,e){for(let t of n)pm(t,e==="orig"?"#"+t.origColor.getHexString():e);wR()}function fR(n,e,t){let i=uR(t),s=t.some(a=>a.visible),r=t.every(a=>a.transparent),o=i.swatch?`background:${i.swatch}`:"background:conic-gradient(#eb5757,#f2c94c,#2bb673,#4da3ff,#9b51e0,#eb5757)";return{c:i,html:`
      <div class="prow"><span class="swatch" style="${o}"></span><span class="pname"></span>${e?`<span class="pcount">${e}</span>`:""}
        <button class="eye tr ${r?"on":""}" aria-label="Transparenz">${pR}</button>
        <button class="eye vis" aria-label="Sichtbarkeit">${s?dR:mR}</button></div>
      <div class="pcolor"><span>Farbe</span><select class="csel">${i.html}</select><input type="color" class="cpick" value="${i.swatch||"#888888"}"></div>`}}function Qx(n,e,t,i){let{c:s,html:r}=fR(e,i.mesh?0:t.length,t);n.insertAdjacentHTML("beforeend",r),n.querySelector(":scope > .prow .pname").textContent=e;let o=n.querySelector(":scope > .pcolor .csel");o.value=s.cur;let a=n.querySelector(":scope > .pcolor .cpick");o.onchange=()=>{if(o.value==="custom"){a.click(),o.value=s.cur;return}o.value!=="mixed"&&(jx(t,o.value),ri())},a.onchange=()=>{jx(t,a.value),ri()},n.querySelector(":scope > .prow .pname").onclick=()=>{Fn(i),tr(ra(t))},n.querySelector(":scope > .prow .tr").onclick=()=>{let l=!t.every(c=>c.transparent);t.forEach(c=>{c.transparent=l,Di(c)}),ri(),At()},n.querySelector(":scope > .prow .vis").onclick=()=>{let l=!t.some(c=>c.visible);t.forEach(c=>{c.visible=l,Di(c)}),ri(),Es(),At()}}function ri(){let n=B("#parts-list"),e=B("#sheet-parts").scrollTop;if(n.innerHTML="",!X.tree)return;let t=(i,s,r)=>{for(let o of i.children){let a=document.createElement("li");if(a.className="grp"+(o.all.some(l=>l.visible)?"":" off"),a.dataset.key=o.id,a.style.setProperty("--depth",r),a.insertAdjacentHTML("beforeend",`<button class="chev" aria-label="Aufklappen">${o.open?"\u25BE":"\u25B8"}</button>`),Qx(a,o.name,o.all,o),a.querySelector(".chev").onclick=()=>{o.open=!o.open,ri()},X.selected===o&&a.classList.add("sel"),s.appendChild(a),o.open){let l=document.createElement("ul");l.className="sub",a.appendChild(l),t(o,l,r+1)}}for(let o of i.parts){let a=document.createElement("li");a.className=(o.visible?"":"off")+(X.selected===o?" sel":""),a.dataset.key=o.id,Qx(a,o.name,[o],o),s.appendChild(a)}};t(X.tree,n,0),B("#sheet-parts").scrollTop=e}var dR='<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',pR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".35"/></svg>',mR='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2"/></svg>';function Xu(){let n=new dt;for(let e of X.parts)e.visible&&n.expandByObject(e.mesh);return n.isEmpty()?X.modelBox.clone():n}function lm(){let n=new dt;for(let e of X.parts)e.visible&&n.union(e.mesh.geometry.boundingBox);return n.isEmpty()?X.modelBox.clone():n}function Es(){if(!X.parts.length){B("#file-info").textContent="";return}let n=lm().getSize(new D),e=i=>(i>=100?i.toFixed(0):i.toFixed(1)).replace(".",","),t=X.parts.filter(i=>i.visible).length;B("#file-info").textContent=`${e(n.x)} \xD7 ${e(n.y)} \xD7 ${e(n.z)} mm \xB7 ${t}/${X.parts.length} Teile`}var Ey={iso:[1,-1.2,.9],front:[0,-1,1e-4],back:[0,1,1e-4],top:[0,-1e-4,1],bottom:[0,-1e-4,-1],left:[-1,0,1e-4],right:[1,0,1e-4]},qu=new D(...Ey.iso).normalize();function cm(n){if(n==="fit"){tr(Xu());return}qu=new D(...Ey[n]).normalize(),tr(Xu(),qu)}function tr(n,e){if(n.isEmpty())return;let t=n.getCenter(new D),i=Math.max(n.getSize(new D).length()/2,.5),s=e||ut.position.clone().sub(Dt.target).normalize(),r=Yn.degToRad(Lt.fov/2),o=Math.atan(Math.tan(r)*Lt.aspect),a=i/Math.sin(Math.min(r,o))*1.08;Lt.position.copy(t).addScaledVector(s,a),Lt.near=Math.max(a/1e3,.01),Lt.far=a*100,Lt.updateProjectionMatrix(),it.position.copy(Lt.position),it.zoom=1,kr=i*1.15/Math.min(1,window.innerWidth/window.innerHeight),Bl(),Dt.target.copy(t),ut.lookAt(t),Dt.update(),At()}var kr=100;function Bl(){let n=window.innerWidth/window.innerHeight,e=kr;it.left=-e*n,it.right=e*n,it.top=e,it.bottom=-e,it.updateProjectionMatrix()}function hm(n){let e=Dt.target.clone(),t=ut;if(ut=n?it:Lt,ut.position.copy(t.position),ut.quaternion.copy(t.quaternion),n)kr=t.position.distanceTo(e)*Math.tan(Yn.degToRad(Lt.fov/2)),it.zoom=1,Bl();else{let r=(it.top-it.bottom)/it.zoom/2/Math.tan(Yn.degToRad(Lt.fov/2));Lt.position.copy(e).addScaledVector(t.position.clone().sub(e).normalize(),r)}let i=Dt.autoRotate;Dt.dispose(),Dt=my(ut,e),Dt.autoRotate=i,Dt.autoRotateSpeed=Li,At()}var um=["x","y","z"];function Yu(n){return um.filter(e=>(n||"").includes(e)&&n!=="auto"&&n!=="fixed")}function Ty(){return X.explode/100*2.4*X.modelSize*.5}function Ay(){let n=X.units||[],e=n.filter(s=>s.explodeMode==="fixed"),t=e.length?ra(e.flatMap(Ni)).getCenter(new D):X.modelCenter,i=X.modelSize*.005;for(let s of n){let r=new D,o=s.center.clone().sub(t),a=s.explodeMode||"auto";if(a==="auto")o.length()<i&&o.set(0,0,1),r.copy(o.normalize());else if(a!=="fixed"){for(let l of Yu(a)){let c={x:0,y:1,z:2}[l],h=o.getComponent(c);r.setComponent(c,Math.abs(h)<i?1:Math.sign(h))}r.lengthSq()===0&&r.set(0,0,1),r.normalize()}s.dir=r}}var Ys=!1,nm=50,Il=0,Zs=0,es=4,En=0,Ll=1;try{es=+(localStorage.getItem("oscSpeed")||4),En=+(localStorage.getItem("oscHold")||0)}catch{}function Zu(){return 60/es}function Dl(){return Zu()+En}function gR(){return Math.max(Ty(),X.modelSize*.35)}function _R(n){let e=Dl()*Ll,t=En*Ll,i=Zu()*Ll,s=(n%e+e)%e;return s<t?0:.5-.5*Math.cos(2*Math.PI*(s-t)/i)}function xR(n){return n.paused?n.pausedS||0:_R(Zs)}function Ry(){return!Ys&&(X.units||[]).some(n=>n.animate&&n.explodeMode!=="fixed")}function Cy(){return(Ui||typeof nr<"u"&&nr)&&Ry()}function Wr(){Ay(),zr()}function zr(){(X.units||[]).some(i=>!i.dir)&&Ay();let n=Ty(),e=Cy(),t=gR();for(let i of X.units||[]){let s=i.dir.clone();e&&i.animate&&i.explodeMode!=="fixed"?s.multiplyScalar(t*xR(i)):s.multiplyScalar(n);for(let r of Ni(i))r.mesh.position.copy(s)}At()}function Py(n,e){for(let t of n)t.explodeMode=e,e==="fixed"&&(t.animate=!1);Wr(),$r(),ef()}function ey(n){let e=n.map(s=>s.explodeMode||"auto"),t=s=>{let r=e.filter(s).length;return r===e.length?"on":r?"part":""},i=(s,r,o)=>`<button class="chip ${o}" data-k="${s}">${r}</button>`;return`<div class="chips">${i("auto","Auto",t(s=>s==="auto"))}${um.map(s=>i(s,s.toUpperCase(),t(r=>Yu(r).includes(s)))).join("")}${i("fixed","Fixiert",t(s=>s==="fixed"))}</div>`}function ty(n,e){n.querySelectorAll(".chips .chip").forEach(t=>t.onclick=()=>{let i=t.dataset.k;if(i==="auto"||i==="fixed"){Py(e,i);return}let s=e.every(r=>Yu(r.explodeMode).includes(i));for(let r of e){let o=Yu(r.explodeMode);o=s?o.filter(a=>a!==i):[...new Set([...o,i])],r.explodeMode=o.length?um.filter(a=>o.includes(a)).join(""):"auto"}Wr(),$r()})}function ny(n,e){n.split=e;for(let t of n.all)t.dir=null;if(!e)for(let t of n.all)t.explodeMode=void 0,t.animate=void 0,t.paused=!1;am(),Wr(),$r()}function yR(n){return X.units.filter(e=>Ni(e).every(t=>n.all.includes(t)))}function $r(){let n=B("#explode-list");if(!n)return;let e=B("#sheet-explode").scrollTop;if(n.innerHTML="",!X.tree)return;let t=(r,o)=>{for(let a of r.children){if(a.isUnit){a.split?s(a,o):i(a,o);continue}let l=yR(a),c=document.createElement("li");if(c.className="grp",c.innerHTML=`<div class="prow"><button class="chev">${a.open?"\u25BE":"\u25B8"}</button><span class="pname"></span><span class="pcount">${l.length}</span></div>
        <div class="mrow"><span>Alle</span>${ey(l)}</div>`,c.querySelector(".pname").textContent=a.name,ty(c.querySelector(".mrow"),l),c.querySelector(".chev").onclick=()=>{a.open=!a.open,$r()},c.querySelector(".pname").onclick=()=>Fn(a),o.appendChild(c),a.open){let h=document.createElement("ul");h.className="sub",c.appendChild(h),t(a,h)}}for(let a of r.parts)i(a,o)},i=(r,o)=>{let a=document.createElement("li"),l=!r.mesh&&r.all.length>1,c=l?`<span class="pcount">${r.all.length} K\xF6rper</span>`:"";a.innerHTML=`<div class="prow"><span class="swatch" style="background:#${Ni(r)[0].color.getHexString()}"></span><span class="pname"></span>${c}
        ${l?'<button class="mini split">Trennen</button>':""}</div>
      <div class="mrow">${ey([r])}</div>
      <label class="anim-row"><input type="checkbox" class="anim" ${r.animate?"checked":""} ${r.explodeMode==="fixed"?"disabled":""}><span>Bewegung</span></label>`,a.querySelector(".pname").textContent=r.name,ty(a.querySelector(".mrow"),[r]),a.querySelector(".anim").onchange=h=>{r.animate=h.target.checked,r.paused=!1,r.animate&&(Ys=!1),zr(),ef(),ff()},l&&(a.querySelector(".split").onclick=()=>ny(r,!0)),a.querySelector(".pname").onclick=()=>Fn(r),o.appendChild(a)},s=(r,o)=>{let a=document.createElement("li");a.className="grp",a.innerHTML='<div class="prow"><span class="pname"></span><span class="pcount">getrennt</span><button class="mini join">Verbinden</button></div>',a.querySelector(".pname").textContent=r.name,a.querySelector(".join").onclick=()=>ny(r,!1),a.querySelector(".pname").onclick=()=>Fn(r);let l=document.createElement("ul");l.className="sub",a.appendChild(l);for(let c of r.all)i(c,l);o.appendChild(a)};t(X.tree,n),B("#sheet-explode").scrollTop=e}B("#sl-explode2").oninput=n=>{X.explode=+n.target.value,Wr()};B("#explode-reset").onclick=()=>Py(X.units,"auto");function oa(){let n=X.section,e=X.modelBox,t={x:0,y:1,z:2}[n.axis],i=new D;i.setComponent(t,n.flip?1:-1);let s=e.min.getComponent(t),r=e.max.getComponent(t),o=s+(r-s)*n.t;Nl.normal.copy(i),Nl.constant=n.flip?-o:o;let a=l=>l.toFixed(1).replace(".",",");B("#section-pos-label").textContent=`${n.axis.toUpperCase()} = ${a(o)} mm`,Ol()}var iy=new Oa;function sy(n,e){let t=Gt.domElement.getBoundingClientRect(),i=new Re((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);iy.setFromCamera(i,ut);let s=iy.intersectObjects(X.parts.filter(r=>r.visible).map(r=>r.mesh),!1);for(let r of s)if(!(X.section.on&&Nl.distanceToPoint(r.point)<0))return r;return null}function vR(){if(Br.children.length)for(let n of Br.children){if(!n.isMesh)continue;let e=ut.isPerspectiveCamera?ut.position.distanceTo(n.position)*.012:(ut.top-ut.bottom)/ut.zoom*.006;n.scale.setScalar(e)}}function fm(){X.measurePts=[],Br.children.slice().forEach(n=>{n.geometry.dispose(),n.material.dispose(),Br.remove(n)}),At()}function SR(n){X.measurePts.length>=2&&fm(),X.measurePts.push(n.clone());let e=new Xn(new Ca(1,16,12),new fr({color:16763955,depthTest:!1}));if(e.renderOrder=10,e.position.copy(n),Br.add(e),X.measurePts.length===2){let[t,i]=X.measurePts,s=new xo(new Ct().setFromPoints([t,i]),new Hi({color:16763955,depthTest:!1}));s.renderOrder=10,Br.add(s);let r=i.clone().sub(t),o=a=>Math.abs(a).toFixed(2).replace(".",",");B("#measure-chip").innerHTML=`Abstand <b>${o(r.length())} mm</b><br>\u0394X ${o(r.x)} \xB7 \u0394Y ${o(r.y)} \xB7 \u0394Z ${o(r.z)}`}else B("#measure-chip").innerHTML="Zweiten Punkt antippen";At()}function dm(n){X.measuring=n,B("#btn-measure").classList.toggle("on",n),B("#measure-chip").hidden=!n,B("#measure-chip").innerHTML="Ersten Punkt auf dem Modell antippen",n?Fn(null):fm(),B("#selection-chip").hidden=!0}var wn=null,Qp=0;Gt.domElement.addEventListener("pointerdown",n=>{if(!n.isPrimary){wn=null;return}wn={x:n.clientX,y:n.clientY,t:performance.now(),multi:!1,fromShow:Ui}});Gt.domElement.addEventListener("pointerdown",n=>{!n.isPrimary&&wn&&(wn.multi=!0)});Gt.domElement.addEventListener("pointerup",n=>{if(wn&&n.isPrimary&&!wn.multi&&wn.fromShow&&Ui){let a=Math.hypot(n.clientX-wn.x,n.clientY-wn.y);if(wn=null,a>10)return;let l=sy(n.clientX,n.clientY),c=l?X.parts[l.object.userData.partIndex]:null;Fn(c?c.unit||c:null);return}if(!wn||!n.isPrimary||wn.multi||wn.fromShow)return;let e=Math.hypot(n.clientX-wn.x,n.clientY-wn.y),t=performance.now()-wn.t;if(wn=null,e>10||t>400)return;let i=performance.now(),s=sy(n.clientX,n.clientY);if(X.measuring){s&&SR(s.point);return}if(i-Qp<320){if(Qp=0,s){let a=X.parts[s.object.userData.partIndex];tr(ra(Ni(a.unit||a)))}else tr(Xu());return}if(Qp=i,!s){Fn(null);return}let r=X.parts[s.object.userData.partIndex],o=r.unit||r;Fn(X.selected===o&&o!==r?r:o)});var Nn=null;function Hr(n){if(Nn===n){On();return}On(),Nn=n,B(`#sheet-${n}`).hidden=!1,B("#sheet-backdrop").hidden=!1,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.toggle("on",e.dataset.sheet===n)),requestAnimationFrame(tf)}function tf(){let n=Nn?B(`#sheet-${Nn}`):null,e=window.innerWidth,t=window.innerHeight,i=n?n.offsetHeight:0,s=70;if(n&&e>=900&&document.body.classList.contains("web")){let o=n.offsetWidth+24;for(let a of[Lt,it])a.setViewOffset(e,t,-o/2,0,e,t),a.updateProjectionMatrix();At();return}let r=Math.max(t-i-s,t*.25);for(let o of[Lt,it]){if(i>0){let a=Math.min(1,Math.max(r/Math.min(e,t)*.95,.3)),l=e*a,c=t*a,h=s+r/2;o.setViewOffset(l,c,(l-e)/2,c/2-h,e,t)}else o.clearViewOffset();o.updateProjectionMatrix()}At()}function On(){let n=Nn;Nn=null,n&&requestAnimationFrame(tf),document.querySelectorAll(".sheet").forEach(e=>e.hidden=!0),B("#sheet-backdrop").hidden=!0,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.remove("on"))}B("#sheet-backdrop").addEventListener("click",On);document.querySelectorAll(".sheet").forEach(n=>{let e=null;n.addEventListener("touchstart",t=>{e=n.scrollTop<=0?t.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",t=>{if(e===null)return;let i=t.touches[0].clientY-e;i>0&&(n.style.transform=`translateY(${i}px)`)},{passive:!0}),n.addEventListener("touchend",t=>{if(e===null)return;let i=t.changedTouches[0].clientY-e;n.style.transform="",i>80&&On(),e=null})});document.querySelectorAll("#bottombar button").forEach(n=>n.addEventListener("click",()=>{if(n.dataset.sheet){if(n.dataset.sheet!=="parts"&&n.dataset.sheet!=="view"&&!X.parts.length){st("Zuerst eine Datei \xF6ffnen");return}if(n.dataset.sheet==="video"&&$y(),Hr(n.dataset.sheet),Nn==="compiler"||Nn==="print")for(let e of X.parts)wm(e,Nn==="compiler"?"ruleMarks":"formMarks");n.dataset.sheet==="compiler"&&Nn==="compiler"&&YR(),n.dataset.sheet==="print"&&Nn==="print"&&Or()}else if(n.dataset.action==="open"){if(Nn==="open"){On();return}zl(),Hr("open")}else if(n.dataset.action==="measure"){if(On(),!X.parts.length){st("Zuerst eine Datei \xF6ffnen");return}dm(!X.measuring)}}));function Iy(){B("#file-input").value="",B("#file-input").click()}B("#btn-open-empty").onclick=Iy;B("#btn-open-file").onclick=()=>{On(),Iy()};B("#btn-open-examples").onclick=()=>Hr("examples");B("#file-input").addEventListener("change",async n=>{let e=n.target.files[0];if(!e)return;Fi(`Lese ${e.name} \u2026`);let t=await e.arrayBuffer();ju(e.name,t)});document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>cm(n.dataset.view));B("#tg-edges").onchange=n=>{X.edges=n.target.checked,X.edges?Qu():Ol()};B("#tg-xray").onchange=n=>{X.xray=n.target.checked,Ol()};B("#tg-ortho").onchange=n=>hm(n.target.checked);B("#tg-grid").onchange=n=>{wt&&(wt.visible=n.target.checked),Fl(),At()};B("#tg-section").onchange=n=>{X.section.on=n.target.checked,oa()};document.querySelectorAll("#section-axis button").forEach(n=>n.onclick=()=>{document.querySelectorAll("#section-axis button").forEach(e=>e.classList.toggle("on",e===n)),X.section.axis=n.dataset.axis,X.section.on||(X.section.on=!0,B("#tg-section").checked=!0),oa()});B("#sl-section").oninput=n=>{X.section.t=+n.target.value/1e3,X.section.on||(X.section.on=!0,B("#tg-section").checked=!0),oa()};B("#tg-section-flip").onchange=n=>{X.section.flip=n.target.checked,oa()};B("#sel-close").onclick=()=>Fn(null);B("#sel-hide").onclick=()=>{let n=Ni(X.selected);n.length&&(Fn(null),n.forEach(e=>{e.visible=!1,Di(e)}),ri(),Es(),At())};B("#sel-isolate").onclick=()=>{let n=Ni(X.selected);if(!n.length)return;let e=new Set(n);X.parts.forEach(t=>{t.visible=e.has(t),Di(t)}),ri(),Es(),tr(ra(n))};B("#sel-move").onclick=()=>{let n=My(X.selected);if(!n.length)return;let e=!n.every(t=>t.animate&&t.explodeMode!=="fixed");for(let t of n)t.animate=e,t.paused=!1,e&&t.explodeMode==="fixed"&&(t.explodeMode="auto");Wr(),$r(),ef(),e&&!Ui&&st("Bewegung l\xE4uft in der Drehansicht")};B("#sel-transp").onclick=()=>{let n=Ni(X.selected);if(!n.length)return;let e=!n.every(t=>t.transparent);n.forEach(t=>{t.transparent=e,Di(t)}),ri(),At()};B("#sel-color").onclick=()=>{let n=X.selected;if(!n)return;cR(n).forEach(t=>t.open=!0),ri(),Nn!=="parts"&&Hr("parts");let e=document.querySelector(`#parts-list [data-key="${n.id}"]`);e&&e.scrollIntoView({block:"center"})};B("#parts-show-all").onclick=()=>{X.parts.forEach(n=>{n.visible=!0,Di(n)}),ri(),Es(),At()};var MR=B("#examples-list");for(let n of py){let e=document.createElement("li");e.innerHTML='<span class="pname"></span><span class="meta"></span>',e.querySelector(".pname").textContent=n.title,e.querySelector(".meta").textContent=n.file.split(".").pop().toUpperCase(),e.onclick=()=>nf("examples/"+encodeURIComponent(n.file),n.file,!0),MR.appendChild(e)}B("#btn-examples-empty").onclick=()=>Hr("examples");py.length||(B("#btn-examples-empty").hidden=!0,B("#btn-open-examples").hidden=!0);async function nf(n,e,t){On(),Fi(`Lade ${e} \u2026`);try{let i=await fetch(n);if(!i.ok)throw new Error("HTTP "+i.status);await ju(e,await i.arrayBuffer(),t?{url:n}:null)}catch(i){Ts(),st("Konnte Datei nicht laden: "+i.message,4e3)}}function Fi(n){B("#loading").hidden=!1,sf(n)}function sf(n){B("#loading-text").textContent=n}function Ts(){B("#loading").hidden=!0}var ry=0;function st(n,e=2200){let t=B("#toast");t.textContent=n,t.hidden=!1,clearTimeout(ry),ry=setTimeout(()=>t.hidden=!0,e)}window.openIntentFile=n=>nf("/__intent?ts="+Date.now(),n||"Datei");window.handleBack=()=>Nn?(On(),!0):X.measuring?(dm(!1),!0):X.selected?(Fn(null),!0):!1;if(window.AndroidBridge&&window.AndroidBridge.pendingFileName){let n=window.AndroidBridge.pendingFileName();n&&window.openIntentFile(n)}var Ly=!!window.AndroidBridge;document.body.classList.toggle("web",!Ly);Ly||(window.addEventListener("dragover",n=>{n.preventDefault(),document.body.classList.add("drop")}),window.addEventListener("dragleave",n=>{n.relatedTarget||document.body.classList.remove("drop")}),window.addEventListener("drop",async n=>{n.preventDefault(),document.body.classList.remove("drop");let e=n.dataTransfer.files&&n.dataTransfer.files[0];e&&(On(),Fi(`Lese ${e.name} \u2026`),ju(e.name,await e.arrayBuffer()))}),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.target.closest("input,select,textarea")&&window.handleBack()}),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude|claudeusercontent/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__cad={state:X,loadUrl:nf,setView:cm};var Wn="",Ss=null;function Dy(n){return"colors:"+n}function bR(n){try{let e=JSON.parse(localStorage.getItem(Dy(n))||"null");if(!e)return;for(let t of X.parts)e[t.name]&&pm(t,e[t.name]);ri()}catch{}}function wR(){if(!Wn)return;let n={};for(let e of X.parts)e.color.equals(e.origColor)||(n[e.name]="#"+e.color.getHexString());try{localStorage.setItem(Dy(Wn),JSON.stringify(n))}catch{}}function pm(n,e){n.color.set(e);for(let t of Sy(n))t.color.set(e);At()}var ER=new Map,rt={material:"pla",printer:"a1",infill:15,showOverhang:!1,ruleProfile:"loose",ruleValues:null,showRules:!0};try{Object.assign(rt,JSON.parse(localStorage.getItem("printSettings")||"{}"))}catch{}function TR(){let n=B("#pr-material"),e=B("#pr-printer"),t=B("#pr-infill");n.innerHTML=yl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),e.innerHTML=vl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),t.innerHTML=hx.map(s=>`<option value="${s}">${s} %${s===100?" (massiv)":""}</option>`).join(""),n.value=rt.material,e.value=rt.printer,t.value=String(rt.infill),B("#tg-overhang").checked=!!rt.showOverhang;let i=()=>{rt.material=n.value,rt.printer=e.value,rt.infill=+t.value;let s=yl.find(o=>o.id===rt.material),r=vl.find(o=>o.id===rt.printer);if(s.tech!==r.tech){let o=vl.find(a=>a.tech===s.tech);rt.printer=o.id,e.value=o.id,st(`Drucker auf ${o.name} umgestellt (passend zu ${s.name})`)}B("#pr-infill-row").hidden=s.tech==="sla";try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}Or()};n.onchange=e.onchange=t.onchange=i,B("#tg-overhang").onchange=s=>{rt.showOverhang=s.target.checked;try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}mm()},B("#pr-infill-row").hidden=yl.find(s=>s.id===rt.material).tech==="sla",im()}function Ku(){return{...Lr[rt.ruleProfile]||Lr.loose,...rt.ruleValues||{}}}function Vu(){try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}}function im(){let n=B("#pr-rules");n.innerHTML=Object.entries(Lr).map(([t,i])=>`<option value="${t}">${i.name}</option>`).join(""),n.value=rt.ruleProfile in Lr?rt.ruleProfile:"loose",B("#tg-rules").checked=rt.showRules!==!1;let e=Ku();B("#pr-rule-fields").innerHTML=Sx.map(([t,i,s,r])=>`<div class="toggle-row"><span>${i}</span><span><input type="number" min="0" step="${r}" data-k="${t}" value="${e[t]}"> ${s}</span></div>`).join(""),B("#pr-rule-fields").querySelectorAll("input").forEach(t=>t.onchange=()=>{let i=parseFloat(t.value.replace(",","."));if(!isFinite(i)||i<0){t.value=Ku()[t.dataset.k];return}rt.ruleValues={...rt.ruleValues||{},[t.dataset.k]:i},Vu(),Or()}),n.onchange=()=>{rt.ruleProfile=n.value,rt.ruleValues=null,Vu(),im(),Or()},B("#pr-rules-reset").onclick=()=>{rt.ruleValues=null,Vu(),im(),Or()},B("#tg-rules").onchange=t=>{rt.showRules=t.target.checked,Vu(),mm()}}TR();var em=0;function Or(){if(!X.parts.length)return;let n=++em,e=yl.find(l=>l.id===rt.material),t=vl.find(l=>l.id===rt.printer),i=e.id+"|"+t.id,s=As(),r=[];B("#pr-parts").innerHTML='<li class="pr-wait">Analysiere Teile \u2026</li>',B("#pr-total").innerHTML="";let o=0,a=()=>{if(n!==em)return;let l=performance.now();for(;o<s.length&&performance.now()-l<40;){let f=s[o++],d=f.print&&f.print.key===i?f.print:null;if(!d){try{d=ux(f.mesh.geometry,e,t)}catch(m){console.error(m),d=null}d&&(d.key=i,f.print=d)}d&&r.push({p:f,r:d})}if(B("#pr-parts").firstChild&&(B("#pr-parts").firstChild.textContent=`Analysiere Teile \u2026 ${o}/${s.length}`),o<s.length){setTimeout(a,0);return}let c=Ku(),h=JSON.stringify(c),u=Hu(r);for(let{p:f,r:d}of r){if(e.tech!=="fdm"||u.get(f)!=="printed"){d.rules=null,d.rulesKey=null;continue}if(d.rulesKey!==h){try{d.rules=Mx(f.mesh.geometry,f.brepFaces,d.thickness,c)}catch(m){console.error(m),d.rules=null}d.rulesKey=h}}Un={results:r,mat:e,printer:t,interference:null,shown:s,prof:c},AR(r,e,t),mm(),setTimeout(()=>{n===em&&RR(r)},0)};setTimeout(a,30)}var oy={ok:{cls:"ok",text:"Gut druckbar"},warn:{cls:"warn",text:"Druckbar mit Einschr\xE4nkungen"},bad:{cls:"bad",text:"Problematisch"}};function AR(n,e,t){let s=lm().getSize(new D),r=0,o=0,a=0;for(let{r:m}of n){r+=m.facts.volume;let _=Sl(m.facts,e,rt.infill);o+=_.grams,a+=_.solid}let l=m=>{let _=[m.level,m.rules?m.rules.level:"ok"];return _.includes("bad")?"bad":_.includes("warn")?"warn":"ok"},c=n.some(m=>l(m.r)==="bad")?"bad":n.some(m=>l(m.r)==="warn")?"warn":"ok",h=n.reduce((m,_)=>m+(_.r.rules?_.r.rules.findings.filter(p=>p.level!=="ok").length:0),0),u=n.reduce((m,_)=>m+(_.r.rules?_.r.rules.findings.filter(p=>p.level==="ok"&&!p.more).length:0),0),f=e.tech==="sla"?"massiv (Resin)":`${rt.infill} % Infill, 3 W\xE4nde`;B("#pr-total").innerHTML=`
    <div class="pr-badge ${oy[c].cls}">${oy[c].text}</div>
    <div class="pr-grid">
      <div><span>Au\xDFenma\xDFe</span><b>${qe(s.x)} \xD7 ${qe(s.y)} \xD7 ${qe(s.z)} mm</b></div>
      <div><span>Gewicht ca.</span><b>${qe(o,o<10?1:0)} g</b><small>${e.name}, ${f}</small></div>
      <div><span>Volumen</span><b>${qe(r/1e3,2)} cm\xB3</b><small>massiv w\xE4ren es ${qe(a,a<10?1:0)} g</small></div>
      <div><span>Teile</span><b>${n.length}</b><small>${t.name}</small></div>
    </div>
    <p class="hint">${e.note}</p>${e.tech==="fdm"?`<p class="hint">Regelwerk (${Ku().name}): ${h?`${h} Stelle(n) zu \xE4ndern`:"keine Pflicht\xE4nderungen"}${u?`, ${u} Hinweis(e) (Innenecken, Schrift, Gewinde)`:""}.</p>`:'<p class="hint">Regelwerk gilt nur f\xFCr FDM-Druck.</p>'}${Zy()}`;let d=B("#pr-parts");d.innerHTML="";for(let{p:m,r:_}of n){let p=Sl(_.facts,e,rt.infill),g=document.createElement("li");g.innerHTML=`
      <div class="pr-head"><span class="swatch" style="background:#${m.color.getHexString()}"></span><span class="pname"></span><span class="pr-dot ${l(_)}"></span></div>
      <div class="pr-facts">${qe(_.size.x)} \xD7 ${qe(_.size.y)} \xD7 ${qe(_.size.z)} mm \xB7 ${qe(p.grams,p.grams<10?1:0)} g \xB7 Wand min. ${qe(_.thickness.p05,1)} mm</div>
      <ul class="pr-issues"></ul>`,g.querySelector(".pname").textContent=m.name;let x=g.querySelector(".pr-issues"),b=_.issues.length?_.issues:[{level:"ok",text:"Keine Probleme gefunden."}];for(let y of b.concat(_.rules?_.rules.findings.map(M=>({...M,rule:!0})):[])){let M=document.createElement("li");M.className=y.level+(y.rule?" rule":""),M.textContent=y.text,x.appendChild(M)}g.querySelector(".pr-head").onclick=()=>{Fn(m)},d.appendChild(g)}}function mm(){for(let n of X.parts){wm(n,"ruleMarks");let e=n.print&&n.print.rules;rt.showRules!==!1&&e&&e.seg.length&&n.visible&&(n.ruleMarks=Ky(n,e.seg,16749824))}for(let n of X.parts){if(n.overhang&&(n.mesh.remove(n.overhang),n.overhang.geometry.dispose(),n.overhang.material.dispose(),n.overhang=null),!rt.showOverhang||!n.print||!n.visible)continue;let e=n.print.overhangMask,t=n.mesh.geometry,i=t.index.array,s=[];for(let a=0;a<e.length;a++)e[a]&&s.push(i[a*3],i[a*3+1],i[a*3+2]);if(!s.length)continue;let r=new Ct;r.setAttribute("position",t.attributes.position),r.setIndex(s);let o=new fr({color:16726832,side:Jt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,clippingPlanes:X.section.on?[Nl]:[]});n.overhang=new Xn(r,o),n.overhang.raycast=()=>{},n.mesh.add(n.overhang)}At()}function RR(n){let e=B("#pr-geo");if(n.length<2){e.innerHTML="";return}let t=n.slice(0,40),i=[],s=0;for(let l=0;l<t.length;l++)for(let c=0;c<t.length;c++){if(l===c)continue;let h=t[l],u=t[c];if(!h.r.facts.box.intersectsBox(u.r.facts.box)||(c>l&&s++,u.r.facts.openEdges>0))continue;let f=fx(h.p.mesh.geometry,h.r.facts,u.p.mesh.geometry,300);f.share>.01&&i.push({a:h.p,b:u.p,share:f.share})}let r=new Map;for(let l of i){let c=[X.parts.indexOf(l.a),X.parts.indexOf(l.b)].sort((h,u)=>h-u).join("-");(!r.has(c)||r.get(c).share<l.share)&&r.set(c,l)}let o=[...r.values()];if(Un&&(Un.interference={pairsChecked:s,overlaps:o.map(l=>({a:l.a.name,b:l.b.name,surfaceShare:+l.share.toFixed(3)}))}),!o.length){e.innerHTML=`<div class="pr-geo-box ok">\u2713 Keine \xDCberschneidungen zwischen den Teilen (${s} Paare gepr\xFCft).</div>`;return}e.innerHTML='<div class="pr-geo-box warn"><b>Teile \xFCberschneiden sich:</b><ul></ul><small>Bei Steck-/Pressverbindungen evtl. gewollt, sonst Toleranz einplanen.</small></div>';let a=e.querySelector("ul");for(let l of o){let c=document.createElement("li");c.textContent=`${l.a.name} \u2194 ${l.b.name} (ca. ${Math.max(1,Math.round(l.share*100))} % der Oberfl\xE4che)`,c.onclick=()=>{Fn(l.a)},a.appendChild(c)}}var Ny="0.9.8",Un=null;function gm(){let{results:n,mat:e,printer:t,interference:i}=Un,s=new Map;for(let{p:r}of n){if(!r.compilerCheck)try{r.compilerCheck=vs(r.mesh.geometry,{tol:.01})}catch(o){console.error(o)}r.compilerCheck&&s.set(r,r.compilerCheck)}return Ox({results:n,mat:e,printer:t,ruleProfile:Un.prof,infill:rt.infill,interference:i,appVersion:Ny,sourceFile:Wn+(lf()?_i==="rep"?" (repariert, Compiler)":" (Original)":""),designBox:lm(),compilerResults:s})}var Ks=null;async function CR(){let n=Un&&(Un.shown.length!==As().length||Un.shown.some(t=>!t.visible));if(!Un||n){n&&Or(),st("Auswertung l\xE4uft noch \u2026");return}Fi("Erstelle Auswertung \u2026"),await new Promise(t=>setTimeout(t,30));let e;try{e=gm()}finally{Ts()}Ks={data:e,md:Bx(e),json:JSON.stringify(e,null,2)},B("#export-preview").textContent=Ks.md.slice(0,1500)+(Ks.md.length>1500?`
\u2026`:""),Hr("export")}var bs=()=>window.AndroidBridge;function Xr(){return(Wn||"modell").replace(/\.[^.]+$/,"")}B("#btn-export").onclick=CR;B("#ex-share").onclick=async()=>{let n=Ks.md;if(bs()&&bs().shareText){bs().shareText(`Druck-Auswertung ${Wn}`,n);return}if(navigator.share){try{await navigator.share({title:`Druck-Auswertung ${Wn}`,text:n})}catch{}return}Uy(n)};function Uy(n){if(bs()&&bs().copyText){bs().copyText(n),st("In die Zwischenablage kopiert");return}navigator.clipboard.writeText(n).then(()=>st("In die Zwischenablage kopiert"),()=>st("Kopieren nicht m\xF6glich"))}B("#ex-copy").onclick=()=>Uy(Ks.md);function _m(n,e,t){if(bs()&&bs().saveFile){bs().saveFile(n,e,t);return}Fy(n,new Blob([t],{type:e}))}var Gu;async function Fy(n,e){try{if(Gu===void 0&&(Gu=window.claude&&window.claude.use?await window.claude.use("downloads"):null),Gu){await Gu.save({filename:n,data:e}),st("Gespeichert: "+n);return}}catch(i){console.warn("downloads",i)}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}B("#ex-save-md").onclick=()=>_m(`${Xr()}_druck-auswertung.md`,"text/markdown",Ks.md);B("#ex-save-json").onclick=()=>_m(`${Xr()}_druck-auswertung.json`,"application/json",Ks.json);window.onNativeToast=n=>st(n);window.__cad.buildReportData=()=>gm();var ay=[["#1b1f26","Dunkel (Standard)"],["#000000","Schwarz"],["#2b3240","Schiefer"],["#5a6372","Mittelgrau"],["#c9ced6","Hellgrau"],["#ffffff","Wei\xDF"],["#1d2b44","Nachtblau"],["#e8f0fa","Hellblau"]];function Wu(n){Tn.background=new Be(n),Gt.domElement.style.background=n;let e=Tn.background.getHSL({h:0,s:0,l:0}).l>.5;wt&&(wt.material.color=new Be(e?13883615:2764858)),document.body.classList.toggle("light-bg",e);try{localStorage.setItem("background",n)}catch{}Vr(),At()}var xm="#1b1f26",ea=xm;function Oy(n){Tn.background=new Be(n),Gt.domElement.style.background=n;let e=Tn.background.getHSL({h:0,s:0,l:0}).l>.5;document.body.classList.toggle("light-bg",e),Vr(),At()}function ly(n,e,t){let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=(o,a)=>o>>a&255;return"#"+[16,8,0].map(o=>Math.round(r(i,o)*(1-t)+r(s,o)*t).toString(16).padStart(2,"0")).join("")}function Vr(){let n=window.AndroidBridge;if(!n||!n.setBars)return;if(!X.parts.length){n.setBars("","");return}let e="#"+Tn.background.getHexString(),t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-alpha"))||.62,i=document.body.classList.contains("show-mode"),s=i?e:ly(e,"#14171c",Math.min(1,t+.1)),r=i?e:ly(e,"#1e232b",Math.min(1,t+.15));n.setBars(s,r)}(()=>{let n=B("#sel-bg"),e="#1b1f26";try{e=localStorage.getItem("background")||e}catch{}let t=()=>{let i=ay.some(([s])=>s===e);n.innerHTML=ay.map(([s,r])=>`<option value="${s}">${r}</option>`).join("")+(i?"":`<option value="${e}">Eigene (${e})</option>`)+'<option value="custom">Eigene Farbe \u2026</option>',n.value=e};t(),ea=e,Oy(xm),n.onchange=()=>{if(n.value==="custom"){B("#bg-pick").value=e,B("#bg-pick").click(),n.value=e;return}e=n.value,ea=e,Wu(e)},B("#bg-pick").onchange=i=>{e=i.target.value,ea=e,t(),Wu(e)},window.__applyChosenBg=()=>{Tn.background.getHexString()!==ea.slice(1)?Wu(ea):Vr()}})();function rf(){let n=ut===it;B("#fab-ortho").innerHTML=n?IR:PR,B("#fab-ortho").setAttribute("aria-label",n?"Orthografisch (tippen f\xFCr Perspektive)":"Perspektive (tippen f\xFCr orthografisch)"),B("#tg-ortho").checked=n}var PR='<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10"/></svg><small>3D</small>',IR='<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z M5 12h14 M12 5v14"/></svg><small>2D</small>';function By(){X.parts.length&&(qu=new D(.61,-.61,.5).normalize(),tr(Xu(),qu))}B("#fab-center").onclick=By;B("#spin-center").onclick=()=>{By(),ym()};B("#fab-ortho").onclick=()=>{hm(ut!==it),rf()};B("#tg-ortho").addEventListener("change",rf);rf();var Ui=!1;function kl(n){Ui=n,document.body.classList.toggle("show-mode",n),On(),Fn(null);let e=window.AndroidBridge;Dt.autoRotate=n,Dt.autoRotateSpeed=Li,n?(ym(),ky(),Il=0,Zs=0,of()):(X.units||[]).forEach(t=>{t.paused=!1}),zr(),Vr(),!n&&document.body.classList.contains("clean")&&vm(!1),At()}B("#fab-spin").onclick=()=>{X.parts.length&&kl(!0)};var Li=2;try{Li=+(localStorage.getItem("spinSpeed")||2)}catch{}B("#sl-spin").value=Li;function of(){B("#v-spin").textContent=`${qe(60/Li,1)} s`,B("#v-osc").textContent=`${qe(60/es,1)} s`,B("#v-hold").textContent=`${qe(En,1)} s`,B("#v-zoom").textContent=`${Math.round(zy())} %`}B("#sl-spin").oninput=n=>{Li=+n.target.value,Dt.autoRotateSpeed=Li;try{localStorage.setItem("spinSpeed",String(Li))}catch{}of()};B("#sl-osc").value=es;B("#sl-hold").value=En;function af(n,e){let t=Dl(),i=(Zs%t+t)%t,s=i<En,r=s?En?i/En:0:(i-En)/Zu();es=n,En=e,Zs=s?r*En:En+r*Zu();try{localStorage.setItem("oscSpeed",String(es)),localStorage.setItem("oscHold",String(En))}catch{}of(),zr()}B("#sl-osc").oninput=n=>af(+n.target.value,En);B("#sl-hold").oninput=n=>af(es,+n.target.value);B("#spin-exit").onclick=()=>kl(!1);function LR(n){let e=Math.round(n/100*.92*255);return"#"+[e,e,e].map(t=>t.toString(16).padStart(2,"0")).join("")}B("#sl-grey2").oninput=n=>{B("#sl-grey").value=n.target.value,B("#sl-grey").oninput({target:B("#sl-grey")})};B("#sl-grey").oninput=n=>{B("#sl-grey2").value=n.target.value;let e=LR(+n.target.value);ea=e,Wu(e);let t=B("#sel-bg");[...t.options].some(i=>i.value===e)||t.insertAdjacentHTML("afterbegin",`<option value="${e}">Grau (${e})</option>`),t.value=e};function ky(){let n=Tn.background.getHSL({h:0,s:0,l:0}).l;B("#sl-grey").value=B("#sl-grey2").value=Math.round(Math.min(1,n/.92)*100)}ky();var Js=null;function ym(){Js={dist:Lt.position.distanceTo(Dt.target),zoom:it.zoom},B("#sl-zoom").value=0}function zy(){return Js?ut===it?it.zoom/Js.zoom*100:Js.dist/ut.position.distanceTo(Dt.target)*100:100}B("#sl-zoom").oninput=n=>{Js||ym();let e=Math.pow(4,+n.target.value/100);if(ut===it)it.zoom=Js.zoom*e,it.updateProjectionMatrix();else{let t=ut.position.clone().sub(Dt.target).normalize();ut.position.copy(Dt.target).addScaledVector(t,Js.dist/e)}Dt.update(),At(),of()};var cy=!0;function vm(n){document.body.classList.toggle("clean",n),Vr(),wt&&(n?(cy=wt.visible,wt.visible=!1):wt.visible=cy&&B("#tg-grid").checked,Fl()),At()}B("#spin-clean").onclick=()=>vm(!0);Gt.domElement.addEventListener("pointerdown",()=>{document.body.classList.contains("clean")&&vm(!1)},!0);var DR=window.handleBack;window.handleBack=()=>Ui?(kl(!1),!0):DR();function hy(n){document.documentElement.style.setProperty("--ui-alpha",(n/100).toFixed(2)),typeof Vr=="function"&&Vr();try{localStorage.setItem("uiAlpha",String(n))}catch{}}(()=>{let n=62;try{n=+(localStorage.getItem("uiAlpha")||62)}catch{}B("#sl-ui-alpha").value=n,hy(n),B("#sl-ui-alpha").oninput=e=>hy(+e.target.value)})();function Ju(n){return"view:"+n}function NR(){let n=e=>({id:e.id,name:e.name});return{camera:{ortho:ut===it,pos:ut.position.toArray(),target:Dt.target.toArray(),zoom:it.zoom,orthoHalf:kr},parts:X.parts.map(e=>({name:e.name,visible:e.visible,transparent:e.transparent,color:"#"+e.color.getHexString()})),explode:X.explode,explodeModes:(X.units||[]).map(e=>[e.name,e.explodeMode||"auto",!!e.animate]),splits:wy().filter(e=>e.split).map(e=>e.name),section:{...X.section},edges:X.edges,xray:X.xray,grid:B("#tg-grid").checked}}function UR(n){if(!n)return;n.camera.ortho!==(ut===it)&&(hm(n.camera.ortho),rf()),kr=n.camera.orthoHalf||kr,Bl(),ut.position.fromArray(n.camera.pos),Dt.target.fromArray(n.camera.target),it.zoom=n.camera.zoom||1,it.updateProjectionMatrix(),ut.lookAt(Dt.target),Dt.update();let e=new Map(n.parts.map(s=>[s.name,s]));for(let s of X.parts){let r=e.get(s.name);r&&(s.visible=r.visible,s.transparent=r.transparent,pm(s,r.color))}let t=new Set(n.splits||[]);for(let s of wy())s.isUnit&&(s.split=t.has(s.name));am();let i=new Map((n.explodeModes||[]).map(s=>[s[0],s]));for(let s of X.units||[])i.has(s.name)&&(s.explodeMode=i.get(s.name)[1],s.animate=!!i.get(s.name)[2]);X.explode=n.explode||0,B("#sl-explode2").value=X.explode,Object.assign(X.section,n.section||{}),B("#tg-section").checked=X.section.on,B("#sl-section").value=Math.round(X.section.t*1e3),B("#tg-section-flip").checked=X.section.flip,document.querySelectorAll("#section-axis button").forEach(s=>s.classList.toggle("on",s.dataset.axis===X.section.axis)),X.edges=n.edges!==!1,B("#tg-edges").checked=X.edges,X.edges&&Qu(),X.xray=!!n.xray,B("#tg-xray").checked=X.xray,B("#tg-grid").checked=n.grid!==!1,wt&&(wt.visible=B("#tg-grid").checked),Fl(),Wr(),oa(),Ol(),ri(),$r(),Es()}function Hy(){try{return!!localStorage.getItem(Ju(Wn))}catch{return!1}}function Sm(){let n=!!Wn&&Hy();B("#fab-lock").classList.toggle("on",n),B("#fab-lock").innerHTML=n?OR:FR}var FR='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',OR='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';B("#fab-lock").onclick=()=>{if(X.parts.length){try{Hy()?(localStorage.removeItem(Ju(Wn)),st("Ansicht entsperrt")):(localStorage.setItem(Ju(Wn),JSON.stringify(NR())),st("Ansicht gespeichert \u2013 wird beim n\xE4chsten \xD6ffnen dieser Datei wiederhergestellt",3e3))}catch{st("Speichern nicht m\xF6glich")}Sm()}};function BR(){Sm();try{let n=JSON.parse(localStorage.getItem(Ju(Wn))||"null");n&&(UR(n),st("Gesperrte Ansicht geladen"))}catch{}}Sm();var kR=12,zR=200*1024*1024;function HR(){return new Promise((n,e)=>{let t=indexedDB.open("jannis-cad",1);t.onupgradeneeded=()=>t.result.createObjectStore("recent",{keyPath:"name"}),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function Ul(n,e){let t=await HR();return new Promise((i,s)=>{let r=t.transaction("recent",n),o=e(r.objectStore("recent"));r.oncomplete=()=>i(o&&o.result!==void 0?o.result:o),r.onerror=()=>s(r.error)})}async function Vy(){try{return(await Ul("readonly",e=>e.getAll())||[]).sort((e,t)=>t.time-e.time)}catch{return[]}}async function VR(n,e,t){try{await Ul("readwrite",o=>o.put({name:n,time:Date.now(),size:e?e.byteLength:0,data:e,url:t}));let i=await Vy(),s=0,r=[];i.forEach((o,a)=>{s+=o.size,(a>=kR||a>0&&s>zR)&&r.push(o.name)}),r.length&&await Ul("readwrite",o=>r.forEach(a=>o.delete(a)))}catch(i){console.warn("recent",i)}zl()}async function GR(n){Fi(`Lade ${n} \u2026`);try{let e=await Ul("readonly",t=>t.get(n));if(!e)throw new Error("nicht mehr gespeichert");if(e.url){await nf(e.url,n,!0);return}await ju(n,e.data.slice(0),null)}catch(e){Ts(),st("Konnte Datei nicht laden: "+e.message,4e3)}}function WR(n){let e=Math.round((Date.now()-n)/6e4);if(e<1)return"gerade eben";if(e<60)return`vor ${e} min`;let t=Math.round(e/60);return t<24?`vor ${t} h`:new Date(n).toLocaleDateString("de-DE")}function $R(n){return n?n>1048576?qe(n/1048576,1)+" MB":Math.max(1,Math.round(n/1024))+" KB":"Beispiel"}async function zl(){let n=await Vy();for(let e of[B("#recent-start"),B("#recent-open")]){e.innerHTML="";for(let t of n){let i=document.createElement("li");i.innerHTML=`<svg viewBox="0 0 24 24" class="ficon"><path d="M6 2h8l4 4v16H6z M14 2v4h4"/></svg>
        <div class="rmeta"><span class="rname"></span><small>${WR(t.time)} \xB7 ${$R(t.size)}</small></div>
        <button class="rdel" aria-label="Aus Liste entfernen">\u2715</button>`,i.querySelector(".rname").textContent=t.name,i.onclick=()=>{On(),GR(t.name)},i.querySelector(".rdel").onclick=async s=>{s.stopPropagation(),await Ul("readwrite",r=>r.delete(t.name)),zl()},e.appendChild(i)}e.previousElementSibling.hidden=!n.length}}document.body.classList.add("no-model");zl();var nr=!1,sm=!1,en=null,uy={gif:[[360,"Klein (360 px)"],[480,"Mittel (480 px)"],[640,"Gro\xDF (640 px)"]],mp4:[[720,"720 px"],[1080,"1080 px"]]},js="mp4",na="loop",Gr=10;try{na=localStorage.getItem("recMode")||"loop",Gr=+(localStorage.getItem("recSeconds")||10)}catch{}function Gy(){let n=js==="gif"?15:60,e=js==="gif"?40:120,t=B("#rec-rotate").checked,i=60/Li,s=Ry();if(na==="free"){let u=Math.min(Gr,e),f=Math.round(u*n);return{mode:"free",period:i,fps:n,frames:f,seconds:f/n,turns:t?u/i:0,swings:s?u/Dl():0,scale:1,anim:s,rotate:t,capped:Gr>e}}let r=1,o=0,a=1,l=i;if(!t)l=s?Dl():2,r=0,o=s?1:0;else if(s){let u=Dl(),f=null;for(let d=1;d<=6&&d*i<=e+1e-6;d++){let m=Math.max(1,Math.round(d*i/u)),_=d*i/(m*u);if(Math.abs(_-1)<=.04){f={k:d,n:m,sc:_};break}(!f||Math.abs(_-1)<Math.abs(f.sc-1))&&(f={k:d,n:m,sc:_,approx:!0})}if(f.approx){let d=Math.max(1,Math.round(i/u));f={k:1,n:d,sc:i/(d*u)}}r=f.k,o=f.n,a=f.sc}let c=t?r*i:l,h=Math.min(Math.round(c*n),Math.round(e*n));return{mode:"loop",period:i,fps:n,frames:h,seconds:h/n,turns:r,swings:o,scale:a,anim:s,rotate:t,capped:h<Math.round(c*n)}}function Wy(){B("#rec-size").innerHTML=uy[js].map(([n,e])=>`<option value="${n}">${e}</option>`).join(""),B("#rec-size").value=String(uy[js][js==="gif"?1:0][0]),ir()}function ir(){let n=Gy();B("#rec-len-row").hidden=na!=="free",B("#rec-seconds").max=js==="gif"?40:120,B("#v-seconds").textContent=`${Math.min(Gr,+B("#rec-seconds").max)} s`,document.querySelectorAll("#rec-mode button").forEach(t=>t.classList.toggle("on",t.dataset.m===na));let e;n.mode==="free"?(e=`${qe(n.seconds,0)} s, ${n.fps} fps, ${n.frames} Bilder.`,n.rotate&&(e+=` Kamera: ${qe(n.turns,2)} Umdrehungen.`),n.anim&&(e+=` ${qe(n.swings,1)} Bewegungen.`),n.capped&&(e+=" GIF h\xF6chstens 40 s.")):(e=n.rotate?`${n.turns===1?"Eine Umdrehung":n.turns+" Umdrehungen"} = ${qe(n.seconds,1)} s, ${n.fps} fps, ${n.frames} Bilder.`:`Ohne Drehung: ${qe(n.seconds,1)} s, ${n.fps} fps.`,n.anim&&n.rotate&&(e+=` ${n.swings} Bewegung${n.swings===1?"":"en"} im Loop`,e+=Math.abs(n.scale-1)>.002?` (Bewegung f\xFCr nahtlosen Loop um ${qe(Math.abs(n.scale-1)*100,1)} % ${n.scale>1?"verlangsamt":"beschleunigt"}).`:"."),!n.anim&&!n.rotate&&(e+=" Nichts bewegt sich \u2013 Kamera drehen oder Bewegung einschalten."),n.capped&&(e+=" Auf Maximall\xE4nge gek\xFCrzt, Loop dadurch nicht nahtlos.")),B("#rec-meta").textContent=e,B("#v-spin2").textContent=`${qe(60/Li,1)} s`,B("#v-osc2").textContent=`${qe(60/es,1)} s`,B("#v-hold2").textContent=`${qe(En,1)} s`}document.querySelectorAll("#rec-format button").forEach(n=>n.onclick=()=>{js=n.dataset.f,document.querySelectorAll("#rec-format button").forEach(e=>e.classList.toggle("on",e===n)),Wy()});document.querySelectorAll("#rec-mode button").forEach(n=>n.onclick=()=>{na=n.dataset.m;try{localStorage.setItem("recMode",na)}catch{}ir()});B("#rec-seconds").value=Gr;B("#rec-seconds").oninput=n=>{Gr=+n.target.value;try{localStorage.setItem("recSeconds",String(Gr))}catch{}ir()};B("#rec-rotate").onchange=ir;B("#sl-spin2").oninput=n=>{B("#sl-spin").value=n.target.value,B("#sl-spin").oninput({target:B("#sl-spin")}),ir()};B("#sl-osc2").oninput=n=>{B("#sl-osc").value=n.target.value,af(+n.target.value,En),ir()};B("#sl-hold2").oninput=n=>{B("#sl-hold").value=n.target.value,af(es,+n.target.value),ir()};function $y(){nr||(B("#rec-progress").hidden=!0,B("#rec-start").hidden=!1),en||(B("#rec-done").hidden=!0),B("#rec-size").options.length||Wy(),B("#sl-spin2").value=Li,B("#sl-osc2").value=es,B("#sl-hold2").value=En,B("#rec-grid").checked=(()=>{try{let n=localStorage.getItem("recGrid");if(n!==null)return n==="1"}catch{}return!!wt&&B("#tg-grid").checked})(),ir(),B("#rec-preview").textContent=Ui?"Schlie\xDFen":"Vorschau"}B("#spin-rec").onclick=()=>{$y(),Hr("video")};B("#rec-preview").onclick=()=>{if(Ui){On();return}X.parts.length&&kl(!0)};B("#rec-grid").onchange=n=>{try{localStorage.setItem("recGrid",n.target.checked?"1":"0")}catch{}};B("#rec-cancel").onclick=()=>{nr&&(sm=!0)};B("#rec-start").onclick=()=>{en=null,B("#rec-done").hidden=!0,qy(js,+B("#rec-size").value).catch(n=>{console.error(n),st("Rendern fehlgeschlagen: "+n.message,5e3),Xy()})};function Xy(){nr=!1,B("#rec-start").hidden=!1,B("#rec-progress").hidden=!0}var fy=()=>new Promise(n=>setTimeout(n,0));async function qy(n,e){if(n==="mp4"&&typeof VideoEncoder>"u")throw new Error("MP4-Export wird von diesem Ger\xE4t nicht unterst\xFCtzt \u2013 bitte GIF w\xE4hlen");let t=Gy(),i=Gt.domElement.getBoundingClientRect(),s=Math.round(e/2)*2,r=Math.round(s*i.height/i.width/2)*2,o=null;if(n==="mp4"){for(let C of["avc1.640033","avc1.4d0033","avc1.42003e","avc1.42001f"])try{if((await VideoEncoder.isConfigSupported({codec:C,width:s,height:r,bitrate:8e6,framerate:t.fps})).supported){o=C;break}}catch{}if(!o)throw new Error("kein passender H.264-Encoder gefunden \u2013 bitte GIF oder kleinere Gr\xF6\xDFe w\xE4hlen")}nr=!0,sm=!1,B("#rec-start").hidden=!0,B("#rec-done").hidden=!0,B("#rec-progress").hidden=!1;let a=B("#rec-bar"),l=B("#rec-label"),c=Gt.getPixelRatio(),h=Gt.getSize(new Re),u=Dt.target.clone(),f=ut.position.clone(),d=Il,m=Zs,_=f.clone().sub(u),p=wt?wt.visible:!1;wt&&(wt.visible=B("#rec-grid").checked),Ll=t.scale;let g=0;Gt.setPixelRatio(1),Gt.setSize(s,r,!1);for(let C of[Lt,it])C.clearViewOffset();Lt.aspect=s/r,Lt.updateProjectionMatrix();let x=s/r,b=kr;it.left=-b*x,it.right=b*x,it.top=b,it.bottom=-b,it.updateProjectionMatrix();let y=document.createElement("canvas");y.width=s,y.height=r;let M=y.getContext("2d",{willReadFrequently:!0}),T=null,v=null,S=null,A=null,w=null;n==="gif"?T=(0,sa.GIFEncoder)():(A=new x_({target:new cp,video:{codec:"avc",width:s,height:r,frameRate:t.fps},fastStart:"in-memory"}),S=new VideoEncoder({output:(C,L)=>A.addVideoChunk(C,L),error:C=>{w=C}}),S.configure({codec:o,width:s,height:r,bitrate:s>=1e3?16e6:8e6,framerate:t.fps}));let E=new D(0,0,1);try{for(let L=0;L<t.frames;L++){if(sm)throw new Error("abgebrochen");if(w)throw w;let R=L/t.fps,N=t.rotate?t.mode==="loop"?2*Math.PI*t.turns*L/t.frames:2*Math.PI*R/t.period:0;if(ut.position.copy(u).add(_.clone().applyAxisAngle(E,-N)),ut.lookAt(u),Il=d+N,Zs=g+R,zr(),Gt.render(Tn,ut),n==="gif"){M.drawImage(Gt.domElement,0,0);let F=M.getImageData(0,0,s,r).data;v||(v=(0,sa.quantize)(F,256,{format:"rgb565"}));let O=(0,sa.applyPalette)(F,v,"rgb565");T.writeFrame(O,s,r,{palette:L===0?v:void 0,delay:Math.round(1e3/t.fps),repeat:0})}else{let F=new VideoFrame(Gt.domElement,{timestamp:Math.round(L*1e6/t.fps),duration:Math.round(1e6/t.fps)});for(S.encode(F,{keyFrame:L%(t.fps*2)===0}),F.close();S.encodeQueueSize>6;)await new Promise(O=>setTimeout(O,5))}L%3===0&&(a.style.width=`${Math.round(L/t.frames*100)}%`,l.textContent=`Rendere Bild ${L+1} von ${t.frames} \u2026`,await fy())}l.textContent="Speichere \u2026",await fy();let C;n==="gif"?(T.finish(),C=new Blob([T.bytes()],{type:"image/gif"})):(await S.flush(),A.finalize(),C=new Blob([A.target.buffer],{type:"video/mp4"})),en={blob:C,name:`${Xr()}_${t.mode==="loop"?"loop":Math.round(t.seconds)+"s"}.${n}`,mime:C.type},B("#rec-done-meta").textContent=`${n.toUpperCase()}, ${s} \xD7 ${r} px, ${qe(t.seconds,1)} s, ${qe(C.size/1048576,1)} MB`,B("#rec-done").hidden=!1}catch(C){if(C.message!=="abgebrochen")throw C;st("Rendern abgebrochen")}finally{if(S&&S.state!=="closed")try{S.close()}catch{}Gt.setPixelRatio(c),Gt.setSize(h.x,h.y),Lt.aspect=h.x/h.y,Lt.updateProjectionMatrix(),Bl(),tf(),ut.position.copy(f),ut.lookAt(u),Dt.update(),Il=d,Ll=1,Zs=m,wt&&(wt.visible=p),zr(),Xy(),gy.getDelta()}}async function Yy(n,e,t,i){n.fileBegin(e,t);let s=3*256*1024;for(let r=0;r<i.size;r+=s){let o=await new Promise((a,l)=>{let c=new FileReader;c.onload=()=>a(c.result),c.onerror=l,c.readAsDataURL(i.slice(r,r+s))});n.fileChunk(o.slice(o.indexOf(",")+1))}}async function Hl(n,e,t){let i=window.AndroidBridge;if(i&&i.fileBegin){await Yy(i,n,e,t),i.fileEnd();return}Fy(n,t)}B("#rec-save").onclick=()=>{en&&Hl(en.name,en.mime,en.blob)};B("#rec-share").onclick=()=>{let n=window.AndroidBridge;if(en){if(n&&n.fileShareLast){Yy(n,en.name,en.mime,en.blob).then(()=>n.fileShareLast());return}navigator.canShare&&navigator.canShare({files:[new File([en.blob],en.name,{type:en.mime})]})?navigator.share({files:[new File([en.blob],en.name,{type:en.mime})]}).catch(()=>{}):st("Teilen nicht verf\xFCgbar \u2013 bitte speichern")}};window.__cad.renderLoop=qy;window.__cad.getRec=()=>en;function Mm(){On(),B("#welcome").hidden=!1,B("#welcome .welcome-card").scrollTop=0,B("#welcome-ok").focus({preventScroll:!0})}function bm(){B("#welcome").hidden=!0;try{localStorage.setItem("welcomeSeen","1")}catch{}}B("#welcome-ok").onclick=bm;B("#welcome").addEventListener("click",n=>{n.target.id==="welcome"&&bm()});B("#btn-help-empty").onclick=Mm;B("#btn-help-view").onclick=Mm;{let n=window.handleBack;window.handleBack=()=>B("#welcome").hidden?n():(bm(),!0);let e=!1;try{e=localStorage.getItem("welcomeSeen")==="1"}catch{}e||Mm()}var ta=Object.fromEntries(ku.map(([n])=>[n,!0]));try{Object.assign(ta,JSON.parse(localStorage.getItem("cpSteps")||"{}"))}catch{}var dy=0,Ms=[],XR={ok:["ok","In Ordnung"],warn:["warn","Fehler gefunden"],bad:["bad","Nicht druckfertig"]};function qR(){B("#cp-steps").innerHTML=ku.map(([n,e,t],i)=>`<li><label><input type="checkbox" data-k="${n}" ${ta[n]?"checked":""}><span><b>${i+1}. ${e}</b><small>${t}</small></span></label></li>`).join(""),B("#cp-steps").querySelectorAll("input").forEach(n=>n.onchange=()=>{ta[n.dataset.k]=n.checked;try{localStorage.setItem("cpSteps",JSON.stringify(ta))}catch{}})}qR();var Qs=()=>+B("#cp-tol").value;function As(){return X.parts.filter(n=>n.visible)}function Zy(){let n=X.parts.length-As().length;return n?`<p class="hint">${n} ausgeblendete${n===1?"s Teil wird":" Teile werden"} ignoriert.</p>`:""}function YR(){X.parts.length&&(As().some(n=>!n.compilerCheck)?Vl():ws())}function Vl(n){let e=++dy,t=As();n&&t.forEach(r=>{r.compilerCheck=null});let i=0,s=()=>{if(e!==dy)return;let r=performance.now();for(;i<t.length&&performance.now()-r<60;){let o=t[i++];if(!o.compilerCheck)try{o.compilerCheck=vs(o.mesh.geometry,{tol:Qs(),selfIntersect:B("#cp-self").checked,collectEdges:!0})}catch(a){console.error(a)}ia(o)}if(B("#cp-summary").innerHTML=`<p class="hint">Pr\xFCfe Teile \u2026 ${i}/${t.length}</p>`,i<t.length){setTimeout(s,0);return}ws()};setTimeout(s,20)}var er=()=>B("#cp-form").checked;function ia(n){if(!er())return null;let e=n.mesh.geometry;if(!e.userData.formCheck)try{e.userData.formCheck=wx(e,n.brepFaces)}catch(t){console.error(t),e.userData.formCheck=null}return e.userData.formCheck}function rm(){for(let n of X.parts){wm(n,"formMarks");let e=er()&&n.visible?ia(n):null;B("#cp-marks").checked&&e&&e.seg.length&&(n.formMarks=Ky(n,e.seg,16749824))}for(let n of X.parts){n.cpMarks&&(n.mesh.remove(n.cpMarks),n.cpMarks.geometry.dispose(),n.cpMarks=null);let e=n.compilerCheck;if(!B("#cp-marks").checked||!e||!e.markSegments||!e.markSegments.length)continue;let t=new Ct;t.setAttribute("position",new ot(e.markSegments,3)),n.cpMarks=new Fs(t,new Hi({color:16726843,depthTest:!1,transparent:!0})),n.cpMarks.renderOrder=5,n.cpMarks.raycast=()=>{},n.mesh.add(n.cpMarks)}At()}function wm(n,e){n[e]&&(n.mesh.remove(n[e]),n[e].geometry.dispose(),n[e].material.dispose(),n[e]=null,At())}function Ky(n,e,t){let i=new Ct;i.setAttribute("position",new ot(e,3));let s=new Fs(i,new Hi({color:t,depthTest:!1,transparent:!0}));return s.renderOrder=5,s.raycast=()=>{},n.mesh.add(s),s}function ws(){let n=As(),e=n.filter(o=>o.compilerCheck&&o.compilerCheck.level!=="ok"),t=n.filter(o=>o.repaired).length;if(!n.length){B("#cp-summary").innerHTML='<p class="hint">Alle Teile sind ausgeblendet.</p>',B("#cp-list").innerHTML="",rm();return}let i=er()?n.reduce((o,a)=>{let l=ia(a);return o+(l?l.findings.filter(c=>!c.more).length:0)},0):0,s=er()?n.filter(o=>{let a=ia(o);return a&&!a.brep}).length:0;B("#cp-summary").innerHTML=`${er()?`<p class="hint">Formfehler: ${i?`${i} Stelle(n) gefunden, orange markiert`:"keine gefunden"}${s?`, ${s} Teil(e) ohne B-rep-Fl\xE4chen nicht pr\xFCfbar`:""}. Nur erkannt, nichts ge\xE4ndert.</p>`:""}<div class="pr-badge ${e.length?"warn":"ok"}">${e.length?`${e.length} von ${n.length} Teilen mit Fehlern`:`Alle ${n.length} Teile in Ordnung`}</div>${Zy()}${t?`<p class="hint">${t} Teil(e) repariert \u2013 Anzeige und Export nutzen das reparierte Netz.</p>`:""}`;let r=B("#cp-list");r.innerHTML="";for(let o of n){let a=o.compilerCheck,l=document.createElement("li"),c=a?XR[a.level]:["","\u2026"];l.innerHTML=`<div class="prow"><span class="swatch" style="background:#${o.color.getHexString()}"></span><span class="pname"></span><span class="pr-badge mini-badge ${c[0]}">${o.repaired?"Repariert \xB7 ":""}${c[1]}</span></div>
      <ul class="cp-issues">${a?a.issues.map(f=>`<li class="${f.level}">${f.text}</li>`).join(""):""}${KR(o)}</ul>
      <div class="cp-meta">${a?`${a.tris.toLocaleString("de-DE")} Dreiecke \xB7 ${a.shells} K\xF6rper \xB7 ${qe(a.volume/1e3,2)} cm\xB3`:""}</div>
      <div class="cp-btns"><button class="mini show">Zeigen</button>${a&&a.level!=="ok"?'<button class="mini fix">Reparieren</button>':""}${o.repaired?'<button class="mini undo">Original</button>':""}</div>`,l.querySelector(".pname").textContent=o.name,l.querySelector(".show").onclick=()=>{Fn(o),tr(ra([o]))};let h=l.querySelector(".fix");h&&(h.onclick=()=>{Tm(o),ws()});let u=l.querySelector(".undo");u&&(u.onclick=()=>{Am(o),ws()}),r.appendChild(l)}B("#cp-log").textContent=Ms.length?Ms.join(`
`):"Noch nichts repariert.",rm()}function ZR(n,e,t){n.edges&&(n.mesh.remove(n.edges),n.edges.geometry.dispose(),n.edges.material.dispose(),n.edges=null),n.mesh.geometry=e,t&&(n.mesh.material=t),n.print=null,Di(n),X.edges&&Qu(),At()}var _i="rep",lf=()=>X.parts.some(n=>n.repGeometry);function cf(n){if(!n.repGeometry)return;let e=_i==="rep",t=Array.isArray(n.origMaterial)?n.origMaterial[0]:n.origMaterial;ZR(n,e?n.repGeometry:n.origGeometry,e?t:n.origMaterial),n.brepFaces=e?n.repBrepFaces:n.origBrepFaces,n.compilerCheck=e?n.checkRep:n.checkOrig,n.repaired=e?n.repInfo:null}function Em(n){_i=n,X.parts.forEach(cf),aa(),Nn==="compiler"&&ws(),Nn==="print"?Or():Un=null,Es()}function aa(){let n=lf();document.querySelectorAll(".variant-seg").forEach(e=>{e.hidden=!n,e.querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===_i))})}document.querySelectorAll(".variant-seg button").forEach(n=>n.onclick=()=>Em(n.dataset.v));function Tm(n){let e=n.origGeometry||n.mesh.geometry,t=n.checkOrig||n.compilerCheck||vs(e,{tol:Qs()}),i;try{i=Tl(e,ta,{tol:Qs(),brepFaces:n.origBrepFaces||n.brepFaces})}catch(o){console.error(o),st("Reparatur fehlgeschlagen: "+o.message,5e3);return}n.origGeometry||(n.origGeometry=n.mesh.geometry,n.origMaterial=n.mesh.material,n.origBrepFaces=n.brepFaces,n.checkOrig=t),n.repGeometry&&n.repGeometry.dispose(),n.repGeometry=i.geometry,n.repBrepFaces=null,n.checkRep=vs(i.geometry,{tol:Qs(),selfIntersect:B("#cp-self").checked,collectEdges:!0}),n.repInfo={log:i.log},_i="rep",cf(n),Ms.push(`# ${n.name}`);for(let o of i.log)Ms.push(`${o.cmd.padEnd(42)} \u2192 ${o.res}`);let s=t,r=n.checkRep;Ms.push(`check()${" ".repeat(35)} \u2192 offene Kanten ${s.openEdges}\u2192${r.openEdges}, nicht-mannigfaltig ${s.nonManifold}\u2192${r.nonManifold}, umgedreht ${s.flippedEdges}\u2192${r.flippedEdges}, Splitter ${s.slivers}\u2192${r.slivers}`),Ms.push(""),aa()}function Am(n){if(!n.repGeometry)return;let e=n.repGeometry;_i="orig",cf(n),_i="rep",e.dispose(),n.repGeometry=null,n.repBrepFaces=null,n.checkRep=null,n.repInfo=null,n.repaired=null,n.compilerCheck=n.checkOrig,n.origGeometry=null,n.origMaterial=null,n.checkOrig=null,Ms.push(`# ${n.name}
restore_original()${" ".repeat(25)} \u2192 Reparatur verworfen
`),aa()}B("#cp-check").onclick=()=>Vl(!0);B("#cp-tol").onchange=()=>Vl(!0);B("#cp-self").onchange=()=>Vl(!0);B("#cp-marks").onchange=rm;try{B("#cp-form").checked=localStorage.getItem("cpForm")==="1"}catch{}B("#cp-form").onchange=()=>{try{localStorage.setItem("cpForm",er()?"1":"0")}catch{}ws()};function KR(n){let e=ia(n);return e?e.brep?e.findings.map(t=>`<li class="form">${t.text.replace(/[&<>]/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[i])}</li>`).join(""):'<li class="form">Formfehler: nur mit B-rep-Fl\xE4chen pr\xFCfbar (Original-STEP, nicht das Compiler-Netz).</li>':""}B("#cp-fix-all").onclick=async()=>{_i==="orig"&&lf()&&Em("rep");let n=As().filter(t=>{let i=t.checkOrig||t.compilerCheck;return i&&i.level!=="ok"});if(!n.length){st("Keine Fehler zu reparieren");return}Fi("Repariere \u2026");for(let t=0;t<n.length;t++)sf(`Repariere ${t+1}/${n.length}: ${n[t].name}`),await new Promise(i=>setTimeout(i,0)),Tm(n[t]);Ts(),ws();let e=n.filter(t=>t.compilerCheck.level!=="ok").length;st(e?`${n.length-e} von ${n.length} Teilen fehlerfrei, Rest siehe Liste`:`${n.length} Teile repariert`,4e3)};B("#cp-restore-all").onclick=()=>{X.parts.filter(n=>n.repaired).forEach(Am),ws()};function hf(){let n=new Map;return X.parts.filter(e=>e.visible).map(e=>{let t=(n.get(e.name)||0)+1;return n.set(e.name,t),{part:e,name:t>1?`${e.name} (${t})`:e.name,geometry:e.mesh.geometry,color:e.color.getHexString(),closed:!e.compilerCheck||e.compilerCheck.openEdges===0}})}function uf(){return`${Xr().replace(/_repariert$/,"")}${X.parts.some(n=>n.repaired)?"_repariert":""}`}async function Jy(){let n=hf();if(!n.length)return null;Fi("Schreibe STEP \u2026"),await new Promise(e=>setTimeout(e,30));try{let e={weld:!0,degenerate:!0,duplicates:!0};for(let t of n)t.part.repGeometry&&_i==="rep"||(t.geometry=Tl(t.geometry,e,{tol:Qs()}).geometry);return Yp(n,uf())}finally{Ts()}}B("#cp-step").onclick=async()=>{let n=await Jy();n&&Hl(`${uf()}.step`,"model/step",new Blob([n],{type:"model/step"}))};B("#cp-reload").onclick=async()=>{_i==="orig"&&lf()&&Em("rep");let n=hf();if(!n.length)return;let e=await Jy();if(e){Fi("OpenCascade liest die reparierte STEP-Datei \u2026");try{let t=await xy("step",new TextEncoder().encode(e).buffer,B("#sel-quality").value),i=new Map;for(let a of yy(t))i.has(a.name)||i.set(a.name,[]),i.get(a.name).push(a);let s=n.map(a=>{let l=i.get(a.name);if(!l)throw new Error(`Teil \u201E${a.name}\u201C fehlt in der STEP-Datei`);let c=l.length===1?l[0].geometry:$d(l.map(h=>(h.geometry.clearGroups(),h.geometry)));return{p:a.part,geometry:c,brepFaces:l.length===1?l[0].brepFaces:null}}),r=s.filter(a=>!(a.geometry.index?a.geometry.index.count:a.geometry.attributes.position.count));if(r.length)throw new Error(`OpenCascade konnte ${r.length} K\xF6rper nicht vernetzen (Datei zu gro\xDF). Die Ansicht bleibt beim Compiler-Netz.`);let o=0;s.forEach(a=>{let l=a.p;{let c=qp(a.geometry,a.brepFaces);a.geometry.dispose(),a.geometry=c}l.origGeometry||(l.origGeometry=l.mesh.geometry,l.origMaterial=l.mesh.material,l.origBrepFaces=l.brepFaces,l.checkOrig=l.checkOrig||l.compilerCheck),l.repGeometry&&l.repGeometry!==a.geometry&&l.repGeometry.dispose(),l.repGeometry=a.geometry,l.repBrepFaces=a.brepFaces||null,l.checkRep=vs(a.geometry,{tol:Qs(),collectEdges:!0}),l.repInfo=Object.assign({},l.repInfo||{log:[]},{fromStep:!0}),o++}),_i="rep",X.parts.forEach(cf),Ms.push(`# alle sichtbaren Teile
export_step() + read_step(OpenCascade)${" ".repeat(4)} \u2192 ${o} K\xF6rper neu eingelesen, Ansicht zeigt jetzt die STEP-Fassung
`),aa(),ws(),Es(),st(`${o} Teile aus der reparierten STEP-Datei eingelesen`,3500)}catch(t){console.error(t),st("Neu einlesen fehlgeschlagen: "+t.message,5e3)}finally{Ts()}}};async function JR(){if(!Un||!Un.results.length)return null;let n=Hu(Un.results),e=Un.results.filter(({p:t})=>n.get(t)!=="reference");if(!e.length)return null;Fi("Schreibe STEP in Drucklage \u2026"),await new Promise(t=>setTimeout(t,30));try{let t=new Map,i={weld:!0,degenerate:!0,duplicates:!0},s=[],r=null;if(Ss){if(Ss.brep===void 0){sf("Lese CAD-Fl\xE4chen der STEP-Datei \u2026"),await new Promise(l=>setTimeout(l,0));try{Ss.brep=Hx(Ss.text)}catch(l){console.warn("B-rep",l),Ss.brep=null}}r=Ss.brep}let o=new Set,a=0;for(let{p:l,r:c}of e){let h=Tl(l.mesh.geometry,i,{tol:Qs()}).geometry;h.computeBoundingBox();let u=l.origGeometry||l.mesh.geometry;u.boundingBox||u.computeBoundingBox();let f=r?$x(r,l.name,u.boundingBox,o):null,d=new Le,m=c.bestOrientation,_=m.turn?zu[m.up.join(",")]:null;_&&d.copy(_.axis==="X"?new Le().makeRotationX(Yn.degToRad(_.deg)):new Le().makeRotationY(Yn.degToRad(_.deg))),h.applyMatrix4(d),h.computeBoundingBox();let p=h.boundingBox,g=new Le().makeTranslation(a-p.min.x,-(p.min.y+p.max.y)/2,-p.min.z);h.applyMatrix4(g),d.premultiply(g),a+=p.max.x-p.min.x+6;let x=(t.get(l.name)||0)+1;t.set(l.name,x),s.push({part:l,name:x>1?`${l.name} (${x})`:l.name,geometry:h,color:l.color.getHexString(),closed:c.facts.openEdges===0,turned:!!_,brep:f?Xx(r,f,d):null})}return{text:Yp(s,`${Xr()} Druckteile in Drucklage`),items:s,width:a-6,exact:s.filter(l=>l.brep).length}}finally{Ts()}}B("#btn-step-print").onclick=async()=>{if(!Un){st("Auswertung l\xE4uft noch \u2026");return}let n;try{n=await JR()}catch(i){console.error(i),st("Export fehlgeschlagen: "+i.message,5e3);return}if(!n){st("Keine Druckteile sichtbar");return}Hl(`${Xr()}_Drucklage.step`,"model/step",new Blob([n.text],{type:"model/step"}));let e=n.items.filter(i=>i.turned).length,t=n.exact===n.items.length?"CAD-Fl\xE4chen":n.exact?`${n.exact} mit CAD-Fl\xE4chen, Rest als Netz`:"als Dreiecksnetz";st(`${n.items.length} Teile, ${e} gedreht \xB7 Platte ca. ${qe(n.width,0)} mm breit \xB7 ${t}`,4500)};B("#cp-3mf").onclick=()=>{let n=hf();n.length&&Hl(`${uf()}.3mf`,"model/3mf",Lx(n))};B("#cp-stl").onclick=()=>{let n=hf();n.length&&Hl(`${uf()}.stl`,"model/stl",Ix(n))};function jy(){X.parts.length&&(Ui&&kl(!1),On(),X.measuring&&dm(!1),vy(),Wn="",Ss=null,Un=null,Ks=null,en=null,B("#file-name").textContent="Keine Datei ge\xF6ffnet",Es(),B("#empty-state").hidden=!1,document.body.classList.add("no-model"),aa(),Oy(xm),zl(),At(),st("Ansicht geleert"))}B("#btn-close-file").onclick=jy;B("#btn-close-top").onclick=jy;function Qy(){let n=Qs(),e=o=>{if(!o)return null;let{markSegments:a,issues:l,...c}=o;return{...c,issues:(l||[]).map(h=>({level:h.level,code:h.code,text:h.text}))}},t=As().map(o=>{let a=o.origGeometry||o.mesh.geometry,l=o.checkOrig||(o.repGeometry?null:o.compilerCheck)||vs(a,{tol:n}),c={name:o.name,step_path:(o.path||[]).join(" / "),visible:o.visible!==!1,original:{check:e(l),defects:l.level==="ok"?null:Zp(a,{tol:n})}};if(o.repGeometry){let u=o.checkRep||vs(o.repGeometry,{tol:n});c.repaired={from_step_reload:!!(o.repInfo&&o.repInfo.fromStep),log:(o.repInfo&&o.repInfo.log||[]).map(f=>`${f.cmd} \u2192 ${f.res}`),check:e(u),defects:u.level==="ok"?null:Zp(o.repGeometry,{tol:n})}}c.status=c.repaired?c.repaired.check.level:c.original.check.level;let h=ia(o);return h&&(c.form_defects=h.brep?Ex(h):"nicht pr\xFCfbar (keine B-rep-Fl\xE4chen)"),c}),i={schema:"jannis-cad/compiler-analysis@1",app_version:Ny,created:new Date().toISOString(),source_file:Wn||null,units:"mm (Koordinaten wie in der STEP-Datei)",settings:{form_check:er()?{enabled:!0,...Vp,note:"Nur erkannt und markiert, nichts ge\xE4ndert."}:{enabled:!1},weld_tolerance_mm:n,repair_steps:Object.fromEntries(ku.map(([o,a])=>[o,{enabled:!!ta[o],name:a}])),self_intersection_check:B("#cp-self").checked},summary:{parts:t.length,hidden_parts_ignored:X.parts.length-t.length,with_errors_original:t.filter(o=>o.original.check.level!=="ok").length,repaired:t.filter(o=>o.repaired).length,with_errors_now:t.filter(o=>o.status!=="ok").length},legend:{open_edge_loops:"R\xE4nder von L\xF6chern im Netz (Kante geh\xF6rt nur zu 1 Fl\xE4che). center_mm/size_mm = Lage und Ausdehnung des Lochs.",non_manifold_clusters:"Kanten mit mehr als 2 Fl\xE4chen (z. B. zwei K\xF6rper ber\xFChren sich an einer Kante, innere W\xE4nde), in 1-mm-Zellen gruppiert.",slivers:"Winzige lose Teilk\xF6rper (Bruchst\xFCcke) im Teil.",inverted_bodies:"Geschlossene K\xF6rper, deren Normalen nach innen zeigen.",issues:"level bad = verhindert sauberes Slicen, warn = pr\xFCfen, info = harmlos.",form_defects:"Formfehler (nur wenn eingeschaltet): THIN_RIDGE = d\xFCnner Grat (sliver_face = schmaler Fl\xE4chenstreifen, knife_edge = spitze konvexe Kante), MINI_STEP = parallele ebene Fl\xE4chen mit kleinem Versatz (offset_seam < 0,01 mm, mini_step bis 0,3 mm), BULGE = Rundung ragt nahe der Anschlusskante \xFCber die tangential anschlie\xDFende ebene Fl\xE4che hinaus (bulge = Beule an konvexer, dent = Delle an konkaver Rundung; height_mm = \xDCberstand). brep_face_index wie TopExp_Explorer / CadQuery shape.Faces()."},parts:t},s=t.filter(o=>o.status!=="ok"||Array.isArray(o.form_defects)&&o.form_defects.length),r=[];r.push(`# Compiler-Auswertung: ${Wn||"Modell"}`,""),r.push("## Auftrag an Claude",""),r.push("Du bekommst die Netzpr\xFCfung meines Jannis-CAD-Compilers f\xFCr ein 3D-Druck-Modell (Bambu Lab A1, PLA, 0,4-mm-D\xFCse). Die Original-STEP-Datei h\xE4nge ich an."),r.push("1. Erkl\xE4re f\xFCr jedes Teil mit Status `bad` oder `warn`, was der Fehler konstruktiv bedeutet und ob er den Druck st\xF6rt."),r.push("2. Korrigiere die Ursachen direkt in der STEP-Geometrie (B-Rep, z. B. mit OCP/CadQuery), nicht nur im Dreiecksnetz. Nutze die Orte in `defects` (mm, Koordinaten der STEP-Datei)."),r.push("3. \xC4ndere keine Ma\xDFe, Radien oder Lochkanten, die nicht betroffen sind. Teile mit Status `ok` bleiben unver\xE4ndert."),r.push("4. Liefere eine neue STEP-Datei mit gleicher Baugruppenstruktur und Namen, plus eine kurze Liste, was du wo ge\xE4ndert hast. Pr\xFCfe vorher: 0 offene Kanten, 0 nicht-mannigfaltige Kanten pro Druckteil."),er()&&r.push("5. Formfehler (`form_defects`): schmale Fl\xE4chenstreifen und spitze Grate entfernen bzw. verschmelzen, versetzte Fl\xE4chen b\xFCndig machen (z. B. ShapeUpgrade_UnifySameDomain, Toleranz 1e-4). Pr\xFCfe je Stelle, ob sie gewollt ist (Fase, Absatz), und frag nach, bevor du gewollte Formen \xE4nderst."),r.push(""),r.push("## \xDCbersicht",""),r.push(`Teile: ${i.summary.parts} \xB7 mit Fehlern (Original): ${i.summary.with_errors_original} \xB7 repariert: ${i.summary.repaired} \xB7 mit Fehlern jetzt: ${i.summary.with_errors_now} \xB7 Verschwei\xDF-Toleranz ${n} mm`,""),s.length||r.push("Alle Teile sind wasserdicht und mannigfaltig.","");for(let o of s){let a=o.repaired||o.original;r.push(`### ${o.name} \u2013 ${o.status}${o.repaired?" (nach Reparatur)":""}`),o.step_path&&r.push(`STEP-Pfad: ${o.step_path}`);for(let c of a.check.issues)c.level!=="ok"&&r.push(`- [${c.level}] ${c.text}`);let l=a.defects;if(l){for(let c of l.open_edge_loops.items.slice(0,5))r.push(`  - Loch bei (${c.center_mm.join(", ")}) mm, Gr\xF6\xDFe ${c.size_mm.join(" \xD7 ")} mm, ${c.edges} Kanten`);for(let c of l.non_manifold_clusters.items.slice(0,5))r.push(`  - Nicht-mannigfaltig bei (${c.center_mm.join(", ")}) mm, ${c.edges} Kanten, bis ${c.faces_at_edge} Fl\xE4chen je Kante`);for(let c of l.slivers.items.slice(0,3))r.push(`  - Splitter bei (${c.center_mm.join(", ")}) mm, ${c.triangles} Dreiecke`);for(let c of l.inverted_bodies.items.slice(0,3))r.push(`  - Umgedrehter K\xF6rper bei (${c.center_mm.join(", ")}) mm`)}if(Array.isArray(o.form_defects))for(let c of o.form_defects)r.push(`- [Form] ${c.text}${c.center_mm?` bei (${c.center_mm.join(", ")}) mm`:""}${c.brep_face_index!==null&&c.brep_face_index!==void 0?`, Fl\xE4che ${[].concat(c.brep_face_index).join("/")}`:""}`);if(o.repaired&&o.repaired.log.length){r.push("  Reparaturprotokoll:");for(let c of o.repaired.log)r.push(`    ${c}`)}r.push("")}return r.push("## Daten (JSON)","","```json",JSON.stringify(i,null,1),"```",""),r.join(`
`)}B("#cp-claude").onclick=()=>{if(!X.parts.length){st("Keine Datei ge\xF6ffnet");return}if(!As().length){st("Alle Teile sind ausgeblendet");return}Fi("Erstelle Compiler-Auswertung \u2026"),setTimeout(()=>{try{_m(`${Xr()}_compiler-auswertung.md`,"text/markdown",Qy())}catch(n){console.error(n),st("Export fehlgeschlagen: "+n.message,5e3)}finally{Ts()}},30)};window.__cad.compilerExport=Qy;window.__cad.compiler={inspectGeometry:vs,repairGeometry:Tl,repairPart:Tm,restorePart:Am,runCompilerCheck:Vl,buildReportData:()=>gm()};function ff(){let n=!Ys&&(X.explode>0||(X.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));for(let e of[B("#fab-explode"),B("#spin-explode")])e.classList.toggle("on",n),e.setAttribute("aria-label",n?"Explosion ausschalten":"Explosion einschalten")}function ev(){if(!X.parts.length)return;let n=!Ys&&(X.explode>0||(X.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));n?(X.explode>0&&(nm=X.explode),Ys=!0,X.explode=0):(Ys=!1,X.explode=nm||50),B("#sl-explode2").value=X.explode,Wr(),ff(),st(n?"Explosion aus":"Explosion an",1200)}B("#fab-explode").onclick=ev;B("#spin-explode").onclick=ev;for(let n of["#sl-explode2"])B(n).addEventListener("input",()=>{Ys=!1,ff()});window.__cad.getRec=()=>en;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
