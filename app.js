(()=>{var Jy=Object.create;var Dm=Object.defineProperty;var jy=Object.getOwnPropertyDescriptor;var Qy=Object.getOwnPropertyNames;var ev=Object.getPrototypeOf,tv=Object.prototype.hasOwnProperty;var nv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var iv=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Qy(e))!tv.call(n,s)&&s!==t&&Dm(n,s,{get:()=>e[s],enumerable:!(i=jy(e,s))||i.enumerable});return n};var sv=(n,e,t)=>(t=n!=null?Jy(ev(n)):{},iv(e||!n||!n.__esModule?Dm(t,"default",{value:n,enumerable:!0}):t,n));var Z0=nv(Wd=>{var z0=Object.defineProperty,oT=n=>z0(n,"__esModule",{value:!0}),aT=(n,e)=>{for(var t in e)z0(n,t,{get:e[t],enumerable:!0})};oT(Wd);aT(Wd,{GIFEncoder:()=>q0,applyPalette:()=>gT,default:()=>TT,nearestColor:()=>vT,nearestColorIndex:()=>$0,nearestColorIndexWithDistance:()=>X0,prequantize:()=>mT,quantize:()=>dT,snapColorsToPalette:()=>yT});var lT={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function H0(n=256){let e=0,t=new Uint8Array(n);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(s){i(e+1),t[e]=s,e++},writeBytes(s,r=0,o=s.length){i(e+o);for(let a=0;a<o;a++)t[e++]=s[a+r]},writeBytesView(s,r=0,o=s.byteLength){i(e+o),t.set(s.subarray(r,r+o),e),e+=o}};function i(s){var r=t.length;if(r>=s)return;var o=1024*1024;s=Math.max(s,r*(r<o?2:1.125)>>>0),r!=0&&(s=Math.max(s,256));let a=t;t=new Uint8Array(s),e>0&&t.set(a.subarray(0,e),0)}}var Hd=12,O0=5003,cT=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function uT(n,e,t,i,s=H0(512),r=new Uint8Array(256),o=new Int32Array(O0),a=new Int32Array(O0)){let l=o.length,c=Math.max(2,i);r.fill(0),a.fill(0),o.fill(-1);let u=0,f=0,h=c+1,d=h,m=!1,x=d,g=(1<<x)-1,p=1<<h-1,_=p+1,M=p+2,y=0,b=t[0],A=0;for(let T=l;T<65536;T*=2)++A;A=8-A,s.writeByte(c),S(p);let v=t.length;for(let T=1;T<v;T++)e:{let w=t[T],E=(w<<Hd)+b,R=w<<A^b;if(o[R]===E){b=a[R];break e}let L=R===0?1:l-R;for(;o[R]>=0;)if(R-=L,R<0&&(R+=l),o[R]===E){b=a[R];break e}S(b),b=w,M<1<<Hd?(a[R]=M++,o[R]=E):(o.fill(-1),M=p+2,m=!0,S(p))}return S(b),S(_),s.writeByte(0),s.bytesView();function S(T){for(u&=cT[f],f>0?u|=T<<f:u=T,f+=x;f>=8;)r[y++]=u&255,y>=254&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0),u>>=8,f-=8;if((M>g||m)&&(m?(x=d,g=(1<<x)-1,m=!1):(++x,g=x===Hd?1<<x:(1<<x)-1)),T==_){for(;f>0;)r[y++]=u&255,y>=254&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0),u>>=8,f-=8;y>0&&(s.writeByte(y),s.writeBytesView(r,0,y),y=0)}}}var hT=uT;function V0(n,e,t){return n<<8&63488|e<<2&992|t>>3}function G0(n,e,t,i){return n>>4|e&240|(t&240)<<4|(i&240)<<8}function W0(n,e,t){return n>>4<<8|e&240|t>>4}function Gu(n,e,t){return n<e?e:n>t?t:n}function Za(n){return n*n}function B0(n,e,t){var i=0,s=1e100;let r=n[e],o=r.cnt,a=r.ac,l=r.rc,c=r.gc,u=r.bc;for(var f=r.fw;f!=0;f=n[f].fw){let d=n[f],m=d.cnt,x=o*m/(o+m);if(!(x>=s)){var h=0;t&&(h+=x*Za(d.ac-a),h>=s)||(h+=x*Za(d.rc-l),!(h>=s)&&(h+=x*Za(d.gc-c),!(h>=s)&&(h+=x*Za(d.bc-u),!(h>=s)&&(s=h,i=f))))}}r.err=s,r.nn=i}function Vd(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function fT(n,e){let t=e==="rgb444"?4096:65536,i=new Array(t),s=n.length;if(e==="rgba4444")for(let r=0;r<s;++r){let o=n[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,u=o&255,f=G0(u,c,l,a),h=f in i?i[f]:i[f]=Vd();h.rc+=u,h.gc+=c,h.bc+=l,h.ac+=a,h.cnt++}else if(e==="rgb444")for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,u=W0(c,l,a),f=u in i?i[u]:i[u]=Vd();f.rc+=c,f.gc+=l,f.bc+=a,f.cnt++}else for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,u=V0(c,l,a),f=u in i?i[u]:i[u]=Vd();f.rc+=c,f.gc+=l,f.bc+=a,f.cnt++}return i}function dT(n,e,t={}){let{format:i="rgb565",clearAlpha:s=!0,clearAlphaColor:r=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=t;if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(n.buffer),c=t.useSqrt!==!1,u=i==="rgba4444",f=fT(l,i),h=f.length,d=h-1,m=new Uint32Array(h+1);for(var x=0,p=0;p<h;++p){let U=f[p];if(U!=null){var g=1/U.cnt;u&&(U.ac*=g),U.rc*=g,U.gc*=g,U.bc*=g,f[x++]=U}}Za(e)/x<.022&&(c=!1);for(var p=0;p<x-1;++p)f[p].fw=p+1,f[p+1].bk=p,c&&(f[p].cnt=Math.sqrt(f[p].cnt));c&&(f[p].cnt=Math.sqrt(f[p].cnt));var _,M,y;for(p=0;p<x;++p){B0(f,p,!1);var b=f[p].err;for(M=++m[0];M>1&&(y=M>>1,!(f[_=m[y]].err<=b));M=y)m[M]=_;m[M]=p}var A=x-e;for(p=0;p<A;){for(var v;;){var S=m[1];if(v=f[S],v.tm>=v.mtm&&f[v.nn].mtm<=v.tm)break;v.mtm==d?S=m[1]=m[m[0]--]:(B0(f,S,!1),v.tm=p);var b=f[S].err;for(M=1;(y=M+M)<=m[0]&&(y<m[0]&&f[m[y]].err>f[m[y+1]].err&&y++,!(b<=f[_=m[y]].err));M=y)m[M]=_;m[M]=S}var T=f[v.nn],w=v.cnt,E=T.cnt,g=1/(w+E);u&&(v.ac=g*(w*v.ac+E*T.ac)),v.rc=g*(w*v.rc+E*T.rc),v.gc=g*(w*v.gc+E*T.gc),v.bc=g*(w*v.bc+E*T.bc),v.cnt+=T.cnt,v.mtm=++p,f[T.bk].fw=T.fw,f[T.fw].bk=T.bk,T.mtm=d}let R=[];var L=0;for(p=0;;++L){let C=Gu(Math.round(f[p].rc),0,255),U=Gu(Math.round(f[p].gc),0,255),O=Gu(Math.round(f[p].bc),0,255),k=255;u&&(k=Gu(Math.round(f[p].ac),0,255),a&&(k=k<=(typeof a=="number"?a:127)?0:255),s&&k<=o&&(C=U=O=r,k=0));let K=u?[C,U,O,k]:[C,U,O];if(pT(R,K)||R.push(K),(p=f[p].fw)==0)break}return R}function pT(n,e){for(let t=0;t<n.length;t++){let i=n[t],s=i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2],r=i.length>=4&&e.length>=4?i[3]===e[3]:!0;if(s&&r)return!0}return!1}function $u(n,e){var t=0,i;for(i=0;i<n.length;i++){let s=n[i]-e[i];t+=s*s}return t}function Wu(n,e){return e>1?Math.round(n/e)*e:n}function mT(n,{roundRGB:e=5,roundAlpha:t=10,oneBitAlpha:i=null}={}){let s=new Uint32Array(n.buffer);for(let r=0;r<s.length;r++){let o=s[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,u=o&255;a=Wu(a,t),i&&(a=a<=(typeof i=="number"?i:127)?0:255),u=Wu(u,e),c=Wu(c,e),l=Wu(l,e),s[r]=a<<24|l<<16|c<<8|u<<0}}function gT(n,e,t="rgb565"){if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let i=new Uint32Array(n.buffer),s=i.length,r=t==="rgb444"?4096:65536,o=new Uint8Array(s),a=new Array(r),l=t==="rgba4444";if(t==="rgba4444")for(let c=0;c<s;c++){let u=i[c],f=u>>24&255,h=u>>16&255,d=u>>8&255,m=u&255,x=G0(m,d,h,f),g=x in a?a[x]:a[x]=_T(m,d,h,f,e);o[c]=g}else{let c=t==="rgb444"?W0:V0;for(let u=0;u<s;u++){let f=i[u],h=f>>16&255,d=f>>8&255,m=f&255,x=c(m,d,h),g=x in a?a[x]:a[x]=xT(m,d,h,e);o[u]=g}}return o}function _T(n,e,t,i,s){let r=0,o=1e100;for(let a=0;a<s.length;a++){let l=s[a],c=l[3],u=xr(c-i);if(u>o)continue;let f=l[0];if(u+=xr(f-n),u>o)continue;let h=l[1];if(u+=xr(h-e),u>o)continue;let d=l[2];u+=xr(d-t),!(u>o)&&(o=u,r=a)}return r}function xT(n,e,t,i){let s=0,r=1e100;for(let o=0;o<i.length;o++){let a=i[o],l=a[0],c=xr(l-n);if(c>r)continue;let u=a[1];if(c+=xr(u-e),c>r)continue;let f=a[2];c+=xr(f-t),!(c>r)&&(r=c,s=o)}return s}function yT(n,e,t=5){if(!n.length||!e.length)return;let i=n.map(o=>o.slice(0,3)),s=t*t,r=n[0].length;for(let o=0;o<e.length;o++){let a=e[o];a.length<r?a=[a[0],a[1],a[2],255]:a.length>r?a=a.slice(0,3):a=a.slice();let l=X0(i,a.slice(0,3),$u),c=l[0],u=l[1];u>0&&u<=s&&(n[c]=a)}}function xr(n){return n*n}function $0(n,e,t=$u){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return s}function X0(n,e,t=$u){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return[s,i]}function vT(n,e,t=$u){return n[$0(n,e,t)]}function q0(n={}){let{initialCapacity:e=4096,auto:t=!0}=n,i=H0(e),s=5003,r=new Uint8Array(256),o=new Int32Array(s),a=new Int32Array(s),l=!1;return{reset(){i.reset(),l=!1},finish(){i.writeByte(lT.trailer)},bytes(){return i.bytes()},bytesView(){return i.bytesView()},get buffer(){return i.buffer},get stream(){return i},writeHeader:c,writeFrame(u,f,h,d={}){let{transparent:m=!1,transparentIndex:x=0,delay:g=0,palette:p=null,repeat:_=0,colorDepth:M=8,dispose:y=-1}=d,b=!1;if(t?l||(b=!0,c(),l=!0):b=!!d.first,f=Math.max(0,Math.floor(f)),h=Math.max(0,Math.floor(h)),b){if(!p)throw new Error("First frame must include a { palette } option");MT(i,f,h,p,M),k0(i,p),_>=0&&bT(i,_)}let A=Math.round(g/10);ST(i,y,A,m,x);let v=!!p&&!b;wT(i,f,h,v?p:null),v&&k0(i,p),ET(i,u,f,h,M,r,o,a)}};function c(){Y0(i,"GIF89a")}}function ST(n,e,t,i,s){n.writeByte(33),n.writeByte(249),n.writeByte(4),s<0&&(s=0,i=!1);var r,o;i?(r=1,o=2):(r=0,o=0),e>=0&&(o=e&7),o<<=2,n.writeByte(0|o|0|r),zs(n,t),n.writeByte(s||0),n.writeByte(0)}function MT(n,e,t,i,s=8){let a=Gd(i.length)-1,l=128|s-1<<4|0|a,c=0,u=0;zs(n,e),zs(n,t),n.writeBytes([l,c,u])}function bT(n,e){n.writeByte(33),n.writeByte(255),n.writeByte(11),Y0(n,"NETSCAPE2.0"),n.writeByte(3),n.writeByte(1),zs(n,e),n.writeByte(0)}function k0(n,e){let t=1<<Gd(e.length);for(let i=0;i<t;i++){let s=[0,0,0];i<e.length&&(s=e[i]),n.writeByte(s[0]),n.writeByte(s[1]),n.writeByte(s[2])}}function wT(n,e,t,i){if(n.writeByte(44),zs(n,0),zs(n,0),zs(n,e),zs(n,t),i){let o=Gd(i.length)-1;n.writeByte(128|o)}else n.writeByte(0)}function ET(n,e,t,i,s=8,r,o,a){hT(t,i,e,s,n,r,o,a)}function zs(n,e){n.writeByte(e&255),n.writeByte(e>>8&255)}function Y0(n,e){for(var t=0;t<e.length;t++)n.writeByte(e.charCodeAt(t))}function Gd(n){return Math.max(Math.ceil(Math.log2(n)),1)}var TT=q0});var Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fg=0,Gf=1,dg=2;var Fa=1,pg=2,vo=3,vi=0,yn=1,fn=2,dr=0,So=1,Wf=2,$f=3,Xf=4,mg=5;var pr=100,gg=101,_g=102,xg=103,yg=104,vg=200,Sg=201,Mg=202,bg=203,qf=204,Yf=205,wg=206,Eg=207,Tg=208,Ag=209,Rg=210,Cg=211,Ig=212,Pg=213,Lg=214,mc=0,gc=1,_c=2,lo=3,xc=4,yc=5,vc=6,Sc=7,Zf=0,Dg=1,Ng=2,ki=0,Kf=1,Jf=2,jf=3,Qf=4,ed=5,td=6,nd=7;var id=300,mr=301,Mo=302,qc=303,Yc=304,Mc=1e3,Ui=1001,bc=1002,hn=1003,Ug=1004;var Oa=1005;var Bn=1006,Zc=1007;var us=1008;var Gn=1009,sd=1010,rd=1011,bo=1012,Kc=1013,Si=1014,Mi=1015,bi=1016,Jc=1017,jc=1018,gr=1020,od=35902,ad=35899,ld=1021,cd=1022,wi=1023,os=1026,hs=1027,ud=1028,Qc=1029,ks=1030,eu=1031;var tu=1033,Ba=33776,ka=33777,za=33778,Ha=33779,nu=35840,iu=35841,su=35842,ru=35843,ou=36196,au=37492,lu=37496,cu=37488,uu=37489,Va=37490,hu=37491,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,_u=37813,xu=37814,yu=37815,vu=37816,Su=37817,Mu=37818,bu=37819,wu=37820,Eu=37821,Tu=36492,Au=36494,Ru=36495,Cu=36283,Iu=36284,Ga=36285,Pu=36286;var ha=2300,wc=2301,dc=2302,Df=2303,Nf=2400,Uf=2401,Ff=2402;var Fg=3200;var Lu=0,Og=1,fs="",Fn="srgb",fa="srgb-linear",da="linear",xt="srgb";var pc=7680;var Bg=519,kg=512,zg=513,Hg=514,hd=515,Vg=516,Gg=517,fd=518,dd=519,Wg=35044;var pd="300 es",li=2e3,co=2001;function rv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ov(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $g(){let n=pa("canvas");return n.style.display="block",n}var Nm={},uo=null;function md(...n){let e="THREE."+n.shift();uo?uo("log",e,...n):console.log(e,...n)}function Xg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Xg(n);let e="THREE."+n.shift();if(uo)uo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=Xg(n);let e="THREE."+n.shift();if(uo)uo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ca(...n){let e=n.join(" ");e in Nm||(Nm[e]=!0,Ue(...n))}function qg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yg={[mc]:mc,[_c]:vc,[xc]:xc,[lo]:yc,[gc]:gc,[vc]:_c,[Sc]:Sc,[yc]:lo},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Um=1234567,oo=Math.PI/180,ho=180/Math.PI;function wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function gd(n,e){return(n%e+e)%e}function av(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function lv(n,e,t){return n!==e?(t-n)/(e-n):0}function ua(n,e,t){return(1-t)*n+t*e}function cv(n,e,t,i){return ua(n,e,1-Math.exp(-t*i))}function uv(n,e=1){return e-Math.abs(gd(n,e*2)-e)}function hv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pv(n,e){return n+Math.random()*(e-n)}function mv(n){return n*(.5-Math.random())}function gv(n){n!==void 0&&(Um=n);let e=Um+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(n){return n*oo}function xv(n){return n*ho}function yv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),h=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zg(n,e){if(e.constructor===Float32Array)return n;let t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kg(n,e){if(e.constructor===Float32Array)return n;let t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Wn={DEG2RAD:oo,RAD2DEG:ho,generateUUID:wo,clamp:We,euclideanModulo:gd,mapLinear:av,inverseLerp:lv,lerp:ua,damp:cv,pingpong:uv,smoothstep:hv,smootherstep:fv,randInt:dv,randFloat:pv,randFloatSpread:mv,seededRandom:gv,degToRad:_v,radToDeg:xv,isPowerOfTwo:yv,ceilPowerOfTwo:vv,floorPowerOfTwo:_d,setQuaternionFromProperEuler:Sv,normalize:Kg,denormalize:Zg},bd=class bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;var Re=bd,Yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*x;g<0&&(h=-h,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+h*a,c=c*p+d*a,u=u*p+m*a,f=f*p+x*a}else{l=l*p+h*a,c=c*p+d*a,u=u*p+m*a,f=f*p+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wd=class wd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uf.copy(this).projectOnVector(e),this.sub(uf)}reflect(e){return this.sub(uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wd.prototype.isVector3=!0;var D=wd,uf=new D,Fm=new Yn,Ed=class Ed{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],M=s[4],y=s[7],b=s[2],A=s[5],v=s[8];return r[0]=o*x+a*_+l*b,r[3]=o*g+a*M+l*A,r[6]=o*p+a*y+l*v,r[1]=c*x+u*_+f*b,r[4]=c*g+u*M+f*A,r[7]=c*p+u*y+f*v,r[2]=h*x+d*_+m*b,r[5]=h*g+d*M+m*A,r[8]=h*p+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,m=t*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hf.makeScale(e,t)),this}rotate(e){return ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hf.makeRotation(-e)),this}translate(e,t){return ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;var ze=Ed,hf=new ze,Om=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mv(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:e,whitePoint:i,transfer:da,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var tt=Mv();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $r,Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$r===void 0&&($r=pa("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bv=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ff(s[o].image)):r.push(ff(s[o]))}else r=ff(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var wv=0,df=new D,Hn=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=Bn,o=us,a=wi,l=Gn,c=n.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=wo(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mc:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mc:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=id;Hn.DEFAULT_ANISOTROPY=1;var Td=class Td{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,b=(p+1)/2,A=(u+h)/4,v=(f+x)/4,S=(m+g)/4;return M>y&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=v/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;var Ht=Td,Tc=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ma=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xc=class Xc{constructor(e,t,i,s,r,o,a,l,c,u,f,h,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,f,h,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ev,e,Tv)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Rs.crossVectors(i,Xn),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Rs.crossVectors(i,Xn)),Rs.normalize(),Hl.crossVectors(Xn,Rs),s[0]=Rs.x,s[4]=Hl.x,s[8]=Xn.x,s[1]=Rs.y,s[5]=Hl.y,s[9]=Xn.y,s[2]=Rs.z,s[6]=Hl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],M=i[7],y=i[11],b=i[15],A=s[0],v=s[4],S=s[8],T=s[12],w=s[1],E=s[5],R=s[9],L=s[13],C=s[2],U=s[6],O=s[10],k=s[14],K=s[3],V=s[7],Y=s[11],ie=s[15];return r[0]=o*A+a*w+l*C+c*K,r[4]=o*v+a*E+l*U+c*V,r[8]=o*S+a*R+l*O+c*Y,r[12]=o*T+a*L+l*k+c*ie,r[1]=u*A+f*w+h*C+d*K,r[5]=u*v+f*E+h*U+d*V,r[9]=u*S+f*R+h*O+d*Y,r[13]=u*T+f*L+h*k+d*ie,r[2]=m*A+x*w+g*C+p*K,r[6]=m*v+x*E+g*U+p*V,r[10]=m*S+x*R+g*O+p*Y,r[14]=m*T+x*L+g*k+p*ie,r[3]=_*A+M*w+y*C+b*K,r[7]=_*v+M*E+y*U+b*V,r[11]=_*S+M*R+y*O+b*Y,r[15]=_*T+M*L+y*k+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=l*d-c*h,M=a*d-c*f,y=a*h-l*f,b=o*d-c*u,A=o*h-l*u,v=o*f-a*u;return t*(x*_-g*M+p*y)-i*(m*_-g*b+p*A)+s*(m*M-x*b+p*v)-r*(m*y-x*A+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*a-i*o,M=t*l-s*o,y=t*c-r*o,b=i*l-s*a,A=i*c-r*a,v=s*c-r*l,S=u*x-f*m,T=u*g-h*m,w=u*p-d*m,E=f*g-h*x,R=f*p-d*x,L=h*p-d*g,C=_*L-M*R+y*E+b*w-A*T+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=(a*L-l*R+c*E)*U,e[1]=(s*R-i*L-r*E)*U,e[2]=(x*v-g*A+p*b)*U,e[3]=(h*A-f*v-d*b)*U,e[4]=(l*w-o*L-c*T)*U,e[5]=(t*L-s*w+r*T)*U,e[6]=(g*y-m*v-p*M)*U,e[7]=(u*v-h*y+d*M)*U,e[8]=(o*R-a*w+c*S)*U,e[9]=(i*w-t*R-r*S)*U,e[10]=(m*A-x*y+p*_)*U,e[11]=(f*y-u*A-d*_)*U,e[12]=(a*T-o*E-l*S)*U,e[13]=(t*E-i*T+s*S)*U,e[14]=(x*M-m*b-g*_)*U,e[15]=(u*b-f*M+h*_)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,m=r*f,x=o*u,g=o*f,p=a*f,_=l*c,M=l*u,y=l*f,b=i.x,A=i.y,v=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(h+p))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+M)*v,s[9]=(g-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,u=1/a,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===li)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===li)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xc.prototype.isMatrix4=!0;var Le=Xc,Xr=new D,mi=new Le,Ev=new D(0,0,0),Tv=new D(1,1,1),Rs=new D,Hl=new D,Xn=new D,km=new Le,zm=new Yn,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(km,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zm.setFromEuler(this),this.setFromQuaternion(zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Av=0,Hm=new D,qr=new Yn,Qi=new Le,Vl=new D,sa=new D,Rv=new D,Cv=new Yn,Vm=new D(1,0,0),Gm=new D(0,1,0),Wm=new D(0,0,1),$m={type:"added"},Iv={type:"removed"},Yr={type:"childadded",child:null},pf={type:"childremoved",child:null},tn=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new as,i=new Yn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ze}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Gm,e)}rotateZ(e){return this.rotateOnAxis(Wm,e)}translateOnAxis(e,t){return Hm.copy(e).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Gm,e)}translateZ(e){return this.translateOnAxis(Wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(sa,Vl,this.up):Qi.lookAt(Vl,sa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Qi),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($m),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Iv),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($m),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Cv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new D(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=gd(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=mf(o,r,e+1/3),this.g=mf(o,r,e),this.b=mf(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let i=Jg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return tt.workingToColorSpace(Rn.copy(this),e),Math.round(We(Rn.r*255,0,255))*65536+Math.round(We(Rn.g*255,0,255))*256+Math.round(We(Rn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Rn.copy(this),t);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Fn){tt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,s=Rn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(Gl);let i=ua(Cs.h,Gl.h,t),s=ua(Cs.s,Gl.s,t),r=ua(Cs.l,Gl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Be;Be.NAMES=Jg;var ga=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new D,es=new D,gf=new D,ts=new D,Zr=new D,Kr=new D,Xm=new D,_f=new D,xf=new D,yf=new D,vf=new Ht,Sf=new Ht,Mf=new Ht,_n=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),es.subVectors(i,t),gf.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(es),l=gi.dot(gf),c=es.dot(es),u=es.dot(gf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return vf.setScalar(0),Sf.setScalar(0),Mf.setScalar(0),vf.fromBufferAttribute(e,t),Sf.fromBufferAttribute(e,i),Mf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vf,r.x),o.addScaledVector(Sf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),es.subVectors(e,t),gi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),gi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,i),Kr.subVectors(r,i),_f.subVectors(e,i);let l=Zr.dot(_f),c=Kr.dot(_f);if(l<=0&&c<=0)return t.copy(i);xf.subVectors(e,s);let u=Zr.dot(xf),f=Kr.dot(xf);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Zr,o);yf.subVectors(e,r);let d=Zr.dot(yf),m=Kr.dot(yf);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Kr,a);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Xm.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Xm,a);let p=1/(g+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(Zr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),$l.subVectors(this.max,ra),Jr.subVectors(e.a,ra),jr.subVectors(e.b,ra),Qr.subVectors(e.c,ra),Is.subVectors(jr,Jr),Ps.subVectors(Qr,jr),rr.subVectors(Jr,Qr);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-rr.z,rr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,rr.z,0,-rr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-rr.y,rr.x,0];return!bf(t,Jr,jr,Qr,$l)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,Jr,jr,Qr,$l))?!1:(Xl.crossVectors(Is,Ps),t=[Xl.x,Xl.y,Xl.z],bf(t,Jr,jr,Qr,$l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new D,new D,new D,new D,new D,new D,new D,new D],_i=new D,Wl=new dt,Jr=new D,jr=new D,Qr=new D,Is=new D,Ps=new D,rr=new D,ra=new D,$l=new D,Xl=new D,or=new D;function bf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),u=i.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Kt=new D,ql=new Re,Lv=0,ot=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wg,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?xd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}};var _a=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xa=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dv=new dt,oa=new D,wf=new D,cr=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(oa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(wf)),this.expandByPoint(oa.copy(e.center).sub(wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nv=0,ai=new Le,Ef=new tn,eo=new D,qn=new dt,aa=new dt,un=new D,Ct=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rv(e)?xa:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Ef.lookAt(e),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(qn.min,aa.min),qn.expandByPoint(un),un.addVectors(qn.max,aa.max),qn.expandByPoint(un)):(qn.expandByPoint(aa.min),qn.expandByPoint(aa.max))}qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),un.add(eo)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new D,l[T]=new D;let u=new D,f=new D,h=new D,d=new Re,m=new Re,x=new Re,g=new D,p=new D;function _(T,w,E){c[T]=c[w]=c[E]=1,u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,E),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,w),x.fromBufferAttribute(r,E),f.sub(u),h.sub(u),m.sub(d),x.sub(d);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(R),a[T].add(g),a[w].add(g),a[E].add(g),l[T].add(p),l[w].add(p),l[E].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,w=M.length;T<w;++T){let E=M[T],R=E.start,L=E.count;for(let C=R,U=R+L;C<U;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new D,b=new D,A=new D,v=new D;function S(T){A.fromBufferAttribute(s,T),v.copy(A);let w=a[T];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(v,w);let R=b.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,w=i.count;T<w;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new ot(h,u,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tf=new D,Uv=new D,Fv=new ze,en=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tf.subVectors(i,t).cross(Uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fv.getNormalMatrix(e),s=this.coplanarPoint(Tf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ov=0,ls=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=So,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Yf,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new en().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var is=new D,Af=new D,Yl=new D,Zl=new D,Kn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Af.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(Af);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=Zl.dot(this.direction),l=-Zl.dot(Yl),c=Zl.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*l-a,h=o*a-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Af).addScaledVector(Yl,h),d}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,p=i.x-o.x,_=i.y-o.y,M=i.z-o.z,y=Math.abs(l),b=Math.abs(c),A=Math.abs(u),v,S,T,w,E,R,L,C,U,O,k,K;if(y>=b&&y>=A?(T=l,R=f,U=m,K=p,l>=0?(v=c,S=u,w=h,E=d,L=x,C=g,O=_,k=M):(v=u,S=c,w=d,E=h,L=g,C=x,O=M,k=_)):b>=A?(T=c,R=h,U=x,K=_,c>=0?(v=u,S=l,w=d,E=f,L=g,C=m,O=M,k=p):(v=l,S=u,w=f,E=d,L=m,C=g,O=p,k=M)):(T=u,R=d,U=g,K=M,u>=0?(v=l,S=c,w=f,E=h,L=m,C=x,O=p,k=_):(v=c,S=l,w=h,E=f,L=x,C=m,O=_,k=p)),T===0)return null;let V=v/T,Y=S/T,ie=1/T,pe=w-V*R,Me=E-Y*R,Z=L-V*U,Q=C-Y*U,oe=O-V*K,we=k-Y*K,ce=oe*Q-we*Z,Fe=pe*we-Me*oe,Mt=Z*Me-Q*pe;if(s){if(ce<0||Fe<0||Mt<0)return null}else if((ce<0||Fe<0||Mt<0)&&(ce>0||Fe>0||Mt>0))return null;let Pe=ce+Fe+Mt;if(Pe===0)return null;let $e=ie*(ce*R+Fe*U+Mt*K);return(Pe>0?$e<0:$e>0)?null:this.at($e/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ur=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qm=new Le,ar=new Kn,Kl=new cr,Ym=new D,Jl=new D,jl=new D,Ql=new D,Rf=new D,ec=new D,Zm=new D,tc=new D,Vn=class extends tn{constructor(e=new Ct,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Rf.fromBufferAttribute(f,e),o?ec.addScaledVector(Rf,u):ec.addScaledVector(Rf.sub(t),u))}t.add(ec)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Kl.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Kl,Ym)===null||ar.origin.distanceToSquared(Ym)>(e.far-e.near)**2))&&(qm.copy(r).invert(),ar.copy(e.ray).applyMatrix4(qm),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=M;y<b;y+=3){let A=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=nc(this,p,e,i,c,u,f,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=nc(this,o,e,i,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=M;y<b;y+=3){let A=y,v=y+1,S=y+2;s=nc(this,p,e,i,c,u,f,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,M=g+1,y=g+2;s=nc(this,o,e,i,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bv(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===vi,a),l===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tc);return c<t.near||c>t.far?null:{distance:c,point:tc.clone(),object:n}}function nc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Jl),n.getVertexPosition(l,jl),n.getVertexPosition(c,Ql);let u=Bv(n,e,t,i,Jl,jl,Ql,Zm);if(u){let f=new D;_n.getBarycoord(Zm,Jl,jl,Ql,f),s&&(u.uv=_n.getInterpolatedAttribute(s,a,l,c,f,new Re)),r&&(u.uv1=_n.getInterpolatedAttribute(r,a,l,c,f,new Re)),o&&(u.normal=_n.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};_n.getNormal(Jl,jl,Ql,h.normal),u.face=h,u.barycoord=f}return u}var Rc=class extends Hn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=hn,u=hn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=new cr,kv=new Re(.5,.5),ic=new D,Ds=class{constructor(e=new en,t=new en,i=new en,s=new en,r=new en,o=new en){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,p-m,b-_).normalize(),s[1].setComponents(c+o,d+u,p+m,b+_).normalize(),s[2].setComponents(c+a,d+f,p+x,b+M).normalize(),s[3].setComponents(c-a,d-f,p-x,b-M).normalize(),i)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,d-h,p-g,b-y).normalize();else if(s[4].setComponents(c-l,d-h,p-g,b-y).normalize(),t===li)s[5].setComponents(c+l,d+h,p+g,b+y).normalize();else if(t===co)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=kv.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ic.x=s.normal.x>0?e.max.x:e.min.x,ic.y=s.normal.y>0?e.max.y:e.min.y,ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Km=new Le,Cc=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ds),i[s].setFromProjectionMatrix(Km,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Oi=class extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new D,Pc=new D,Jm=new Le,la=new Kn,sc=new cr,Cf=new D,jm=new D,go=class extends tn{constructor(e=new Ct,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ic.fromBufferAttribute(t,s-1),Pc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ic.distanceTo(Pc);e.setAttribute("lineDistance",new zt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;Jm.copy(s).invert(),la.copy(e.ray).applyMatrix4(Jm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=u.getX(x),_=u.getX(x+1),M=rc(this,e,la,l,p,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=rc(this,e,la,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=rc(this,e,la,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=rc(this,e,la,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ic.fromBufferAttribute(a,s),Pc.fromBufferAttribute(a,r),t.distanceSqToSegment(Ic,Pc,Cf,jm)>i)return;Cf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:jm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Qm=new D,eg=new D,Ns=class extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Qm.fromBufferAttribute(t,s),eg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qm.distanceTo(eg);e.setAttribute("lineDistance",new zt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ya=class extends Hn{constructor(e=[],t=mr,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cs=class extends Hn{constructor(e,t,i=Si,s,r,o,a=hn,l=hn,c,u=os,f=1){if(u!==os&&u!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends cs{constructor(e,t=Si,i=mr,s,r,o=hn,a=hn,l,c=os){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_o=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function m(x,g,p,_,M,y,b,A,v,S,T){let w=y/v,E=b/S,R=y/2,L=b/2,C=A/2,U=v+1,O=S+1,k=0,K=0,V=new D;for(let Y=0;Y<O;Y++){let ie=Y*E-L;for(let pe=0;pe<U;pe++){let Me=pe*w-R;V[x]=Me*_,V[g]=ie*M,V[p]=C,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=A>0?1:-1,u.push(V.x,V.y,V.z),f.push(pe/v),f.push(1-Y/S),k+=1}}for(let Y=0;Y<S;Y++)for(let ie=0;ie<v;ie++){let pe=h+ie+U*Y,Me=h+ie+U*(Y+1),Z=h+(ie+1)+U*(Y+1),Q=h+(ie+1)+U*Y;l.push(pe,Me,Q),l.push(Me,Z,Q),K+=6}a.addGroup(d,K,T),d+=K,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oc=new D,ac=new D,If=new D,lc=new _n,Ma=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(oo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h=new Map,d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=lc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),lc.getNormal(If),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=f[_],b=f[M],A=lc[u[_]],v=lc[u[M]],S=`${y}_${b}`,T=`${b}_${y}`,w=h.get(T);w?(If.dot(w.normal)<=r&&(d.push(A.x,A.y,A.z),d.push(v.x,v.y,v.z)),h.set(T,null)):h.has(S)||h.set(S,{index0:c[_],index1:c[M],normal:If.clone()})}}for(let m of h.values())if(m){let{index0:x,index1:g}=m;oc.fromBufferAttribute(a,x),ac.fromBufferAttribute(a,g),d.push(oc.x,oc.y,oc.z),d.push(ac.x,ac.y,ac.z)}this.setAttribute("position",new zt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ba=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*h-o;for(let M=0;M<c;M++){let y=M*f-r;m.push(y,-_,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),b=_+1+c*(p+1),A=_+1+c*p;d.push(M,y,A),d.push(y,b,A)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var wa=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new D,h=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],M=p/i,y=o+M*a,b=e*Math.cos(y),A=Math.sqrt(e*e-b*b),v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let T=S/t,w=s+T*r;f.x=-A*Math.cos(w),f.y=b,f.z=A*Math.sin(w),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(T+v,1-M),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let M=u[p][_+1],y=u[p][_],b=u[p+1][_],A=u[p+1][_+1];(p!==0||o>0)&&d.push(M,y,A),(p!==i-1||l<Math.PI)&&d.push(y,b,A)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function _r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(tg(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(tg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=_r(n[t]);for(let s in i)e[s]=i[s]}return e}function tg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var jg={clone:_r,merge:Cn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ea=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dc=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends Us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:r=e,a=2*t-i;break;case Ff:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uf:o=e,l=2*i-t;break;case Ff:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,M=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+_*o[c+b]+M*o[l+b]+y*o[f+b];return r}},Fc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Oc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends Us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],p=d*h+m*2,_=f[p],M=f[p+1],y=e*h+m*2,b=u[y],A=u[y+1],v=Wv(i,t,_,b,s);r[m]=Qg(v,x,M,A,g)}return r}};function Qg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Gv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Wv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Qg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Gv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),cc(e.settings)&&(i.settings={inTangents:to(e.settings.inTangents,Array),outTangents:to(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case wc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break;case Df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return Df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;cc(this.settings)&&(ng(this.settings.inTangents,e),ng(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;cc(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ov(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let x=t[f+m];if(x!==t[h+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ng(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ig(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=wc;var Fs=class extends Jn{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ha;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="color";var zc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="number";var Hc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Jn{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ha;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="vector";var Of={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(sg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!sg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function sg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new Gc,hr=class{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},Bf=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends hr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Of.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:i,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ss[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){f.read().then(({done:M,value:y})=>{if(M)p.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let A=0,v=u.length;A<v;A++){let S=u[A];S.onProgress&&S.onProgress(b)}p.enqueue(y),_()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Bf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Of.add(`file:${e}`,c);let u=ss[e];delete ss[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ra=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Ra{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pf=new Le,rg=new D,og=new D,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rg.setFromMatrixPosition(e.matrixWorld),t.position.copy(rg),og.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(og),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uc=new D,hc=new Yn,Ni=new D,Ia=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,hc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uc,hc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new D,ag=new Re,lg=new Re,On=class extends Ia{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,ag,lg),t.subVectors(lg,ag)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fr=class extends Ia{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kf=class extends Wc{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var no=-90,io=1,xo=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(no,io,e,t);s.layers=this.layers,this.add(s);let r=new On(no,io,e,t);r.layers=this.layers,this.add(r);let o=new On(no,io,e,t);o.layers=this.layers,this.add(o);let a=new On(no,io,e,t);a.layers=this.layers,this.add(a);let l=new On(no,io,e,t);l.layers=this.layers,this.add(l);let c=new On(no,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$c=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vd="\\[\\]\\.:\\/",$v=new RegExp("["+vd+"]","g"),Sd="[^"+vd+"]",Xv="[^"+vd.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",Sd),Yv=/(WCOD+)?/.source.replace("WCOD",Xv),Zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),Jv=new RegExp("^"+qv+Yv+Zv+Kv+"$"),jv=["material","materials","bones","map"],zf=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($v,"")}static parseTrackName(e){let t=Jv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=zf;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HR=new Float32Array(1);var cg=new Le,La=class{constructor(e,t,i=0,s=1/0){this.ray=new Kn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cg),this}intersectObject(e,t=!0,i=[]){return Hf(e,this,i,t),i.sort(ug),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hf(e[s],this,i,t);return i.sort(ug),i}};function ug(n,e){return n.distance-e.distance}function Hf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hf(r[o],e,t,!0)}}var Da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},yo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ad=class Ad{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ad.prototype.isMatrix2=!0;var Vf=Ad;var hg=new D,fc=new D,so=new D,ro=new D,Lf=new D,Qv=new D,eS=new D,xn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){hg.subVectors(e,this.start),fc.subVectors(this.end,this.start);let i=fc.dot(fc);if(i===0)return 0;let r=fc.dot(hg)/i;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Qv,i=eS){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;so.subVectors(c,a),ro.subVectors(u,l),Lf.subVectors(a,l);let f=so.dot(so),h=ro.dot(ro),d=ro.dot(Lf);if(f<=s&&h<=s)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(f<=s)r=0,o=d/h,o=We(o,0,1);else{let m=so.dot(Lf);if(h<=s)o=0,r=We(-m/f,0,1);else{let x=so.dot(ro),g=f*h-x*x;g!==0?r=We((x*d-m*h)/g,0,1):r=0,o=(x*r+d)/h,o<0?(o=0,r=We(-m/f,0,1)):o>1&&(o=1,r=We((x-m)/f,0,1))}}return t.copy(a).addScaledVector(so,r),i.copy(l).addScaledVector(ro,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Na=class extends Ns{constructor(e=10,t=10,i=4473924,s=8947848){i=new Be(i),s=new Be(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,d=0,m=-a;h<=t;h++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=h===r?i:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let u=new Ct;u.setAttribute("position",new zt(l,3)),u.setAttribute("color",new zt(c,3));let f=new Oi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Ua=class extends xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Md(n,e,t,i){let s=tS(i);switch(t){case ld:return n*e;case ud:return n*e/s.components*s.byteLength;case Qc:return n*e/s.components*s.byteLength;case ks:return n*e*2/s.components*s.byteLength;case eu:return n*e*2/s.components*s.byteLength;case cd:return n*e*3/s.components*s.byteLength;case wi:return n*e*4/s.components*s.byteLength;case tu:return n*e*4/s.components*s.byteLength;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:case ru:return Math.max(n,16)*Math.max(e,8)/4;case nu:case su:return Math.max(n,8)*Math.max(e,8)/2;case ou:case au:case cu:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lu:case Va:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tu:case Au:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cu:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ga:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tS(n){switch(n){case Gn:case sd:return{byteLength:1,components:1};case bo:case rd:case bi:return{byteLength:2,components:1};case Jc:case jc:return{byteLength:2,components:4};case Si:case Kc:case Mi:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function M0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function lS(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uS=`#ifdef USE_ALPHAHASH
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
#endif`,hS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mS=`#ifdef USE_AOMAP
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
#endif`,gS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_S=`#ifdef USE_BATCHING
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
#endif`,xS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MS=`#ifdef USE_IRIDESCENCE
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
#endif`,bS=`#ifdef USE_BUMPMAP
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
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,CS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,PS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,LS=`#define PI 3.141592653589793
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
} // validated`,DS=`vec3 transformedNormal = objectNormal;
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
#endif`,NS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,US=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BS="gl_FragColor = linearToOutputTexel( gl_FragColor );",kS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zS=`#ifdef USE_ENVMAP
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
#endif`,HS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,VS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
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
#endif`,$S=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,YS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZS=`#ifdef USE_GRADIENTMAP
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
}`,KS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rM=`PhysicalMaterial material;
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
#endif`,oM=`uniform sampler2D dfgLUT;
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
}`,aM=`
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
#endif`,lM=`#if defined( RE_IndirectDiffuse )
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
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_M=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xM=`#if defined( USE_POINTS_UV )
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
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MM=`#if defined( USE_MORPHCOLORS )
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
#endif`,bM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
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
#endif`,EM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PM=`#ifdef USE_NORMALMAP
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
#endif`,LM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qM=`float getShadowMask() {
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
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZM=`#ifdef USE_SKINNING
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
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JM=`#ifdef USE_SKINNING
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
#endif`,jM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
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
#endif`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cb=`uniform sampler2D t2D;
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform float backgroundBlurriness;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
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
}`,mb=`#if DEPTH_PACKING == 3200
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
}`,gb=`#define DISTANCE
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
}`,_b=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`uniform float scale;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,wb=`#define LAMBERT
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
}`,Eb=`#define LAMBERT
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
}`,Tb=`#define MATCAP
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
}`,Ab=`#define MATCAP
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
}`,Rb=`#define NORMAL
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
}`,Cb=`#define NORMAL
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
}`,Ib=`#define PHONG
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
}`,Pb=`#define PHONG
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
}`,Lb=`#define STANDARD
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
}`,Db=`#define STANDARD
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
}`,Nb=`#define TOON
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
}`,Ub=`#define TOON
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
}`,Fb=`uniform float size;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Bb=`#include <common>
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
}`,kb=`uniform vec3 color;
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
}`,zb=`uniform float rotation;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:cS,alphahash_pars_fragment:uS,alphamap_fragment:hS,alphamap_pars_fragment:fS,alphatest_fragment:dS,alphatest_pars_fragment:pS,aomap_fragment:mS,aomap_pars_fragment:gS,batching_pars_vertex:_S,batching_vertex:xS,begin_vertex:yS,beginnormal_vertex:vS,bsdfs:SS,iridescence_fragment:MS,bumpmap_pars_fragment:bS,clipping_planes_fragment:wS,clipping_planes_pars_fragment:ES,clipping_planes_pars_vertex:TS,clipping_planes_vertex:AS,color_fragment:RS,color_pars_fragment:CS,color_pars_vertex:IS,color_vertex:PS,common:LS,defaultnormal_vertex:DS,displacementmap_pars_vertex:NS,displacementmap_vertex:US,emissivemap_fragment:FS,emissivemap_pars_fragment:OS,colorspace_fragment:BS,colorspace_pars_fragment:kS,envmap_fragment:zS,envmap_common_pars_fragment:HS,envmap_pars_fragment:VS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:eM,envmap_vertex:WS,fog_vertex:$S,fog_pars_vertex:XS,fog_fragment:qS,fog_pars_fragment:YS,gradientmap_pars_fragment:ZS,lightmap_pars_fragment:KS,lights_lambert_fragment:JS,lights_lambert_pars_fragment:jS,lights_pars_begin:QS,lights_toon_fragment:tM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:sM,lights_physical_fragment:rM,lights_physical_pars_fragment:oM,lights_fragment_begin:aM,lights_fragment_maps:lM,lights_fragment_end:cM,lightprobes_pars_fragment:uM,logdepthbuf_fragment:hM,logdepthbuf_pars_fragment:fM,logdepthbuf_pars_vertex:dM,logdepthbuf_vertex:pM,map_fragment:mM,map_pars_fragment:gM,map_particle_fragment:_M,map_particle_pars_fragment:xM,metalnessmap_fragment:yM,metalnessmap_pars_fragment:vM,morphinstance_vertex:SM,morphcolor_vertex:MM,morphnormal_vertex:bM,morphtarget_pars_vertex:wM,morphtarget_vertex:EM,normal_fragment_begin:TM,normal_fragment_maps:AM,normal_pars_fragment:RM,normal_pars_vertex:CM,normal_vertex:IM,normalmap_pars_fragment:PM,clearcoat_normal_fragment_begin:LM,clearcoat_normal_fragment_maps:DM,clearcoat_pars_fragment:NM,iridescence_pars_fragment:UM,opaque_fragment:FM,packing:OM,premultiplied_alpha_fragment:BM,project_vertex:kM,dithering_fragment:zM,dithering_pars_fragment:HM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:GM,shadowmap_pars_fragment:WM,shadowmap_pars_vertex:$M,shadowmap_vertex:XM,shadowmask_pars_fragment:qM,skinbase_vertex:YM,skinning_pars_vertex:ZM,skinning_vertex:KM,skinnormal_vertex:JM,specularmap_fragment:jM,specularmap_pars_fragment:QM,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:sb,uv_pars_vertex:rb,uv_vertex:ob,worldpos_vertex:ab,background_vert:lb,background_frag:cb,backgroundCube_vert:ub,backgroundCube_frag:hb,cube_vert:fb,cube_frag:db,depth_vert:pb,depth_frag:mb,distance_vert:gb,distance_frag:_b,equirect_vert:xb,equirect_frag:yb,linedashed_vert:vb,linedashed_frag:Sb,meshbasic_vert:Mb,meshbasic_frag:bb,meshlambert_vert:wb,meshlambert_frag:Eb,meshmatcap_vert:Tb,meshmatcap_frag:Ab,meshnormal_vert:Rb,meshnormal_frag:Cb,meshphong_vert:Ib,meshphong_frag:Pb,meshphysical_vert:Lb,meshphysical_frag:Db,meshtoon_vert:Nb,meshtoon_frag:Ub,points_vert:Fb,points_frag:Ob,shadow_vert:Bb,shadow_frag:kb,sprite_vert:zb,sprite_frag:Hb},ve={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Hi={basic:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Cn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Cn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Cn([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Cn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Cn([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Cn([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Cn([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Cn([ve.lights,ve.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Hi.physical={uniforms:Cn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Du={r:0,b:0,g:0},Vb=new Le,b0=new ze;b0.set(-1,0,0,0,1,0,0,0,1);function Gb(n,e,t,i,s,r){let o=new Be(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(_){let M=!1,y=d(_);y===null?g(o,a):y&&y.isColor&&(g(y,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Vn(new _o(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:_r(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(b0),c.material.toneMapped=tt.getTransfer(y.colorSpace)!==xt,(u!==y||f!==y.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Vn(new ba(2,2),new Bi({name:"BackgroundMaterial",uniforms:_r(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(Du,yd(n)),t.buffers.color.setClear(Du.r,Du.g,Du.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:x,dispose:p}}function Wb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(E,R,L,C,U){let O=!1,k=f(E,C,L,R);r!==k&&(r=k,c(r.object)),O=d(E,C,L,U),O&&m(E,C,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(E,R,L,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,R,L,C){let U=C.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let k=E.isInstancedMesh===!0?E.id:0,K=O[k];K===void 0&&(K={},O[k]=K);let V=K[L.id];V===void 0&&(V={},K[L.id]=V);let Y=V[U];return Y===void 0&&(Y=h(l()),V[U]=Y),Y}function h(E){let R=[],L=[],C=[];for(let U=0;U<t;U++)R[U]=0,L[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:E,attributes:{},index:null}}function d(E,R,L,C){let U=r.attributes,O=R.attributes,k=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let ie=U[V],pe=O[V];if(pe===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function m(E,R,L,C){let U={},O=R.attributes,k=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let ie=O[V];ie===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor));let pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),U[V]=pe,k++}r.attributes=U,r.attributesNum=k,r.index=C}function x(){let E=r.newAttributes;for(let R=0,L=E.length;R<L;R++)E[R]=0}function g(E){p(E,0)}function p(E,R){let L=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;L[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),U[E]!==R&&(n.vertexAttribDivisor(E,R),U[E]=R)}function _(){let E=r.newAttributes,R=r.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==E[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function M(E,R,L,C,U,O,k){k===!0?n.vertexAttribIPointer(E,R,L,U,O):n.vertexAttribPointer(E,R,L,C,U,O)}function y(E,R,L,C){x();let U=C.attributes,O=L.getAttributes(),k=R.defaultAttributeValues;for(let K in O){let V=O[K];if(V.location>=0){let Y=U[K];if(Y===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){let ie=Y.normalized,pe=Y.itemSize,Me=e.get(Y);if(Me===void 0)continue;let Z=Me.buffer,Q=Me.type,oe=Me.bytesPerElement,we=Q===n.INT||Q===n.UNSIGNED_INT||Y.gpuType===Kc;if(Y.isInterleavedBufferAttribute){let ce=Y.data,Fe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Mt=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe,ce.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)g(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Pe=0;Pe<V.locationSize;Pe++)M(V.location+Pe,pe/V.locationSize,Q,ie,Fe*oe,(Mt+pe/V.locationSize*Pe)*oe,we)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)p(V.location+ce,Y.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<V.locationSize;ce++)g(V.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ce=0;ce<V.locationSize;ce++)M(V.location+ce,pe/V.locationSize,Q,ie,pe*oe,pe/V.locationSize*ce*oe,we)}}else if(k!==void 0){let ie=k[K];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(V.location,ie);break;case 3:n.vertexAttrib3fv(V.location,ie);break;case 4:n.vertexAttrib4fv(V.location,ie);break;default:n.vertexAttrib1fv(V.location,ie)}}}}_()}function b(){T();for(let E in i){let R=i[E];for(let L in R){let C=R[L];for(let U in C){let O=C[U];for(let k in O)u(O[k].object),delete O[k];delete C[U]}}delete i[E]}}function A(E){if(i[E.id]===void 0)return;let R=i[E.id];for(let L in R){let C=R[L];for(let U in C){let O=C[U];for(let k in O)u(O[k].object),delete O[k];delete C[U]}}delete i[E.id]}function v(E){for(let R in i){let L=i[R];for(let C in L){let U=L[C];if(U[E.id]===void 0)continue;let O=U[E.id];for(let k in O)u(O[k].object),delete O[k];delete U[E.id]}}}function S(E){for(let R in i){let L=i[R],C=E.isInstancedMesh===!0?E.id:0,U=L[C];if(U!==void 0){for(let O in U){let k=U[O];for(let K in k)u(k[K].object),delete k[K];delete U[O]}delete L[C],Object.keys(L).length===0&&delete i[R]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function $b(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==wi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==Mi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:A}}function qb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new en,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,M=_*4,y=p.clippingState||null;l.value=y,y=u(m,h,M,d);for(let b=0;b!==M;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xa=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _o(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:dr});r.uniforms.tEquirect.value=t;let o=new Vn(s,r),a=t.minFilter;return t.minFilter===us&&(t.minFilter=Bn),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},t0=256,Yb=3,Zb=20,w0=256,E0=16,Kb=3,Jb=new D,jb=new Be,Uu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new Vn(new _o(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(jb));let g=new xo(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t0,_d(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===Mo?this._setSize(e.image.length===0?t0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=n0(e,!1,!1),i=Math.log2(e)-Yb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=n0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===Mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qb(),this._integrationMaterial=ew());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/E0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Kb)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(w0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function n0(n,e,t){return new Xa(n,{minFilter:us,generateMipmaps:e,type:bi,colorSpace:fa,depthBuffer:t})}function qa(n,e,t){return new Bi({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:yn,blending:dr,depthTest:!1,depthWrite:!1})}function Qb(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w0}u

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
	`)}function ew(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E0}},`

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
	`)}function tw(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zb}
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
	`)}function i0(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s0(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===qc||d===Yc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Xa(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===qc||d===Yc,x=d===mr||d===Mo;if(m||x){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Uu(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Uu(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===qc?h.mapping=mr:d===Yc&&(h.mapping=Mo),h}function l(h){let d=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function iw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ca("WebGLRenderer: "+i+" extension not supported."),s}}}function sw(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?xa:_a,y=new M(Math.ceil(_/3)*6,1),b=y.array;if(x!==null){let v=x.array;p=x.version;for(let S=0,T=0;S<_;S+=3){let w=v[S+0],E=v[S+1],R=v[S+2];b[T++]=w,b[T++]=E,b[T++]=E,b[T++]=R,b[T++]=R,b[T++]=w}}else{p=g.version;for(let v=0,S=0;v<_;v+=3){let T=v+0,w=v+1,E=v+2;b[S++]=T,b[S++]=w,b[S++]=w,b[S++]=E,b[S++]=E,b[S++]=T}}y.version=p;let A=r.get(m);A&&e.remove(A),r.set(m,y)}function h(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function rw(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*o,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ow(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function aw(n,e,t){let i=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let T=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*b*4*f),v=new ma(A,y,b,f);v.type=Mi,v.needsUpdate=!0;let S=M*4;for(let w=0;w<f;w++){let E=g[w],R=p[w],L=_[w],C=y*b*4*w;for(let U=0;U<E.count;U++){let O=U*S;d===!0&&(s.fromBufferAttribute(E,U),A[C+O+0]=s.x,A[C+O+1]=s.y,A[C+O+2]=s.z,A[C+O+3]=0),m===!0&&(s.fromBufferAttribute(R,U),A[C+O+4]=s.x,A[C+O+5]=s.y,A[C+O+6]=s.z,A[C+O+7]=0),x===!0&&(s.fromBufferAttribute(L,U),A[C+O+8]=s.x,A[C+O+9]=s.y,A[C+O+10]=s.z,A[C+O+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Re(y,b)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function lw(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var cw={[Kf]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[jf]:"CINEON_TONE_MAPPING",[Qf]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function uw(n,e,t,i,s,r){let o=new Zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ct;u.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new zt([0,2,0,0,2,0],2));let f=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Vn(u,f),d=new fr(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,M=[],y=!1;this.setSize=function(b,A){o.setSize(b,A),a!==null&&a.setSize(b,A),l!==null&&l.setSize(b,A);for(let v=0;v<M.length;v++){let S=M[v];S.setSize&&S.setSize(b,A)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let A=o.width,v=o.height;M.length>0&&a===null&&(a=new Zn(A,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(A,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(T=>T.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new cs(A,v),r===!0&&(c.format=hs,c.type=gr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let T=0;T<M.length;T++){let w=M[T];w.setSize&&w.setSize(A,v),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,A){if(g||b.toneMapping===ki&&M.length===0)return!1;if(_=A,A!==null){let v=A.width,S=A.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=ki,!0},this.hasRenderPass=function(){return y},this.end=function(b,A){b.toneMapping=p,g=!0;let v=o,S=a;for(let T=0;T<M.length;T++){let w=M[T];w.enabled!==!1&&(w.render(b,S,v,A),w.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},tt.getTransfer(m)===xt&&(f.defines.SRGB_TRANSFER="");let T=cw[x];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(_),b.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var T0=new Hn,A0=new cs(1,1),R0=new va(1),C0=new ma,I0=new Ac,P0=new ya,r0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function To(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bu(n,e){let t=o0[e];t===void 0&&(t=new Int32Array(e),o0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function mw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),sn(t,i)}}function gw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),sn(t,i)}}function _w(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;a0.set(i),n.uniformMatrix4fv(this.addr,!1,a0),sn(t,i)}}function xw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function Mw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function Ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function ku(n){return n.version===0&&(n.compareFunction=dd,n.needsUpdate=!0),n}function Tw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ku(A0):r=T0,t.setTexture2D(e||r,s)}function Aw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||I0,s)}function Rw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ku(R0):r=P0,t.setTextureCube(e||r,s)}function Cw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||C0,s)}function Iw(n){switch(n){case 5126:return hw;case 35664:return fw;case 35665:return dw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return _w;case 5124:case 35670:return xw;case 35667:case 35671:return yw;case 35668:case 35672:return vw;case 35669:case 35673:return Sw;case 5125:return Mw;case 36294:return bw;case 36295:return ww;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Aw;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Cw}}function Pw(n,e){n.uniform1fv(this.addr,e)}function Lw(n,e){let t=To(e,this.size,2);n.uniform2fv(this.addr,t)}function Dw(n,e){let t=To(e,this.size,3);n.uniform3fv(this.addr,t)}function Nw(n,e){let t=To(e,this.size,4);n.uniform4fv(this.addr,t)}function Uw(n,e){let t=To(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fw(n,e){let t=To(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ow(n,e){let t=To(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bw(n,e){n.uniform1iv(this.addr,e)}function kw(n,e){n.uniform2iv(this.addr,e)}function zw(n,e){n.uniform3iv(this.addr,e)}function Hw(n,e){n.uniform4iv(this.addr,e)}function Vw(n,e){n.uniform1uiv(this.addr,e)}function Gw(n,e){n.uniform2uiv(this.addr,e)}function Ww(n,e){n.uniform3uiv(this.addr,e)}function $w(n,e){n.uniform4uiv(this.addr,e)}function Xw(n,e,t){let i=this.cache,s=e.length,r=Bu(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ku(A0):o=T0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function qw(n,e,t){let i=this.cache,s=e.length,r=Bu(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||I0,r[o])}function Yw(n,e,t){let i=this.cache,s=e.length,r=Bu(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ku(R0):o=P0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zw(n,e,t){let i=this.cache,s=e.length,r=Bu(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||C0,r[o])}function Kw(n){switch(n){case 5126:return Pw;case 35664:return Lw;case 35665:return Dw;case 35666:return Nw;case 35674:return Uw;case 35675:return Fw;case 35676:return Ow;case 5124:case 35670:return Bw;case 35667:case 35671:return kw;case 35668:case 35672:return zw;case 35669:case 35673:return Hw;case 5125:return Vw;case 36294:return Gw;case 36295:return Ww;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return Xw;case 35679:case 36299:case 36307:return qw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return Zw}}var Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Iw(t.type)}},Pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kw(t.type)}},Ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function u0(n,e){n.seq.push(e),n.map[e.id]=e}function Jw(n,e,t){let i=n.name,s=i.length;for(Rd.lastIndex=0;;){let r=Rd.exec(i),o=Rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){u0(t,c===void 0?new Id(a,n,e):new Pd(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ld(a),u0(t,f)),t=f}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Jw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function h0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jw=37297,Qw=0;function eE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var f0=new ze;function tE(n){tt._getMatrix(f0,tt.workingColorSpace,n);let e=`mat3( ${f0.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case da:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function d0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eE(n.getShaderSource(e),a)}else return r}function nE(n,e){let t=tE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iE={[Kf]:"Linear",[Jf]:"Reinhard",[jf]:"Cineon",[Qf]:"ACESFilmic",[td]:"AgX",[nd]:"Neutral",[ed]:"Custom"};function sE(n,e){let t=iE[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nu=new D;function rE(){tt.getLuminanceCoefficients(Nu);let n=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function aE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $a(n){return n!==""}function p0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function m0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(n){return n.replace(cE,uE)}function uE(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dd(t)}var hE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(n){return n.replace(hE,fE)}function fE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dE={[Fa]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function pE(n){return dE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mE={[Mo]:"ENVMAP_MODE_REFRACTION"};function gE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _E={[Zf]:"ENVMAP_BLENDING_MULTIPLY",[Dg]:"ENVMAP_BLENDING_MIX",[Ng]:"ENVMAP_BLENDING_ADD"};function xE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_E[n.combine]||"ENVMAP_BLENDING_NONE"}function yE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=pE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gE(t),f=xE(t),h=oE(t),d=aE(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($a).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($a).join(`
`),g.length>0&&(g+=`
`)):(x=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),g=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ki?sE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,nE("linearToOutputTexel",t.outputColorSpace),rE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=Dd(o),o=p0(o,t),o=m0(o,t),a=Dd(a),a=p0(a,t),a=m0(a,t),o=g0(o),a=g0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+o,M=p+g+a,y=h0(s,s.VERTEX_SHADER,_),b=h0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(w){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",C=E.trim(),U=R.trim(),O=L.trim(),k=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,b);else{let V=d0(s,y,"vertex"),Y=d0(s,b,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+V+`
`+Y)}else C!==""?Ue("WebGLProgram: Program Info Log:",C):(U===""||O==="")&&(K=!1);K&&(w.diagnostics={runnable:k,programLog:C,vertexShader:{log:U,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(y),s.deleteShader(b),v=new Eo(s,m),S=lE(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,jw)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var vE=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ud(e),t.set(e,i)),i}},Ud=class{constructor(e){this.id=vE++,this.code=e,this.usedTimes=0}};function SE(n){return n===ks||n===Va||n===Ga}function ME(n,e,t,i,s,r){let o=new po,a=new Nd,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,T,w,E,R){let L=w.fog,C=E.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||U,O),K=h[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ie=Y!==void 0?Y.length:0,pe=0;C.morphAttributes.position!==void 0&&(pe=1),C.morphAttributes.normal!==void 0&&(pe=2),C.morphAttributes.color!==void 0&&(pe=3);let Me,Z,Q,oe;if(K){let ye=Hi[K];Me=ye.vertexShader,Z=ye.fragmentShader}else{Me=v.vertexShader,Z=v.fragmentShader;let ye=a.getVertexShaderStage(v),bt=a.getFragmentShaderStage(v);a.update(v,ye,bt),Q=ye.id,oe=bt.id}let we=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Fe=E.isInstancedMesh===!0,Mt=E.isBatchedMesh===!0,Pe=!!v.map,$e=!!v.matcap,ct=!!k,Je=ct&&k.isPMREMTexture===!0,Yt=!!v.aoMap,$t=!!v.lightMap,mn=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,Di=!!v.displacementMap,an=!!v.emissiveMap,ii=!!v.metalnessMap,si=!!v.roughnessMap,ri=v.anisotropy>0,G=v.clearcoat>0,oi=v.diffuseRoughness>0,Bt=v.dispersion>0,kt=v.retroreflectivity>0,xe=v.iridescence>0,Qt=v.sheen>0,Oe=v.transmission>0,Ve=ri&&!!v.anisotropyMap,N=G&&!!v.clearcoatMap,I=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,re=oi&&!!v.diffuseRoughnessMap,se=xe&&!!v.iridescenceMap,ue=xe&&!!v.iridescenceThicknessMap,ge=Qt&&!!v.sheenColorMap,ee=Qt&&!!v.sheenRoughnessMap,te=!!v.specularMap,fe=!!v.specularColorMap,B=!!v.specularIntensityMap,ne=Oe&&!!v.transmissionMap,j=Oe&&!!v.thicknessMap,de=!!v.gradientMap,le=!!v.alphaMap,he=v.alphaTest>0,Ie=!!v.alphaHash,Ye=!!v.extensions,ae=ki;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ne=Je?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Me,fragmentShader:Z,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Mt,batchingColor:Mt&&E._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&E.instanceColor!==null,instancingMorph:Fe&&E.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:$e,envMap:ct,envMapMode:ct&&k.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ne.length-1:null,envMapSize:Je?Ne[0].width:null,aoMap:Yt,lightMap:$t,bumpMap:mn,normalMap:Et,displacementMap:Di,emissiveMap:an,normalMapObjectSpace:Et&&v.normalMapType===Og,normalMapTangentSpace:Et&&v.normalMapType===Lu,packedNormalMap:Et&&v.normalMapType===Lu&&SE(v.normalMap.format),metalnessMap:ii,roughnessMap:si,anisotropy:ri,anisotropyMap:Ve,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:I,clearcoatRoughnessMap:X,diffuseRoughness:oi,diffuseRoughnessMap:re,dispersion:Bt,retroreflection:kt,iridescence:xe,iridescenceMap:se,iridescenceThicknessMap:ue,sheen:Qt,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:B,transmission:Oe,transmissionMap:ne,thicknessMap:j,gradientMap:de,opaque:v.transparent===!1&&v.blending===So&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Ie,combine:v.combine,mapUv:Pe&&d(v.map.channel),aoMapUv:Yt&&d(v.aoMap.channel),lightMapUv:$t&&d(v.lightMap.channel),bumpMapUv:mn&&d(v.bumpMap.channel),normalMapUv:Et&&d(v.normalMap.channel),displacementMapUv:Di&&d(v.displacementMap.channel),emissiveMapUv:an&&d(v.emissiveMap.channel),metalnessMapUv:ii&&d(v.metalnessMap.channel),roughnessMapUv:si&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(v.sheenRoughnessMap.channel),specularMapUv:te&&d(v.specularMap.channel),specularColorMapUv:fe&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:ne&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:le&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Et||ri),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(Pe||le),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:an&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fn,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)S.push(T),S.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(S,v),p(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=h[v.type],T;if(S){let w=Hi[S];T=jg.clone(w.uniforms)}else T=v.uniforms;return T}function M(v,S){let T=u.get(S);return T!==void 0?++T.usedTimes:(T=new yE(n,S,v,s),c.push(T),u.set(S,T)),T}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:A}}function bE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function wE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function x0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function y0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,x,g,p){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=m,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=p),e++,_}function l(h,d,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let M=a(h,d,m,x,g,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(h,d,m,x,g,p){let _=a(h,d,m,x,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||wE),i.length>1&&i.sort(d||x0),s.length>1&&s.sort(d||x0)}function f(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function EE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new y0,n.set(i,[o])):s>=r.length?(o=new y0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function TE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function AE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var RE=0;function CE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function IE(n){let e=new TE,t=AE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Le,o=new Le;function a(c){let u=0,f=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,M=0,y=0,b=0,A=0,v=0,S=0,T=0,w=0;c.sort(CE);for(let R=0,L=c.length;R<L;R++){let C=c[R],U=C.color,O=C.intensity,k=C.distance,K=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ks?K=C.shadow.map.texture:K=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*O,f+=U.g*O,h+=U.b*O;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],O);w++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,ie=t.get(C);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=K;let pe=Y.getViewportCount();for(let Me=0;Me<pe;Me++)i.sunShadowMatrix[x+Me]=Y.getMatrix(Me),i.sunShadowCascade[x+Me]=Y._cascadeData[Me];x+=pe,m++}i.sun[d]=V,d++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,ie=t.get(C);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=V,g++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(U).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;let Y=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Y.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=Y.matrix,C.castShadow){let ie=t.get(C);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=K,v++}_++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(U).multiplyScalar(O),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=V,M++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Y=C.shadow,ie=t.get(C);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=C.shadow.matrix,A++}i.point[p]=V,p++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(O),V.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[y]=V,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let E=i.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==b||E.numPointShadows!==A||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,E.sunLength=d,E.directionalLength=g,E.pointLength=p,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=b,E.numPointShadows=A,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=w,i.version=RE++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(y.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function v0(n){let e=new IE(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new v0(n),e.set(s,[a])):r>=o.length?(a=new v0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DE=`uniform sampler2D shadow_pass;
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
}`,NE=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],UE=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],S0=new Le,Wa=new D,Cd=new D;function FE(n,e,t){let i=new Ds,s=new Re,r=new Re,o=new Ht,a=new Dc,l=new Nc,c={},u=t.maxTextureSize,f={[vi]:yn,[yn]:vi,[fn]:fn},h=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:LE,fragmentShader:DE}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vn(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let p=this.type;this.render=function(A,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===pg&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let T=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(dr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=p!==this.type;L&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=A.length;C<U;C++){let O=A[C],k=O.shadow;if(k===void 0){Ue("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vo){if(O.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Zn(s.x,s.y,{format:ks,type:bi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new cs(s.x,s.y,Mi),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=os,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn}else O.isPointLight?(k.map=new Xa(s.x),k.map.depthTexture=new va(s.x,Si)):(k.map=new Zn(s.x,s.y),k.map.depthTexture=new cs(s.x,s.y,Si)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=os,this.type===Fa?(k.map.depthTexture.compareFunction=V?fd:hd,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,S);let ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let pe=0;pe<Y;pe++){let Me=k.getCamera(pe);if(O.isPointLight){let Z=k.camera,Q=k.matrix,oe=O.distance||Z.far;oe!==Z.far&&(Z.far=oe,Z.updateProjectionMatrix()),Wa.setFromMatrixPosition(O.matrixWorld),Z.position.copy(Wa),Cd.copy(Z.position),Cd.add(NE[pe]),Z.up.copy(UE[pe]),Z.lookAt(Cd),Z.updateMatrixWorld(),Q.makeTranslation(-Wa.x,-Wa.y,-Wa.z),S0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(S0,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(pe);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(o)}i=k.getFrustum(pe),y(v,S,Me,O,ie,this.type)}k.isPointLightShadow!==!0&&this.type===vo&&_(k,S),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,w,E)};function _(A,v){let S=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Zn(s.x,s.y,{format:ks,type:bi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,S,h,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function M(A,v,S,T){let w=null,E=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)w=E;else if(w=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=w.uuid,L=v.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let U=C[L];U===void 0&&(U=w.clone(),C[L]=U,v.addEventListener("dispose",b)),w=U}if(w.visible=v.visible,w.wireframe=v.wireframe,T===vo?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:f[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=S}return w}function y(A,v,S,T,w,E){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===vo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let C=e.update(A),U=A.material;if(Array.isArray(U)){let O=C.groups;for(let k=0,K=O.length;k<K;k++){let V=O[k],Y=U[V.materialIndex];if(Y&&Y.visible){let ie=M(A,Y,T,E);A.onBeforeShadow(n,A,v,S,C,ie,V),n.renderBufferDirect(S,null,C,ie,A,V),A.onAfterShadow(n,A,v,S,C,ie,V)}}}else if(U.visible){let O=M(A,U,T,E);A.onBeforeShadow(n,A,v,S,C,O,null),n.renderBufferDirect(S,null,C,O,A,null),A.onAfterShadow(n,A,v,S,C,O,null)}}let L=A.children;for(let C=0,U=L.length;C<U;C++)y(L[C],v,S,T,w,E)}function b(A){A.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],w=A.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function OE(n,e){function t(){let B=!1,ne=new Ht,j=null,de=new Ht(0,0,0,0);return{setMask:function(le){j!==le&&!B&&(n.colorMask(le,le,le,le),j=le)},setLocked:function(le){B=le},setClear:function(le,he,Ie,Ye,ae){ae===!0&&(le*=Ye,he*=Ye,Ie*=Ye),ne.set(le,he,Ie,Ye),de.equals(ne)===!1&&(n.clearColor(le,he,Ie,Ye),de.copy(ne))},reset:function(){B=!1,j=null,de.set(-1,0,0,0)}}}function i(){let B=!1,ne=!1,j=null,de=null,le=null;return{setReversed:function(he){if(ne!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=he;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return ne},setTest:function(he){he?ce(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(he){j!==he&&!B&&(n.depthMask(he),j=he)},setFunc:function(he){if(ne&&(he=Yg[he]),de!==he){switch(he){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case Sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){B=he},setClear:function(he){le!==he&&(le=he,ne&&(he=1-he),n.clearDepth(he))},reset:function(){B=!1,j=null,de=null,le=null,ne=!1}}}function s(){let B=!1,ne=null,j=null,de=null,le=null,he=null,Ie=null,Ye=null,ae=null;return{setTest:function(Ne){B||(Ne?ce(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ne){ne!==Ne&&!B&&(n.stencilMask(Ne),ne=Ne)},setFunc:function(Ne,Xe,ye){(j!==Ne||de!==Xe||le!==ye)&&(n.stencilFunc(Ne,Xe,ye),j=Ne,de=Xe,le=ye)},setOp:function(Ne,Xe,ye){(he!==Ne||Ie!==Xe||Ye!==ye)&&(n.stencilOp(Ne,Xe,ye),he=Ne,Ie=Xe,Ye=ye)},setLocked:function(Ne){B=Ne},setClear:function(Ne){ae!==Ne&&(n.clearStencil(Ne),ae=Ne)},reset:function(){B=!1,ne=null,j=null,de=null,le=null,he=null,Ie=null,Ye=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,b=null,A=null,v=null,S=new Be(0,0,0),T=0,w=!1,E=null,R=null,L=null,C=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=K>=2);let Y=null,ie={},pe=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Z=new Ht().fromArray(pe),Q=new Ht().fromArray(Me);function oe(B,ne,j,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(B,he),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<j;Ie++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ne+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let we={};we[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(lo),mn(!1),Et(Gf),ce(n.CULL_FACE),Yt(dr);function ce(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Fe(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Mt(B,ne){return h[B]!==ne?(n.bindFramebuffer(B,ne),h[B]=ne,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Pe(B,ne){let j=m,de=!1;if(B){j=d.get(ne),j===void 0&&(j=[],d.set(ne,j));let le=B.textures;if(j.length!==le.length||j[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=le.length;he<Ie;he++)j[he]=n.COLOR_ATTACHMENT0+he;j.length=le.length,de=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,de=!0);de&&n.drawBuffers(j)}function $e(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let ct={[pr]:n.FUNC_ADD,[gg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};ct[xg]=n.MIN,ct[yg]=n.MAX;let Je={[vg]:n.ZERO,[Sg]:n.ONE,[Mg]:n.SRC_COLOR,[qf]:n.SRC_ALPHA,[Rg]:n.SRC_ALPHA_SATURATE,[Tg]:n.DST_COLOR,[wg]:n.DST_ALPHA,[bg]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[Ag]:n.ONE_MINUS_DST_COLOR,[Eg]:n.ONE_MINUS_DST_ALPHA,[Cg]:n.CONSTANT_COLOR,[Ig]:n.ONE_MINUS_CONSTANT_COLOR,[Pg]:n.CONSTANT_ALPHA,[Lg]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(B,ne,j,de,le,he,Ie,Ye,ae,Ne){if(B===dr){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),B!==mg){if(B!==p||Ne!==w){if((_!==pr||b!==pr)&&(n.blendEquation(n.FUNC_ADD),_=pr,b=pr),Ne)switch(B){case So:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wf:n.blendFunc(n.ONE,n.ONE);break;case $f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",B);break}else switch(B){case So:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $f:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",B);break}M=null,y=null,A=null,v=null,S.set(0,0,0),T=0,p=B,w=Ne}return}le=le||ne,he=he||j,Ie=Ie||de,(ne!==_||le!==b)&&(n.blendEquationSeparate(ct[ne],ct[le]),_=ne,b=le),(j!==M||de!==y||he!==A||Ie!==v)&&(n.blendFuncSeparate(Je[j],Je[de],Je[he],Je[Ie]),M=j,y=de,A=he,v=Ie),(Ye.equals(S)===!1||ae!==T)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ae),S.copy(Ye),T=ae),p=B,w=!1}function $t(B,ne){B.side===fn?Fe(n.CULL_FACE):ce(n.CULL_FACE);let j=B.side===yn;ne&&(j=!j),mn(j),B.blending===So&&B.transparent===!1?Yt(dr):Yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let de=B.stencilWrite;a.setTest(de),de&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),an(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function mn(B){E!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),E=B)}function Et(B){B!==fg?(ce(n.CULL_FACE),B!==R&&(B===Gf?n.cullFace(n.BACK):B===dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),R=B}function Di(B){B!==L&&(k&&n.lineWidth(B),L=B)}function an(B,ne,j){B?(ce(n.POLYGON_OFFSET_FILL),(C!==ne||U!==j)&&(C=ne,U=j,o.getReversed()&&(ne=-ne,j=-j),n.polygonOffset(ne,j))):Fe(n.POLYGON_OFFSET_FILL)}function ii(B){B?ce(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function si(B){B===void 0&&(B=n.TEXTURE0+O-1),Y!==B&&(n.activeTexture(B),Y=B)}function ri(B,ne,j){j===void 0&&(Y===null?j=n.TEXTURE0+O-1:j=Y);let de=ie[j];de===void 0&&(de={type:void 0,texture:void 0},ie[j]=de),(de.type!==B||de.texture!==ne)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(B,ne||we[B]),de.type=B,de.texture=ne)}function G(){let B=ie[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function oi(){try{n.compressedTexImage2D(...arguments)}catch(B){ke("WebGLState:",B)}}function Bt(){try{n.compressedTexImage3D(...arguments)}catch(B){ke("WebGLState:",B)}}function kt(){try{n.texSubImage2D(...arguments)}catch(B){ke("WebGLState:",B)}}function xe(){try{n.texSubImage3D(...arguments)}catch(B){ke("WebGLState:",B)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){ke("WebGLState:",B)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){ke("WebGLState:",B)}}function Ve(){try{n.texStorage2D(...arguments)}catch(B){ke("WebGLState:",B)}}function N(){try{n.texStorage3D(...arguments)}catch(B){ke("WebGLState:",B)}}function I(){try{n.texImage2D(...arguments)}catch(B){ke("WebGLState:",B)}}function X(){try{n.texImage3D(...arguments)}catch(B){ke("WebGLState:",B)}}function re(B){return f[B]!==void 0?f[B]:n.getParameter(B)}function se(B,ne){f[B]!==ne&&(n.pixelStorei(B,ne),f[B]=ne)}function ue(B){Z.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function ge(B){Q.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function ee(B,ne){let j=c.get(ne);j===void 0&&(j=new WeakMap,c.set(ne,j));let de=j.get(B);de===void 0&&(de=n.getUniformBlockIndex(ne,B.name),n.uniformBlockBinding(ne,de,de),j.set(B,de))}function te(B,ne,j){let le=c.get(ne).get(B);l[le]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,j),l[le]=j)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,ie={},h={},l={},d=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,b=null,A=null,v=null,S=new Be(0,0,0),T=0,w=!1,E=null,R=null,L=null,C=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Fe,bindFramebuffer:Mt,drawBuffers:Pe,useProgram:$e,setBlending:Yt,setMaterial:$t,setFlipSided:mn,setCullFace:Et,setLineWidth:Di,setPolygonOffset:an,setScissorTest:ii,activeTexture:si,bindTexture:ri,unbindTexture:G,compressedTexImage2D:oi,compressedTexImage3D:Bt,texImage2D:I,texImage3D:X,pixelStorei:se,getParameter:re,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:Ve,texStorage3D:N,texSubImage2D:kt,texSubImage3D:xe,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Oe,scissor:ue,viewport:ge,reset:fe}}function BE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,I){return g?new OffscreenCanvas(N,I):pa("canvas")}function _(N,I,X){let re=1,se=Ve(N);if((se.width>X||se.height>X)&&(re=X/Math.max(se.width,se.height)),re<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(re*se.width),ge=Math.floor(re*se.height);h===void 0&&(h=p(ue,ge));let ee=I?p(ue,ge):h;return ee.width=ue,ee.height=ge,ee.getContext("2d").drawImage(N,0,0,ue,ge),Ue("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ue+"x"+ge+")."),ee}else return"data"in N&&Ue("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function M(N){return N.generateMipmaps}function y(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,I,X,re,se,ue=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=I;if(I===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),X===n.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),I===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),X===n.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),X===n.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),I===n.RGBA){let te=ue?da:tt.getTransfer(se);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=te===xt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),X===n.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(N,I){let X;return N?I===null||I===Si||I===gr?X=n.DEPTH24_STENCIL8:I===Mi?X=n.DEPTH32F_STENCIL8:I===bo&&(X=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Si||I===gr?X=n.DEPTH_COMPONENT24:I===Mi?X=n.DEPTH_COMPONENT32F:I===bo&&(X=n.DEPTH_COMPONENT16),X}function S(N,I){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==hn&&N.minFilter!==Bn?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function T(N){let I=new WeakRef(N);i.get(N).__ref=I,m.add(I),x.register(N,I,I)}function w(N){let I=i.get(N).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function E(N){L(N.target)}function R(N){C(N.target)}function L(N){N.removeEventListener("dispose",E),w(N),O(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function C(N){N.removeEventListener("dispose",R),w(N),K(N)}function U(){for(let N of m){let I=N.deref();I!==void 0&&(I.isRenderTarget===!0?C(I):L(I))}m.clear(),f.clear()}function O(N){let I=i.get(N);if(I.__webglInit===void 0)return;let X=N.source,re=d.get(X);if(re){let se=re[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(N),Object.keys(re).length===0&&d.delete(X)}i.remove(N)}function k(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let X=N.source,re=d.get(X);delete re[I.__cacheKey],o.memory.textures--}function K(N){let I=i.get(N);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&L(X),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(I.__webglFramebuffer[se]))for(let ue=0;ue<I.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(I.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(I.__webglFramebuffer[se]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[se])}else{if(Array.isArray(I.__webglFramebuffer))for(let se=0;se<I.__webglFramebuffer.length;se++)n.deleteFramebuffer(I.__webglFramebuffer[se]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let se=0;se<I.__webglColorRenderbuffer.length;se++)I.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[se]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let re=N.textures;for(let se=0,ue=re.length;se<ue;se++){let ge=i.get(re[se]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(re[se])}i.remove(N)}let V=0;function Y(){V=0}function ie(){return V}function pe(N){V=N}function Me(){let N=V;return N>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function Z(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.mipmapsAutoUpdate),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function Q(N,I){let X=i.get(N);if(N.isVideoTexture&&Qt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let re=N.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(X,N,I);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function oe(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){$t(X,N,I);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function we(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){$t(X,N,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function ce(N,I){let X=i.get(N);if(N.version>0&&X.__version!==N.version){mn(X,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let Fe={[Mc]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},Mt={[hn]:n.NEAREST,[Ug]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Pe={[kg]:n.NEVER,[dd]:n.ALWAYS,[zg]:n.LESS,[hd]:n.LEQUAL,[Hg]:n.EQUAL,[fd]:n.GEQUAL,[Vg]:n.GREATER,[Gg]:n.NOTEQUAL};function $e(N,I){if(I.type===Mi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Bn||I.magFilter===Zc||I.magFilter===Oa||I.magFilter===us||I.minFilter===Bn||I.minFilter===Zc||I.minFilter===Oa||I.minFilter===us)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Fe[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Fe[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Fe[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Mt[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Mt[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Pe[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===hn||I.minFilter!==Oa&&I.minFilter!==us||I.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ct(N,I){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",E),T(I));let re=I.source,se=d.get(re);se===void 0&&(se={},d.set(re,se));let ue=Z(I);if(ue!==N.__cacheKey){se[ue]===void 0&&(se[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[ue].usedTimes++;let ge=se[N.__cacheKey];ge!==void 0&&(se[N.__cacheKey].usedTimes--,ge.usedTimes===0&&k(I)),N.__cacheKey=ue,N.__webglTexture=se[ue].texture}return X}function Je(N,I,X){return Math.floor(Math.floor(N/X)/I)}function Yt(N,I,X,re){let ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,re,I.data);else{ue.sort((B,ne)=>B.start-ne.start);let ge=0;for(let B=1;B<ue.length;B++){let ne=ue[ge],j=ue[B],de=ne.start+ne.count,le=Je(j.start,I.width,4),he=Je(ne.start,I.width,4);j.start<=de+1&&le===he&&Je(j.start+j.count-1,I.width,4)===le?ne.count=Math.max(ne.count,j.start+j.count-ne.start):(++ge,ue[ge]=j)}ue.length=ge+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let B=0,ne=ue.length;B<ne;B++){let j=ue[B],de=Math.floor(j.start/4),le=Math.ceil(j.count/4),he=de%I.width,Ie=Math.floor(de/I.width),Ye=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,he,Ie,Ye,ae,X,re,I.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function $t(N,I,X){let re=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(re=n.TEXTURE_3D);let se=ct(N,I),ue=I.source;t.bindTexture(re,N.__webglTexture,n.TEXTURE0+X);let ge=i.get(ue);if(ue.version!==ge.__version||se===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ae=tt.getPrimaries(tt.workingColorSpace),Ne=I.colorSpace===fs?null:tt.getPrimaries(I.colorSpace),Xe=I.colorSpace===fs||ae===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let te=_(I.image,!1,s.maxTextureSize);te=Oe(I,te);let fe=r.convert(I.format,I.colorSpace),B=r.convert(I.type),ne=A(I.internalFormat,fe,B,I.normalized,I.colorSpace,I.isVideoTexture);$e(re,I);let j,de=I.mipmaps,le=I.isVideoTexture!==!0,he=ge.__version===void 0||se===!0,Ie=ue.dataReady,Ye=S(I,te);if(I.isDepthTexture)ne=v(I.format===hs,I.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,fe,B,null));else if(I.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Ye,ne,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,B,j.data):t.texImage2D(n.TEXTURE_2D,ae,ne,j.width,j.height,0,fe,B,j.data);I.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Ye,ne,te.width,te.height),Ie&&Yt(I,te,fe,B)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,fe,B,te.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ne,de[0].width,de[0].height,te.depth);for(let ae=0,Ne=de.length;ae<Ne;ae++)if(j=de[ae],I.format!==wi)if(fe!==null)if(le){if(Ie)if(I.layerUpdates.size>0){let Xe=Md(j.width,j.height,I.format,I.type);for(let ye of I.layerUpdates){let bt=j.data.subarray(ye*Xe/j.data.BYTES_PER_ELEMENT,(ye+1)*Xe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ye,j.width,j.height,1,fe,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,te.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ne,j.width,j.height,te.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,te.depth,fe,B,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ne,j.width,j.height,te.depth,0,fe,B,j.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Ye,ne,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],I.format!==wi?fe!==null?le?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ne,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,B,j.data):t.texImage2D(n.TEXTURE_2D,ae,ne,j.width,j.height,0,fe,B,j.data)}else if(I.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ne,te.width,te.height,te.depth),Ie)if(I.layerUpdates.size>0){let ae=Md(te.width,te.height,I.format,I.type);for(let Ne of I.layerUpdates){let Xe=te.data.subarray(Ne*ae/te.data.BYTES_PER_ELEMENT,(Ne+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,te.width,te.height,1,fe,B,Xe)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,B,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,fe,B,te.data);else if(I.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Ye,ne,te.width,te.height,te.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,B,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,fe,B,te.data);else if(I.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Ye,ne,te.width,te.height);else{let ae=te.width,Ne=te.height;for(let Xe=0;Xe<Ye;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ne,ae,Ne,0,fe,B,null),ae>>=1,Ne>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),te.parentNode!==ae){ae.appendChild(te),f.add(I),ae.onpaint=Ne=>{let Xe=Ne.changedElements;for(let ye of f)Xe.includes(ye.image)&&(ye.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Xe=n.RGBA,ye=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ye,bt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let ae=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ye,ne,ae.width,ae.height)}for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],le?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,B,j):t.texImage2D(n.TEXTURE_2D,ae,ne,fe,B,j);I.generateMipmaps=!1}else if(le){if(he){let ae=Ve(te);t.texStorage2D(n.TEXTURE_2D,Ye,ne,ae.width,ae.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,B,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,fe,B,te);M(I)&&I.mipmapsAutoUpdate===!0&&y(re),ge.__version=ue.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function mn(N,I,X){if(I.image.length!==6)return;let re=ct(N,I),se=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let ue=i.get(se);if(se.version!==ue.__version||re===!0){t.activeTexture(n.TEXTURE0+X);let ge=tt.getPrimaries(tt.workingColorSpace),ee=I.colorSpace===fs?null:tt.getPrimaries(I.colorSpace),te=I.colorSpace===fs||ge===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=I.isCompressedTexture||I.image[0].isCompressedTexture,B=I.image[0]&&I.image[0].isDataTexture,ne=[];for(let ye=0;ye<6;ye++)!fe&&!B?ne[ye]=_(I.image[ye],!0,s.maxCubemapSize):ne[ye]=B?I.image[ye].image:I.image[ye],ne[ye]=Oe(I,ne[ye]);let j=ne[0],de=r.convert(I.format,I.colorSpace),le=r.convert(I.type),he=A(I.internalFormat,de,le,I.normalized,I.colorSpace),Ie=I.isVideoTexture!==!0,Ye=ue.__version===void 0||re===!0,ae=se.dataReady,Ne=S(I,j);$e(n.TEXTURE_CUBE_MAP,I);let Xe;if(I.isDepthTexture){if(he=v(I.format===hs,I.type),Ye)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,j.width,j.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,j.width,j.height,0,de,le,null)}else if(fe){Ie&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,j.width,j.height);for(let ye=0;ye<6;ye++){Xe=ne[ye].mipmaps;for(let bt=0;bt<Xe.length;bt++){let ln=Xe[bt];I.format!==wi?de!==null?Ie?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,0,0,ln.width,ln.height,de,ln.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,he,ln.width,ln.height,0,ln.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,0,0,ln.width,ln.height,de,le,ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt,he,ln.width,ln.height,0,de,le,ln.data)}}}else{if(Xe=I.mipmaps,Ie&&Ye){Xe.length>0&&Ne++;let ye=Ve(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(B){Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne[ye].width,ne[ye].height,de,le,ne[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,ne[ye].width,ne[ye].height,0,de,le,ne[ye].data);for(let bt=0;bt<Xe.length;bt++){let Ts=Xe[bt].image[ye].image;Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,0,0,Ts.width,Ts.height,de,le,Ts.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,he,Ts.width,Ts.height,0,de,le,Ts.data)}}else{Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,le,ne[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,de,le,ne[ye]);for(let bt=0;bt<Xe.length;bt++){let ln=Xe[bt];Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,0,0,de,le,ln.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,bt+1,he,de,le,ln.image[ye])}}}M(I)&&I.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ue.__version=se.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Et(N,I,X,re,se,ue){let ge=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),te=A(X.internalFormat,ge,ee,X.normalized,X.colorSpace),fe=i.get(I),B=i.get(X);if(B.__renderTarget=I,!fe.__hasExternalTextures){let ne=Math.max(1,I.width>>ue),j=Math.max(1,I.height>>ue);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ue,te,ne,j,I.depth,0,ge,ee,null):t.texImage2D(se,ue,te,ne,j,0,ge,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),xe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,se,B.__webglTexture,0,kt(I)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,se,B.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Di(N,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let re=I.depthTexture,se=re&&re.isDepthTexture?re.type:null,ue=v(I.stencilBuffer,se),ge=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(I),ue,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(I),ue,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ue,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,N)}else{let re=I.textures;for(let se=0;se<re.length;se++){let ue=re[se],ge=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),te=A(ue.internalFormat,ge,ee,ue.normalized,ue.colorSpace);xe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(I),te,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(I),te,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,te,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function an(N,I,X){let re=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(I.depthTexture);se.__renderTarget=I;let ue=re?I.depthTexture.image[0]:I.depthTexture.image;(!se.__webglTexture||ue.width!==I.width||ue.height!==I.height)&&(ue.width=I.width,ue.height=I.height,I.depthTexture.needsUpdate=!0),re?ce(I.depthTexture,0):Q(I.depthTexture,0);let ge=se.__webglTexture,ee=kt(I),te=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,fe=I.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===os)xe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,ge,0);else if(I.depthTexture.format===hs)xe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ii(N){let I=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let re=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),re){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=re}if(N.depthTexture&&!I.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)an(I.__webglFramebuffer[re],N,re);else N.texture.mipmaps.length>0?an(I.__webglFramebuffer[0],N,0):an(I.__webglFramebuffer,N,0);else if(X){I.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[re]),I.__webglDepthbuffer[re]===void 0)I.__webglDepthbuffer[re]=n.createRenderbuffer(),Di(I.__webglDepthbuffer[re],N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=I.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Di(I.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function si(N,I,X){let re=i.get(N);I!==void 0&&Et(re.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ii(N)}function ri(N){let I=N.texture,X=i.get(N),re=i.get(I);N.addEventListener("dispose",R),T(N);let se=N.textures,ue=N.isWebGLCubeRenderTarget===!0,ge=se.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=I.version,o.memory.textures++),ue){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<I.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(I.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<I.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ee=0,te=se.length;ee<te;ee++){let fe=i.get(se[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&xe(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let fe=r.convert(te.format,te.colorSpace),B=r.convert(te.type),ne=A(te.internalFormat,fe,B,te.normalized,te.colorSpace,N.isXRRenderTarget===!0),j=kt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ne,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Di(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),$e(n.TEXTURE_CUBE_MAP,I);for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0)for(let te=0;te<I.mipmaps.length;te++)Et(X.__webglFramebuffer[ee][te],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Et(X.__webglFramebuffer[ee],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(I)?y(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,te=se.length;ee<te;ee++){let fe=se[ee],B=i.get(fe),ne=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,B.__webglTexture),$e(ne,fe),Et(X.__webglFramebuffer,N,fe,n.COLOR_ATTACHMENT0+ee,ne,0),M(fe)&&y(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ee=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),$e(ee,I),I.mipmaps.length>0)for(let te=0;te<I.mipmaps.length;te++)Et(X.__webglFramebuffer[te],N,I,n.COLOR_ATTACHMENT0,ee,te);else Et(X.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,ee,0);M(I)?y(ee):I.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ii(N)}function G(N){let I=N.textures;for(let X=0,re=I.length;X<re;X++){let se=I[X];if(M(se)&&se.mipmapsAutoUpdate===!0){let ue=b(N),ge=i.get(se).__webglTexture;t.bindTexture(ue,ge),y(ue),t.unbindTexture()}}}let oi=[];function Bt(N){if(N.samples>0){if(xe(N)===!1){let I=N.textures,X=N.width,re=N.height,se=n.COLOR_BUFFER_BIT,ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(N),ee=I.length>1;if(ee)for(let fe=0;fe<I.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<I.length;fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let B=i.get(I[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,X,re,0,0,X,re,se,n.NEAREST),l===!0&&(oi.length=0,oi.push(n.COLOR_ATTACHMENT0+fe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&oi.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<I.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let B=i.get(I[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function kt(N){return Math.min(s.maxSamples,N.samples)}function xe(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qt(N){let I=o.render.frame;u.get(N)!==I&&(u.set(N,I),N.update())}function Oe(N,I){let X=N.colorSpace,re=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==fa&&X!==fs&&(tt.getTransfer(X)===xt?(re!==wi||se!==Gn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",X)),I}function Ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=Y,this.getTextureUnits=ie,this.setTextureUnits=pe,this.setTexture2D=Q,this.setTexture2DArray=oe,this.setTexture3D=we,this.setTextureCube=ce,this.rebindTextures=si,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ii,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=xe,this.dispose=U}function kE(n,e){function t(i,s=fs){let r,o=tt.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===cd)return n.RGB;if(i===wi)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===ud)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===Ba||i===ka||i===za||i===Ha)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nu||i===iu||i===su||i===ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ou||i===au||i===lu||i===cu||i===uu||i===Va||i===hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ou||i===au)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cu)return r.COMPRESSED_R11_EAC;if(i===uu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return r.COMPRESSED_RG11_EAC;if(i===hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fu||i===du||i===pu||i===mu||i===gu||i===_u||i===xu||i===yu||i===vu||i===Su||i===Mu||i===bu||i===wu||i===Eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===du)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_u)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Su)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tu||i===Au||i===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tu)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cu||i===Iu||i===Ga||i===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HE=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bi({vertexShader:zE,fragmentShader:HE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vn(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Fd,p={},_=t.getContextAttributes(),M=null,y=null,b=[],A=[],v=new Re,S=null,T=null,w=new On;w.viewport=new Ht;let E=new On;E.viewport=new Ht;let R=[w,E],L=new $c,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=b[Z];return Q===void 0&&(Q=new mo,b[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=b[Z];return Q===void 0&&(Q=new mo,b[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=b[Z];return Q===void 0&&(Q=new mo,b[Z]=Q),Q.getHandSpace()};function O(Z){let Q=A.indexOf(Z.inputSource);if(Q===-1)return;let oe=b[Q];oe!==void 0&&(oe.update(Z.inputSource,Z.frame,c||o),oe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let Q=A[Z];Q!==null&&(A[Z]=null,b[Z].disconnect(Q))}C=null,U=null,g.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(M),d=null,h=null,f=null,s=null,y=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?hs:os,we=_.stencil?gr:Si);let Fe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Zn(h.textureWidth,h.textureHeight,{format:wi,type:Gn,depthTexture:new cs(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zn(d.framebufferWidth,d.framebufferHeight,{format:wi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Z){for(let Q=0;Q<Z.removed.length;Q++){let oe=Z.removed[Q],we=A.indexOf(oe);we>=0&&(A[we]=null,b[we].disconnect(oe))}for(let Q=0;Q<Z.added.length;Q++){let oe=Z.added[Q],we=A.indexOf(oe);if(we===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=A.length){A.push(oe),we=Fe;break}else if(A[Fe]===null){A[Fe]=oe,we=Fe;break}if(we===-1)break}let ce=b[we];ce&&ce.connect(oe)}}function V(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,oe=Z.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),L.near=E.near=w.near=Q,L.far=E.far=w.far=oe,(C!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,U=L.far),L.layers.mask=Z.layers.mask|6,w.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let we=Z.parent,ce=L.cameras;V(L,we);for(let Fe=0;Fe<ce.length;Fe++)V(ce[Fe],we);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,L,we)};function Y(Z,Q,oe){oe===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(oe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ho*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let ie=null;function pe(Z,Q){if(u=Q.getViewerPose(c||o),m=Q,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let we=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Pe=0;Pe<oe.length;Pe++){let $e=oe[Pe],ct=null;if(d!==null)ct=d.getViewport($e);else{let Yt=f.getViewSubImage(h,$e);ct=Yt.viewport,Pe===0&&(e.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(y))}let Je=R[Pe];Je===void 0&&(Je=new On,Je.layers.enable(Pe),Je.viewport=new Ht,R[Pe]=Je),Je.matrix.fromArray($e.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray($e.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ct.x,ct.y,ct.width,ct.height),Pe===0&&(L.matrix.copy(Je.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(Je)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Pe=f.getDepthInformation(oe[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let Pe=0;Pe<oe.length;Pe++){let $e=oe[Pe].camera;if($e){let ct=p[$e];ct||(ct=new Sa,p[$e]=ct);let Je=f.getCameraImage($e);ct.sourceTexture=Je}}}}for(let oe=0;oe<b.length;oe++){let we=A[oe],ce=b[oe];we!==null&&ce!==void 0&&ce.update(we,Q,c||o)}ie&&ie(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Me=new M0;Me.setAnimationLoop(pe),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},VE=new Le,L0=new ze;L0.set(-1,0,0,0,1,0,0,0,1);function GE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(VE.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(L0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WE(n,e,t,i){let s={},r={};function o(_,M){let y=M.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(_,b);let A=e.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let M=n.createBuffer(),y=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,v=y.length;A<v;A++){let S=y[A];if(Array.isArray(S))for(let T=0,w=S.length;T<w;T++)u(S[T],A,T,b);else u(S,A,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,y,b){if(h(_,M,y,b)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let T=0;T<v.length;T++){let w=v[T],E=x(w,!0);f(w,_.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,b){let A=_.value,v=M+"_"+y;if(Array.isArray(A)){b[v]===void 0&&(b[v]=[]);let S=b[v],T=!1;for(let w=0;w<A.length;w++)d(A[w],S,w)===!0&&(T=!0);return T}return d(A,b,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let b=M[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,b=16;for(let v=0,S=M.length;v<S;v++){let T=Array.isArray(M[v])?M[v]:[M[v]];for(let w=0,E=T.length;w<E;w++){let R=T[w],L=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[v])||Array.isArray(R.value),U=y;for(let k=0,K=L.length;k<K;k++){let V=L[k],Y=x(V,C),ie=y%b,pe=ie%Y.boundary,Me=ie+pe;y+=pe,Me!==0&&b-Me<Y.storage&&(y+=b-Me),k===0&&(U=y),y+=Y.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((y-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let A=y%b;return A>0&&(y+=b-A),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var $E=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function XE(){return zi===null&&(zi=new Rc($E,16,16,ks,bi),zi.name="DFG_LUT",zi.minFilter=Bn,zi.magFilter=Bn,zi.wrapS=Ui,zi.wrapT=Ui,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Fu=class{constructor(e={}){let{canvas:t=$g(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,g=new Set([tu,eu,Qc]),p=new Set([Gn,Si,bo,gr,Jc,jc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,A=null,v=[],S=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,R=null,L=null,C=null,U=null;this._outputColorSpace=Fn;let O=0,k=0,K=null,V=-1,Y=null,ie=new Ht,pe=new Ht,Me=null,Z=new Be(0),Q=0,oe=t.width,we=t.height,ce=1,Fe=null,Mt=null,Pe=new Ht(0,0,oe,we),$e=new Ht(0,0,oe,we),ct=!1,Je=new Ds,Yt=new Cc,$t=!1,mn=!1,Et=new Le,Di=new D,an=new Ht,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},si=!1;function ri(){return K===null?ce:1}let G=i;function oi(P,z){return t.getContext(P,z)}let Bt,kt,xe,Qt,Oe,Ve,N,I,X,re,se,ue,ge,ee,te,fe,B,ne,j,de,le,he,Ie;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let z="webgl2";if(G=oi(z,P),G===null)throw oi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(P){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ke("WebGLRenderer: "+P.message),P}function Ye(){Bt=new iw(G),Bt.init(),le=new kE(G,Bt),kt=new Xb(G,Bt,e,le),xe=new OE(G,Bt),kt.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),L=G.createFramebuffer(),C=G.createFramebuffer(),U=G.createFramebuffer(),Qt=new ow(G),Oe=new bE,Ve=new BE(G,Bt,xe,Oe,kt,le,Qt),N=new nw(w),I=new lS(G),he=new Wb(G,I),X=new sw(G,I,Qt,he),re=new lw(G,X,I,he,Qt),ne=new aw(G,kt,Ve),te=new qb(Oe),se=new ME(w,N,Bt,kt,he,te),ue=new GE(w,Oe),ge=new EE,ee=new PE(Bt),B=new Gb(w,N,xe,re,m,l),fe=new FE(w,re,kt),Ie=new WE(G,Qt,kt,xe),j=new $b(G,Bt,Qt),de=new rw(G,Bt,Qt),Qt.programs=se.programs,w.capabilities=kt,w.extensions=Bt,w.properties=Oe,w.renderLists=ge,w.shadowMap=fe,w.state=xe,w.info=Qt}x!==Gn&&(T=new uw(x,t.width,t.height,a,s,r));let ae=new Od(w,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Bt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Bt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(P){P!==void 0&&(ce=P,this.setSize(oe,we,!1))},this.getSize=function(P){return P.set(oe,we)},this.setSize=function(P,z,J=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=P,we=z,t.width=Math.floor(P*ce),t.height=Math.floor(z*ce),J===!0&&(t.style.width=P+"px",t.style.height=z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(oe*ce,we*ce).floor()},this.setDrawingBufferSize=function(P,z,J){oe=P,we=z,ce=J,t.width=Math.floor(P*J),t.height=Math.floor(z*J),this.setViewport(0,0,P,z)},this.setEffects=function(P){if(x===Gn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let z=0;z<P.length;z++)if(P[z].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ie)},this.getViewport=function(P){return P.copy(Pe)},this.setViewport=function(P,z,J,$){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,z,J,$),xe.viewport(ie.copy(Pe).multiplyScalar(ri()).round())},this.getScissor=function(P){return P.copy($e)},this.setScissor=function(P,z,J,$){P.isVector4?$e.set(P.x,P.y,P.z,P.w):$e.set(P,z,J,$),xe.scissor(pe.copy($e).multiplyScalar(ri()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(P){xe.setScissorTest(ct=P)},this.setOpaqueSort=function(P){Fe=P},this.setTransparentSort=function(P){Mt=P},this.getClearColor=function(P){return P.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(P=!0,z=!0,J=!0){let $=0;if(P){let q=!1;if(K!==null){let _e=K.texture.format;q=g.has(_e)}if(q){let _e=K.texture.type,Ee=p.has(_e),me=B.getClearColor(),Se=B.getClearAlpha(),Ce=me.r,Ge=me.g,Qe=me.b;Ee?(_[0]=Ce,_[1]=Ge,_[2]=Qe,_[3]=Se,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Ce,M[1]=Ge,M[2]=Qe,M[3]=Se,G.clearBufferiv(G.COLOR,0,M))}else $|=G.COLOR_BUFFER_BIT}z&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),B.dispose(),ge.dispose(),ee.dispose(),Ve.dispose(),Oe.dispose(),N.dispose(),re.dispose(),X.dispose(),he.dispose(),Ie.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bm),ae.removeEventListener("sessionend",wm),nr.stop()};function Ne(P){P.preventDefault(),md("WebGLRenderer: Context Lost."),E=!0}function Xe(){md("WebGLRenderer: Context Restored."),E=!1;let P=Qt.autoReset,z=fe.enabled,J=fe.autoUpdate,$=fe.needsUpdate,q=fe.type;Ye(),Qt.autoReset=P,fe.enabled=z,fe.autoUpdate=J,fe.needsUpdate=$,fe.type=q}function ye(P){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function bt(P){let z=P.target;z.removeEventListener("dispose",bt),ln(z)}function ln(P){Ts(P),Oe.remove(P)}function Ts(P){let z=Oe.get(P).programs;z!==void 0&&(z.forEach(function(J){se.releaseProgram(J)}),P.isShaderMaterial&&se.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,J,$,q,_e){z===null&&(z=ii);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=Yy(P,z,J,$,q);xe.setMaterial($,Ee);let Se=J.index,Ce=1;if($.wireframe===!0){if(Se=X.getWireframeAttribute(J),Se===void 0)return;Ce=2}let Ge=J.drawRange,Qe=J.attributes.position,Te=Ge.start*Ce,et=(Ge.start+Ge.count)*Ce;_e!==null&&(Te=Math.max(Te,_e.start*Ce),et=Math.min(et,(_e.start+_e.count)*Ce)),Se!==null?(Te=Math.max(Te,0),et=Math.min(et,Se.count)):Qe!=null&&(Te=Math.max(Te,0),et=Math.min(et,Qe.count));let Zt=et-Te;if(Zt<0||Zt===1/0)return;he.setup(q,$,me,J,Se);let Pt,Rt=j;if(Se!==null&&(Pt=I.get(Se),Rt=de,Rt.setIndex(Pt)),q.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*ri()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(q.isLine){let En=$.linewidth;En===void 0&&(En=1),xe.setLineWidth(En*ri()),q.isLineSegments?Rt.setMode(G.LINES):q.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else q.isPoints?Rt.setMode(G.POINTS):q.isSprite&&Rt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let En=q._multiDrawStarts,Ae=q._multiDrawCounts,Un=q._multiDrawCount,ft=Se?I.get(Se).bytesPerElement:1,ir=Oe.get($).currentProgram.getUniforms();for(let Tn=0;Tn<Un;Tn++)ir.setValue(G,"_gl_DrawID",Tn),Rt.render(En[Tn]/ft,Ae[Tn])}else if(q.isInstancedMesh)Rt.renderInstances(Te,Zt,q.count);else if(J.isInstancedBufferGeometry){let En=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,En);Rt.renderInstances(Te,Zt,Ae)}else Rt.render(Te,Zt)};function Mm(P,z,J,$){R!==null&&P.isNodeMaterial&&R.setObject($,P),$t===!0&&te.setState(P,J,!1),P.transparent===!0&&P.side===fn&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,ia(P,z,$),P.side=vi,P.needsUpdate=!0,ia(P,z,$),P.side=fn):ia(P,z,$)}this.compile=function(P,z,J=null){J===null&&(J=P),R!==null&&R.renderStart(P,z,J),A=ee.get(J),A.init(z),S.push(A),J.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),P!==J&&P.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),R!==null&&R.updateLights(A.state.lightsArray),mn=this.localClippingEnabled,$t=te.init(this.clippingPlanes,mn),$t===!0&&te.setGlobalState(this.clippingPlanes,z),R!==null&&fe.render(A.state.shadowsArray,J,z);let $=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let me=_e[Ee];Mm(me,J,z,q),$.add(me)}else Mm(_e,J,z,q),$.add(_e)}),A=S.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(P,z,J=null){let $=this.compile(P,z,J);return new Promise(q=>{function _e(){if($.forEach(function(Ee){let Se=Oe.get(Ee).currentProgram;(Se===void 0||Se.isReady())&&$.delete(Ee)}),$.size===0){q(P);return}setTimeout(_e,10)}Bt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let lf=null;function Xy(P){lf&&lf(P)}function bm(){nr.stop()}function wm(){nr.start()}let nr=new M0;nr.setAnimationLoop(Xy),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(P){lf=P,ae.setAnimationLoop(P),P===null?nr.stop():nr.start()},ae.addEventListener("sessionstart",bm),ae.addEventListener("sessionend",wm),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(P,z);let J=ae.enabled===!0&&ae.isPresenting===!0,$=T!==null&&(K===null||J)&&T.begin(w,K);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,z,K),A=ee.get(P,S.length),A.init(z),A.state.textureUnits=Ve.getTextureUnits(),S.push(A),Et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Yt.setFromArrayCamera(z):Je.setFromProjectionMatrix(Et,li,z.reversedDepth),mn=this.localClippingEnabled,$t=te.init(this.clippingPlanes,mn),b=ge.get(P,v.length),b.init(),v.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ee=w.xr.getDepthSensingMesh();Ee!==null&&cf(Ee,z,-1/0,w.sortObjects)}cf(P,z,0,w.sortObjects),b.finish(),R!==null&&R.updateLights(A.state.lightsArray),w.sortObjects===!0&&b.sort(Fe,Mt),si=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,si&&B.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),$t===!0&&te.beginShadows();let q=A.state.shadowsArray;if(fe.render(q,P,z),$t===!0&&te.endShadows(),($&&T.hasRenderPass())===!1){let Ee=b.opaque,me=b.transmissive;if(A.setupLights(),z.isArrayCamera){let Se=z.cameras;if(me.length>0)for(let Ce=0,Ge=Se.length;Ce<Ge;Ce++){let Qe=Se[Ce];Tm(Ee,me,P,Qe)}si&&B.render(P);for(let Ce=0,Ge=Se.length;Ce<Ge;Ce++){let Qe=Se[Ce];Em(b,P,Qe,Qe.viewport)}}else me.length>0&&Tm(Ee,me,P,z),si&&B.render(P),Em(b,P,z)}K!==null&&k===0&&(Ve.updateMultisampleRenderTarget(K),Ve.updateRenderTargetMipmap(K)),$&&T.end(w),P.isScene===!0&&P.onAfterRender(w,P,z),he.resetDefaultState(),V=-1,Y=null,S.pop(),S.length>0?(A=S[S.length-1],Ve.setTextureUnits(A.state.textureUnits),$t===!0&&te.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,R!==null&&R.renderEnd()};function cf(P,z,J,$){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){let Ee=z.isArrayCamera?Yt:Je;if(!P.frustumCulled||P.intersectsFrustum(Ee)){$&&an.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let me=re.update(P),Se=P.material;Se.visible&&b.push(P,me,Se,J,an.z,null,z)}}else if(P.isMesh||P.isLine||P.isPoints){let Ee=z.isArrayCamera?Yt:Je;if(!P.frustumCulled||P.intersectsFrustum(Ee)){let me=re.update(P),Se=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),an.copy(P.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),an.copy(me.boundingSphere.center)),an.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Se)){let Ce=me.groups;for(let Ge=0,Qe=Ce.length;Ge<Qe;Ge++){let Te=Ce[Ge],et=Se[Te.materialIndex];et&&et.visible&&b.push(P,me,et,J,an.z,Te,z)}}else Se.visible&&b.push(P,me,Se,J,an.z,null,z)}}}let _e=P.children;for(let Ee=0,me=_e.length;Ee<me;Ee++)cf(_e[Ee],z,J,$)}function Em(P,z,J,$){let{opaque:q,transmissive:_e,transparent:Ee}=P;A.setupLightsView(J),$t===!0&&te.setGlobalState(w.clippingPlanes,J),$&&xe.viewport(ie.copy($)),q.length>0&&kl(q,z,J),_e.length>0&&kl(_e,z,J),Ee.length>0&&kl(Ee,z,J),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Tm(P,z,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[$.id]===void 0){let Te=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[$.id]=new Zn(1,1,{generateMipmaps:!0,type:Te?bi:Gn,minFilter:us,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let _e=A.state.transmissionRenderTarget[$.id],Ee=$.viewport||ie;_e.setSize(Ee.z*w.transmissionResolutionScale,Ee.w*w.transmissionResolutionScale);let me=w.getRenderTarget(),Se=w.getActiveCubeFace(),Ce=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(Z),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),si&&B.render(J);let Ge=w.toneMapping;w.toneMapping=ki;let Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),A.setupLightsView($),$t===!0&&te.setGlobalState(w.clippingPlanes,$),kl(P,J,$),Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let et=0,Zt=z.length;et<Zt;et++){let Pt=z[et],{object:Rt,geometry:En,material:Ae,group:Un}=Pt;if(Ae.side===fn&&Rt.layers.test($.layers)){let ft=Ae.side;Ae.side=yn,Ae.needsUpdate=!0,Am(Rt,J,$,En,Ae,Un),Ae.side=ft,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e))}w.setRenderTarget(me,Se,Ce),w.setClearColor(Z,Q),Qe!==void 0&&($.viewport=Qe),w.toneMapping=Ge}function kl(P,z,J){let $=z.isScene===!0?z.overrideMaterial:null;for(let q=0,_e=P.length;q<_e;q++){let Ee=P[q],{object:me,geometry:Se,group:Ce}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&$!==null&&(Ge=$),me.layers.test(J.layers)&&Am(me,z,J,Se,Ge,Ce)}}function Am(P,z,J,$,q,_e){R!==null&&q.isNodeMaterial&&R.setObject(P,q),P.onBeforeRender(w,z,J,$,q,_e),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(w,z,J,$,P,_e),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,w.renderBufferDirect(J,z,$,q,P,_e),q.side=vi,q.needsUpdate=!0,w.renderBufferDirect(J,z,$,q,P,_e),q.side=fn):w.renderBufferDirect(J,z,$,q,P,_e),P.onAfterRender(w,z,J,$,q,_e)}function Rm(P){let z=0;for(let J of P)J.texture!==null&&z++;return z}function ia(P,z,J){z.isScene!==!0&&(z=ii);let $=Oe.get(P),q=A.state.lights,_e=A.state.shadowsArray,Ee=q.state.version,me=se.getParameters(P,q.state,_e,z,J,A.state.lightProbeGridArray),Se=se.getProgramCacheKey(me),Ce=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let Ge=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=N.get(P.envMap||$.environment,Ge),$.envMapRotation=$.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,Ce===void 0&&(P.addEventListener("dispose",bt),Ce=new Map,$.programs=Ce,$.programVariants=new Map);let Qe=Ce.get(Se);if(Qe!==void 0){if($.currentProgram===Qe&&$.lightsStateVersion===Ee)return Im(P,me),Qe}else me.uniforms=se.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,J,me),P.onBeforeCompile(me,w),Qe=se.acquireProgram(me,Se),Ce.set(Se,Qe),$.uniforms=me.uniforms;let Te=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Te.clippingPlanes=te.uniform),Im(P,me),$.needsLights=Ky(P),$.lightsStateVersion=Ee,$.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=Rm(A.state.lightProbeGridArray),$.currentProgram=Qe,$.uniformsList=null,Qe}function qy(P,z,J,$,q){let _e=Oe.get(P),Ee=_e.currentProgram.id+","+$+","+q,me=_e.programVariants.get(Ee);return me===void 0?(me=ia(P,z,J),_e.programVariants.set(Ee,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=$,_e.toneMapping=q),me}function Cm(P){if(P.uniformsList===null){let z=P.currentProgram.getUniforms();P.uniformsList=Eo.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Im(P,z){let J=Oe.get(P);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Yy(P,z,J,$,q){z.isScene!==!0&&(z=ii),Ve.resetTextureUnits();let _e=z.fog,Ee=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,me=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:tt.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ce=N.get($.envMap||Ee,Se),Ge=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Te=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color,Pt=ki;$.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pt=w.toneMapping);let Rt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,En=Rt!==void 0?Rt.length:0,Ae=Oe.get($),Un=A.state.lights;if($t===!0&&(mn===!0||P!==Y)){let Wt=P===Y&&$.id===V;te.setState($,P,Wt)}let ft=!1,ir=!1;$.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Un.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ce||$.fog===!0&&Ae.fog!==_e||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==te.numPlanes||Ae.numIntersection!==te.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==Qe||Ae.morphTargets!==Te||Ae.morphNormals!==et||Ae.morphColors!==Zt||Ae.morphTargetsCount!==En||Ae.numLightProbeGrids!==Rm(A.state.lightProbeGridArray)?ft=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==Pt)&&(ir=!0):(ft=!0,Ae.__version=$.version);let Tn=Ae.currentProgram;(ft===!0||ir===!0)&&(Tn=ir===!0?qy($,z,q,me,Pt):ia($,z,q),R&&$.isNodeMaterial&&R.onUpdateProgram($,Tn,Ae));let zl=!1,As=!1,sr=!1,ut=Tn.getUniforms(),gn=Ae.uniforms;if(xe.useProgram(Tn.program)&&(zl=!0,As=!0,sr=!0),$.id!==V&&(V=$.id,As=!0),zl||Y!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ut.setValue(G,"projectionMatrix",P.projectionMatrix),ut.setValue(G,"viewMatrix",P.matrixWorldInverse);let cn=ut.map.cameraPosition;cn!==void 0&&cn.setValue(G,Di.setFromMatrixPosition(P.matrixWorld)),kt.logarithmicDepthBuffer&&ut.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ut.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,As=!0,sr=!0)}if(Ae.needsLights&&(Un.state.sunShadowMap.length>0&&ut.setValue(G,"sunShadowMap",Un.state.sunShadowMap,Ve),Un.state.directionalShadowMap.length>0&&ut.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,Ve),Un.state.spotShadowMap.length>0&&ut.setValue(G,"spotShadowMap",Un.state.spotShadowMap,Ve),Un.state.pointShadowMap.length>0&&ut.setValue(G,"pointShadowMap",Un.state.pointShadowMap,Ve)),q.isSkinnedMesh){ut.setOptional(G,q,"bindMatrix"),ut.setOptional(G,q,"bindMatrixInverse");let Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),ut.setValue(G,"boneTexture",Wt.boneTexture,Ve))}q.isBatchedMesh&&(ut.setOptional(G,q,"batchingTexture"),ut.setValue(G,"batchingTexture",q._matricesTexture,Ve),ut.setOptional(G,q,"batchingIdTexture"),ut.setValue(G,"batchingIdTexture",q._indirectTexture,Ve),ut.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(G,"batchingColorTexture",q._colorsTexture,Ve));let pi=J.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ne.update(q,J,Tn),(As||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ut.setValue(G,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(gn.envMapIntensity.value=z.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=XE()),As){if(ut.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&Zy(gn,sr),_e&&$.fog===!0&&ue.refreshFogUniforms(gn,_e),ue.refreshMaterialUniforms(gn,$,ce,we,A.state.transmissionRenderTarget[P.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Wt=y,cn=0;for(let ji of A.state.lightProbeGridArray)ji.texture!==null&&(Wt.textures[cn]=ji.texture,Wt.min[cn]=ji.boundingBox.min,Wt.max[cn]=ji.boundingBox.max,Wt.resolution[cn]=ji.resolution,cn++);for(let ji in Wt)Wt[ji].length=cn;gn.probesSH.value=Wt.textures,gn.probesMin.value=Wt.min,gn.probesMax.value=Wt.max,gn.probesResolution.value=Wt.resolution}Eo.upload(G,Cm(Ae),gn,Ve)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Eo.upload(G,Cm(Ae),gn,Ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ut.setValue(G,"center",q.center),ut.setValue(G,"modelViewMatrix",q.modelViewMatrix),ut.setValue(G,"normalMatrix",q.normalMatrix),ut.setValue(G,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){let Wt=$.uniformsGroups;for(let cn=0,ji=Wt.length;cn<ji;cn++){let Lm=Wt[cn];Ie.update(Lm,Tn),Ie.bind(Lm,Tn)}}return Tn}function Zy(P,z){P.ambientLightColor.needsUpdate=z,P.lightProbe.needsUpdate=z,P.sunLights.needsUpdate=z,P.sunLightShadows.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function Ky(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(P,z,J){let $=Oe.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(P.texture).__webglTexture=z,Oe.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,z){let J=Oe.get(P);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(P,z=0,J=0){K=P,O=z,k=J;let $=null,q=!1,_e=!1;if(P){let me=Oe.get(P);if(me.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,me.__webglFramebuffer),ie.copy(P.viewport),pe.copy(P.scissor),Me=P.scissorTest,xe.viewport(ie),xe.scissor(pe),xe.setScissorTest(Me),V=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(me.__hasExternalTextures)Ve.rebindTextures(P,Oe.get(P.texture).__webglTexture,Oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ge=P.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(P.width!==Ge.image.width||P.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}let Se=P.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(_e=!0);let Ce=Oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ce[z])?$=Ce[z][J]:$=Ce[z],q=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?$=Oe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ce)?$=Ce[J]:$=Ce,ie.copy(P.viewport),pe.copy(P.scissor),Me=P.scissorTest}else ie.copy(Pe).multiplyScalar(ce).floor(),pe.copy($e).multiplyScalar(ce).floor(),Me=ct;if(J!==0&&($=L),xe.bindFramebuffer(G.FRAMEBUFFER,$)&&xe.drawBuffers(P,$),xe.viewport(ie),xe.scissor(pe),xe.setScissorTest(Me),q){let me=Oe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,J)}else if(_e){let me=z;for(let Se=0;Se<P.textures.length;Se++){let Ce=Oe.get(P.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,J,me)}}else if(P!==null&&J!==0){let me=Oe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,me.__webglTexture,J)}V=-1};function Pm(P){let z=Oe.get(P);return(z.__readFormat!==P.format||z.__readType!==P.type)&&(z.__readFormat=P.format,z.__readType=P.type,z.__formatReadable=kt.textureFormatReadable(P.format),z.__typeReadable=kt.textureTypeReadable(P.type)),z}this.readRenderTargetPixels=function(P,z,J,$,q,_e,Ee,me=0){if(!(P&&P.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se){xe.bindFramebuffer(G.FRAMEBUFFER,Se);try{let Ce=P.textures[me],Ge=Ce.format,Qe=Ce.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Te=Pm(Ce);if(Te.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-$&&J>=0&&J<=P.height-q&&G.readPixels(z,J,$,q,le.convert(Ge),le.convert(Qe),_e)}finally{let Ce=K!==null?Oe.get(K).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,z,J,$,q,_e,Ee,me=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se)if(z>=0&&z<=P.width-$&&J>=0&&J<=P.height-q){xe.bindFramebuffer(G.FRAMEBUFFER,Se);let Ce=P.textures[me],Ge=Ce.format,Qe=Ce.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Te=Pm(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.bufferData(G.PIXEL_PACK_BUFFER,_e.byteLength,G.STREAM_READ),G.readPixels(z,J,$,q,le.convert(Ge),le.convert(Qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Zt=K!==null?Oe.get(K).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Zt);let Pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await qg(G,Pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_e),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(et),G.deleteSync(Pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,z=null,J=0){let $=Math.pow(2,-J),q=Math.floor(P.image.width*$),_e=Math.floor(P.image.height*$),Ee=z!==null?z.x:0,me=z!==null?z.y:0;Ve.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ee,me,q,_e),xe.unbindTexture()},this.copyTextureToTexture=function(P,z,J=null,$=null,q=0,_e=0){let Ee,me,Se,Ce,Ge,Qe,Te,et,Zt,Pt=P.isCompressedTexture?P.mipmaps[_e]:P.image;if(J!==null)Ee=J.max.x-J.min.x,me=J.max.y-J.min.y,Se=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,Ge=J.min.y,Qe=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-q);Ee=Math.floor(Pt.width*ut),me=Math.floor(Pt.height*ut),P.isDataArrayTexture?Se=Pt.depth:P.isData3DTexture?Se=Math.floor(Pt.depth*ut):Se=1,Ce=0,Ge=0,Qe=0}$!==null?(Te=$.x,et=$.y,Zt=$.z):(Te=0,et=0,Zt=0);let Rt=le.convert(z.format),En=le.convert(z.type),Ae;z.isData3DTexture?(Ve.setTexture3D(z,0),Ae=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ve.setTexture2DArray(z,0),Ae=G.TEXTURE_2D_ARRAY):(Ve.setTexture2D(z,0),Ae=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Un=xe.getParameter(G.UNPACK_ROW_LENGTH),ft=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),ir=xe.getParameter(G.UNPACK_SKIP_PIXELS),Tn=xe.getParameter(G.UNPACK_SKIP_ROWS),zl=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(G.UNPACK_SKIP_ROWS,Ge),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe);let As=P.isDataArrayTexture||P.isData3DTexture,sr=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){let ut=Oe.get(P),gn=Oe.get(z),pi=Oe.get(ut.__renderTarget),Wt=Oe.get(gn.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,pi.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let cn=0;cn<Se;cn++)As&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,q,Qe+cn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(z).__webglTexture,_e,Zt+cn)),G.blitFramebuffer(Ce,Ge,Ce+Ee,Ge+me,Te,et,Te+Ee,et+me,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||Oe.has(P)){let ut=Oe.get(P),gn=Oe.get(z);xe.bindFramebuffer(G.READ_FRAMEBUFFER,C),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let pi=0;pi<Se;pi++)As?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ut.__webglTexture,q,Qe+pi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ut.__webglTexture,q),sr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,_e,Zt+pi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,_e),q!==0?G.blitFramebuffer(Ce,Ge,Ce+Ee,Ge+me,Te,et,Te+Ee,et+me,G.COLOR_BUFFER_BIT,G.NEAREST):sr?G.copyTexSubImage3D(Ae,_e,Te,et,Zt+pi,Ce,Ge,Ee,me):G.copyTexSubImage2D(Ae,_e,Te,et,Ce,Ge,Ee,me);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else sr?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Se,Rt,En,Pt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Se,Rt,Pt.data):G.texSubImage3D(Ae,_e,Te,et,Zt,Ee,me,Se,Rt,En,Pt):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,_e,Te,et,Ee,me,Rt,En,Pt.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,_e,Te,et,Pt.width,Pt.height,Rt,Pt.data):G.texSubImage2D(G.TEXTURE_2D,_e,Te,et,Ee,me,Rt,En,Pt);xe.pixelStorei(G.UNPACK_ROW_LENGTH,Un),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,ir),xe.pixelStorei(G.UNPACK_SKIP_ROWS,Tn),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,zl),_e===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(P){Oe.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){O=0,k=0,K=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var D0={type:"change"},kd={type:"start"},U0={type:"end"},zu=new Kn,N0=new en,qE=Math.cos(70*Wn.DEG2RAD),rn=new D,$n=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bd=1e-6,Hu=class extends Ua{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Yn,this._lastTargetPosition=new D,this._quat=new Yn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yo,this._sphericalDelta=new yo,this._scale=1,this._panOffset=new D,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new D,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZE.bind(this),this._onPointerDown=YE.bind(this),this._onPointerUp=KE.bind(this),this._onContextMenu=iT.bind(this),this._onMouseWheel=QE.bind(this),this._onKeyDown=eT.bind(this),this._onTouchStart=tT.bind(this),this._onTouchMove=nT.bind(this),this._onMouseDown=JE.bind(this),this._onMouseMove=jE.bind(this),this._interceptControlDown=sT.bind(this),this._interceptControlUp=rT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(D0),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zu.origin.copy(this.object.position),zu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zu.direction))<qE?this.object.lookAt(this.target):(N0.setFromNormalAndCoplanarPoint(this.object.up,this.target),zu.intersectPlane(N0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bd||this._lastTargetPosition.distanceToSquared(this.target)>Bd?(this.dispatchEvent(D0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function YE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ZE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function KE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U0),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function JE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case Bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case Bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(kd)}function jE(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function QE(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(kd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(U0))}function eT(n){this.enabled!==!1&&this._handleKeyDown(n)}function tT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case yi.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case yi.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(kd)}function nT(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function iT(n){this.enabled!==!1&&n.preventDefault()}function sT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Vu=class extends hr{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new Aa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}parse(e){function t(c){let u=new DataView(c),f=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*f===u.byteLength)return!0;let m=[115,111,108,105,100];for(let x=0;x<5;x++)if(i(m,u,x))return!1;return!0}function i(c,u,f){for(let h=0,d=c.length;h<d;h++)if(c[h]!==u.getUint8(f+h))return!1;return!0}function s(c){let u=new DataView(c),f=u.getUint32(80,!0),h,d,m,x=!1,g,p,_,M,y;for(let E=0;E<=70;E++)u.getUint32(E,!1)==1129270351&&u.getUint8(E+4)==82&&u.getUint8(E+5)==61&&(x=!0,g=new Float32Array(f*3*3),p=u.getUint8(E+6)/255,_=u.getUint8(E+7)/255,M=u.getUint8(E+8)/255,y=u.getUint8(E+9)/255);let b=84,A=50,v=new Ct,S=new Float32Array(f*3*3),T=new Float32Array(f*3*3),w=new Be;for(let E=0;E<f;E++){let R=b+E*A,L=u.getFloat32(R,!0),C=u.getFloat32(R+4,!0),U=u.getFloat32(R+8,!0);if(x){let O=u.getUint16(R+48,!0);(O&32768)===0?(h=(O&31)/31,d=(O>>5&31)/31,m=(O>>10&31)/31):(h=p,d=_,m=M)}for(let O=1;O<=3;O++){let k=R+O*12,K=E*3*3+(O-1)*3;S[K]=u.getFloat32(k,!0),S[K+1]=u.getFloat32(k+4,!0),S[K+2]=u.getFloat32(k+8,!0),T[K]=L,T[K+1]=C,T[K+2]=U,x&&(w.setRGB(h,d,m,Fn),g[K]=w.r,g[K+1]=w.g,g[K+2]=w.b)}}return v.setAttribute("position",new ot(S,3)),v.setAttribute("normal",new ot(T,3)),x&&(v.setAttribute("color",new ot(g,3)),v.hasColors=!0,v.alpha=y),v}function r(c){let u=new Ct,f=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,m=0,x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),p=new RegExp("normal"+x+x+x,"g"),_=[],M=[],y=[],b=new D,A,v=0,S=0,T=0;for(;(A=f.exec(c))!==null;){S=T;let w=A[0],E=(A=d.exec(w))!==null?A[1]:"";for(y.push(E);(A=h.exec(w))!==null;){let C=0,U=0,O=A[0];for(;(A=p.exec(O))!==null;)b.x=parseFloat(A[1]),b.y=parseFloat(A[2]),b.z=parseFloat(A[3]),U++;for(;(A=g.exec(O))!==null;)_.push(parseFloat(A[1]),parseFloat(A[2]),parseFloat(A[3])),M.push(b.x,b.y,b.z),C++,T++;U!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),C!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}let R=S,L=T-S;u.userData.groupNames=y,u.addGroup(R,L,v),v++}return u.setAttribute("position",new zt(_,3)),u.setAttribute("normal",new zt(M,3)),u}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let u=new Uint8Array(c.length);for(let f=0;f<c.length;f++)u[f]=c.charCodeAt(f)&255;return u.buffer||u}else return c}let l=a(e);return t(l)?s(l):r(o(e))}};function zd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=F0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let m=F0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function F0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new ot(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);a.setComponent(h+f,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Qo=sv(Z0());var tp=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},H=(n,e,t)=>(tp(n,e,"read from private field"),t?t.call(n):e.get(n)),Ke=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},pn=(n,e,t,i)=>(tp(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),AT=(n,e,t,i)=>({set _(s){pn(n,e,s,t)},get _(){return H(n,e,i)}}),nt=(n,e,t)=>(tp(n,e,"access private method"),t),at=new Uint8Array(8),$i=new DataView(at.buffer),on=n=>[(n%256+256)%256],mt=n=>($i.setUint16(0,n,!1),[at[0],at[1]]),RT=n=>($i.setInt16(0,n,!1),[at[0],at[1]]),J0=n=>($i.setUint32(0,n,!1),[at[1],at[2],at[3]]),be=n=>($i.setUint32(0,n,!1),[at[0],at[1],at[2],at[3]]),CT=n=>($i.setInt32(0,n,!1),[at[0],at[1],at[2],at[3]]),wr=n=>($i.setUint32(0,Math.floor(n/2**32),!1),$i.setUint32(4,n,!1),[at[0],at[1],at[2],at[3],at[4],at[5],at[6],at[7]]),np=n=>($i.setInt16(0,2**8*n,!1),[at[0],at[1]]),Gi=n=>($i.setInt32(0,2**16*n,!1),[at[0],at[1],at[2],at[3]]),$d=n=>($i.setInt32(0,2**30*n,!1),[at[0],at[1],at[2],at[3]]),ci=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Ju=n=>n&&n[n.length-1],ip=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Wi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},j0=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},Q0=j0(0),e_=n=>[Gi(n[0]),Gi(n[1]),$d(n[2]),Gi(n[3]),Gi(n[4]),$d(n[5]),Gi(n[6]),Gi(n[7]),$d(n[8])],ja=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(ja):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,ja(t)])),Io=n=>n>=0&&n<2**32,Jt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ut=(n,e,t,i,s)=>Jt(n,[on(e),J0(t),i??[]],s),IT=n=>{let e=512;return n.fragmented?Jt("ftyp",[ci("iso5"),be(e),ci("iso5"),ci("iso6"),ci("mp41")]):Jt("ftyp",[ci("isom"),be(e),ci("isom"),n.holdsAvc?ci("avc1"):[],ci("mp41")])},Xd=n=>({type:"mdat",largeSize:n}),PT=n=>({type:"free",size:n}),Xu=(n,e,t=!1)=>Jt("moov",null,[LT(e,n),...n.map(i=>DT(i,e)),t?u1(n):null]),LT=(n,e)=>{let t=Wi(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=ip(o.samples);return a.presentationTimestamp+a.duration})),Zd),i=Math.max(...e.map(o=>o.id))+1,s=!Io(n)||!Io(t),r=s?wr:be;return Ut("mvhd",+s,0,[r(n),r(n),be(Zd),r(t),Gi(1),np(1),Array(10).fill(0),e_(Q0),Array(24).fill(0),be(i)])},DT=(n,e)=>Jt("trak",null,[NT(n,e),UT(n,e)]),NT=(n,e)=>{let t=ip(n.samples),i=Wi(t?t.presentationTimestamp+t.duration:0,Zd),s=!Io(e)||!Io(i),r=s?wr:be,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?j0(n.info.rotation):n.info.rotation:o=Q0,Ut("tkhd",+s,3,[r(e),r(e),be(n.id),be(0),r(i),Array(8).fill(0),mt(0),mt(0),np(n.info.type==="audio"?1:0),mt(0),e_(o),Gi(n.info.type==="video"?n.info.width:0),Gi(n.info.type==="video"?n.info.height:0)])},UT=(n,e)=>Jt("mdia",null,[FT(n,e),OT(n.info.type==="video"?"vide":"soun"),BT(n)]),FT=(n,e)=>{let t=ip(n.samples),i=Wi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Io(e)||!Io(i),r=s?wr:be;return Ut("mdhd",+s,0,[r(e),r(e),be(n.timescale),r(i),mt(21956),mt(0)])},OT=n=>Ut("hdlr",0,0,[ci("mhlr"),ci(n),be(0),be(0),be(0),ci("mp4-muxer-hdlr",!0)]),BT=n=>Jt("minf",null,[n.info.type==="video"?kT():zT(),HT(),WT(n)]),kT=()=>Ut("vmhd",0,1,[mt(0),mt(0),mt(0),mt(0)]),zT=()=>Ut("smhd",0,0,[mt(0),mt(0)]),HT=()=>Jt("dinf",null,[VT()]),VT=()=>Ut("dref",0,0,[be(1)],[GT()]),GT=()=>Ut("url ",0,1),WT=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Jt("stbl",null,[$T(n),s1(n),r1(n),o1(n),a1(n),l1(n),e?c1(n):null])},$T=n=>Ut("stsd",0,0,[be(1)],[n.info.type==="video"?XT(v1[n.info.codec],n):t1(M1[n.info.codec],n)]),XT=(n,e)=>Jt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),Array(12).fill(0),mt(e.info.width),mt(e.info.height),be(4718592),be(4718592),be(0),mt(1),Array(32).fill(0),mt(24),RT(65535)],[S1[e.info.codec](e),e.info.decoderConfig.colorSpace?KT(e):null]),qT={bt709:1,bt470bg:5,smpte170m:6},YT={bt709:1,smpte170m:6,"iec61966-2-1":13},ZT={rgb:0,bt709:1,bt470bg:5,smpte170m:6},KT=n=>Jt("colr",[ci("nclx"),mt(qT[n.info.decoderConfig.colorSpace.primaries]),mt(YT[n.info.decoderConfig.colorSpace.transfer]),mt(ZT[n.info.decoderConfig.colorSpace.matrix]),on((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),JT=n=>n.info.decoderConfig&&Jt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),jT=n=>n.info.decoderConfig&&Jt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),QT=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ut("vpcC",1,0,[on(i),on(s),on(a),on(2),on(2),on(2),mt(0)])},e1=()=>{let t=(1<<7)+1;return Jt("av1C",[t,0,0,0])},t1=(n,e)=>Jt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),be(0),mt(e.info.numberOfChannels),mt(16),mt(0),mt(0),Gi(e.info.sampleRate)],[b1[e.info.codec](e)]),n1=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Ut("esds",0,0,[be(58753152),on(32+e.byteLength),mt(1),on(0),be(75530368),on(18+e.byteLength),on(64),on(21),J0(0),be(130071),be(130071),be(92307584),on(e.byteLength),...e,be(109084800),on(1),on(2)])},i1=n=>{var s;let e=3840,t=0,i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Jt("dOps",[on(0),on(n.info.numberOfChannels),mt(e),be(n.info.sampleRate),np(t),on(0)])},s1=n=>Ut("stts",0,0,[be(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[be(e.sampleCount),be(e.sampleDelta)])]),r1=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Ut("stss",0,0,[be(e.length),e.map(([t])=>be(t+1))])},o1=n=>Ut("stsc",0,0,[be(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[be(e.firstChunk),be(e.samplesPerChunk),be(1)])]),a1=n=>Ut("stsz",0,0,[be(0),be(n.samples.length),n.samples.map(e=>be(e.size))]),l1=n=>n.finalizedChunks.length>0&&Ju(n.finalizedChunks).offset>=2**32?Ut("co64",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>wr(e.offset))]):Ut("stco",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>be(e.offset))]),c1=n=>Ut("ctts",0,0,[be(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[be(e.sampleCount),be(e.sampleCompositionTimeOffset)])]),u1=n=>Jt("mvex",null,n.map(h1)),h1=n=>Ut("trex",0,0,[be(n.id),be(1),be(0),be(0),be(0)]),K0=(n,e)=>Jt("moof",null,[f1(n),...e.map(d1)]),f1=n=>Ut("mfhd",0,0,[be(n)]),t_=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},d1=n=>Jt("traf",null,[p1(n),m1(n),g1(n)]),p1=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:t_(t)};return Ut("tfhd",0,e,[be(n.id),be(i.duration),be(i.size),be(i.flags)])},m1=n=>Ut("tfdt",1,0,[wr(Wi(n.currentChunk.startTimestamp,n.timescale))]),g1=n=>{let e=n.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(x=>x.size),i=n.currentChunk.samples.map(t_),s=n.currentChunk.samples.map(x=>Wi(x.presentationTimestamp-x.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],u=r.size>1,f=o.size>1,h=!c&&a.size>1,d=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+c,m|=256*+u,m|=512*+f,m|=1024*+h,m|=2048*+d,Ut("trun",1,m,[be(n.currentChunk.samples.length),be(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?be(i[0]):[],n.currentChunk.samples.map((x,g)=>[u?be(e[g]):[],f?be(t[g]):[],h?be(i[g]):[],d?CT(s[g]):[]])])},_1=n=>Jt("mfra",null,[...n.map(x1),y1()]),x1=(n,e)=>Ut("tfra",1,0,[be(n.id),be(63),be(n.finalizedChunks.length),n.finalizedChunks.map(i=>[wr(Wi(i.startTimestamp,n.timescale)),wr(i.moofOffset),be(e+1),be(1),be(1)])]),y1=()=>Ut("mfro",0,0,[be(0)]),v1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},S1={avc:JT,hevc:jT,vp9:QT,av1:e1},M1={aac:"mp4a",opus:"Opus"},b1={aac:n1,opus:i1};var ih=class{},sp=class extends ih{constructor(){super(...arguments),this.buffer=null}},n_=class extends ih{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},w1=class extends ih{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},yr,Ao,i_=class{constructor(){this.pos=0,Ke(this,yr,new Uint8Array(8)),Ke(this,Ao,new DataView(H(this,yr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){H(this,Ao).setUint32(0,n,!1),this.write(H(this,yr).subarray(0,4))}writeU64(n){H(this,Ao).setUint32(0,Math.floor(n/2**32),!1),H(this,Ao).setUint32(4,n,!1),this.write(H(this,yr).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)H(this,Ao).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(H(this,yr));n.length%8!==0&&this.write(H(this,yr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};yr=new WeakMap;Ao=new WeakMap;var qu,br,il,Ka,Yu,qd,E1=class extends i_{constructor(n){super(),Ke(this,Yu),Ke(this,qu,void 0),Ke(this,br,new ArrayBuffer(2**16)),Ke(this,il,new Uint8Array(H(this,br))),Ke(this,Ka,0),pn(this,qu,n)}write(n){nt(this,Yu,qd).call(this,this.pos+n.byteLength),H(this,il).set(n,this.pos),this.pos+=n.byteLength,pn(this,Ka,Math.max(H(this,Ka),this.pos))}finalize(){nt(this,Yu,qd).call(this,this.pos),H(this,qu).buffer=H(this,br).slice(0,Math.max(H(this,Ka),this.pos))}};qu=new WeakMap;br=new WeakMap;il=new WeakMap;Ka=new WeakMap;Yu=new WeakSet;qd=function(n){let e=H(this,br).byteLength;for(;e<n;)e*=2;if(e===H(this,br).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(H(this,il),0),pn(this,br,t),pn(this,il,i)};var T1=2**24,A1=2,Qa,vr,Ja,ps,Qn,ju,Yd,rp,s_,op,r_,el,Qu,ap=class extends i_{constructor(n){var e,t;super(),Ke(this,ju),Ke(this,rp),Ke(this,op),Ke(this,el),Ke(this,Qa,void 0),Ke(this,vr,[]),Ke(this,Ja,void 0),Ke(this,ps,void 0),Ke(this,Qn,[]),pn(this,Qa,n),pn(this,Ja,((e=n.options)==null?void 0:e.chunked)??!1),pn(this,ps,((t=n.options)==null?void 0:t.chunkSize)??T1)}write(n){H(this,vr).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var t,i;if(H(this,vr).length===0)return;let n=[],e=[...H(this,vr)].sort((s,r)=>s.start-r.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let s=1;s<e.length;s++){let r=n[n.length-1],o=e[s];o.start<=r.start+r.size?r.size=Math.max(r.size,o.start+o.data.byteLength-r.start):n.push({start:o.start,size:o.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of H(this,vr))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);H(this,Ja)?(nt(this,ju,Yd).call(this,s.data,s.start),nt(this,el,Qu).call(this)):(i=(t=H(this,Qa).options).onData)==null||i.call(t,s.data,s.start)}H(this,vr).length=0}finalize(){H(this,Ja)&&nt(this,el,Qu).call(this,!0)}};Qa=new WeakMap;vr=new WeakMap;Ja=new WeakMap;ps=new WeakMap;Qn=new WeakMap;ju=new WeakSet;Yd=function(n,e){let t=H(this,Qn).findIndex(a=>a.start<=e&&e<a.start+H(this,ps));t===-1&&(t=nt(this,op,r_).call(this,e));let i=H(this,Qn)[t],s=e-i.start,r=n.subarray(0,Math.min(H(this,ps)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(nt(this,rp,s_).call(this,i,o),i.written[0].start===0&&i.written[0].end===H(this,ps)&&(i.shouldFlush=!0),H(this,Qn).length>A1){for(let a=0;a<H(this,Qn).length-1;a++)H(this,Qn)[a].shouldFlush=!0;nt(this,el,Qu).call(this)}r.byteLength<n.byteLength&&nt(this,ju,Yd).call(this,n.subarray(r.byteLength),e+r.byteLength)};rp=new WeakSet;s_=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};op=new WeakSet;r_=function(n){let t={start:Math.floor(n/H(this,ps))*H(this,ps),data:new Uint8Array(H(this,ps)),written:[],shouldFlush:!1};return H(this,Qn).push(t),H(this,Qn).sort((i,s)=>i.start-s.start),H(this,Qn).indexOf(t)};el=new WeakSet;Qu=function(n=!1){var e,t;for(let i=0;i<H(this,Qn).length;i++){let s=H(this,Qn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(t=(e=H(this,Qa).options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start);H(this,Qn).splice(i--,1)}}};var R1=class extends ap{constructor(n){var e;super(new n_({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}))}},Zd=1e3,C1=["avc","hevc","vp9","av1"],I1=["aac","opus"],P1=2082844800,L1=["strict","offset","cross-track-offset"],De,He,eh,jn,vn,dn,Ro,Co,lp,Sr,Mr,tl,Kd,o_,Jd,a_,cp,l_,jd,c_,up,u_,Zu,Qd,Vi,ds,hp,h_,nl,th,nh,fp,Po,sl,Ku,ep,f_=class{constructor(n){if(Ke(this,Kd),Ke(this,Jd),Ke(this,cp),Ke(this,jd),Ke(this,up),Ke(this,Zu),Ke(this,Vi),Ke(this,hp),Ke(this,nl),Ke(this,nh),Ke(this,Po),Ke(this,Ku),Ke(this,De,void 0),Ke(this,He,void 0),Ke(this,eh,void 0),Ke(this,jn,void 0),Ke(this,vn,null),Ke(this,dn,null),Ke(this,Ro,Math.floor(Date.now()/1e3)+P1),Ke(this,Co,[]),Ke(this,lp,1),Ke(this,Sr,[]),Ke(this,Mr,[]),Ke(this,tl,!1),nt(this,Kd,o_).call(this,n),n.video=ja(n.video),n.audio=ja(n.audio),n.fastStart=ja(n.fastStart),this.target=n.target,pn(this,De,{firstTimestampBehavior:"strict",...n}),n.target instanceof sp)pn(this,He,new E1(n.target));else if(n.target instanceof n_)pn(this,He,new ap(n.target));else if(n.target instanceof w1)pn(this,He,new R1(n.target));else throw new Error(`Invalid target: ${n.target}`);nt(this,jd,c_).call(this),nt(this,Jd,a_).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(nt(this,Ku,ep).call(this),!H(this,De).video)throw new Error("No video track declared.");if(typeof H(this,De).fastStart=="object"&&H(this,vn).samples.length===H(this,De).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${H(this,De).fastStart.expectedVideoChunks}).`);let o=nt(this,Zu,Qd).call(this,H(this,vn),n,e,t,i,s,r);if(H(this,De).fastStart==="fragmented"&&H(this,dn)){for(;H(this,Mr).length>0&&H(this,Mr)[0].decodeTimestamp<=o.decodeTimestamp;){let a=H(this,Mr).shift();nt(this,Vi,ds).call(this,H(this,dn),a)}o.decodeTimestamp<=H(this,dn).lastDecodeTimestamp?nt(this,Vi,ds).call(this,H(this,vn),o):H(this,Sr).push(o)}else nt(this,Vi,ds).call(this,H(this,vn),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(nt(this,Ku,ep).call(this),!H(this,De).audio)throw new Error("No audio track declared.");if(typeof H(this,De).fastStart=="object"&&H(this,dn).samples.length===H(this,De).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${H(this,De).fastStart.expectedAudioChunks}).`);let r=nt(this,Zu,Qd).call(this,H(this,dn),n,e,t,i,s);if(H(this,De).fastStart==="fragmented"&&H(this,vn)){for(;H(this,Sr).length>0&&H(this,Sr)[0].decodeTimestamp<=r.decodeTimestamp;){let o=H(this,Sr).shift();nt(this,Vi,ds).call(this,H(this,vn),o)}r.decodeTimestamp<=H(this,vn).lastDecodeTimestamp?nt(this,Vi,ds).call(this,H(this,dn),r):H(this,Mr).push(r)}else nt(this,Vi,ds).call(this,H(this,dn),r)}finalize(){if(H(this,tl))throw new Error("Cannot finalize a muxer more than once.");if(H(this,De).fastStart==="fragmented"){for(let e of H(this,Sr))nt(this,Vi,ds).call(this,H(this,vn),e);for(let e of H(this,Mr))nt(this,Vi,ds).call(this,H(this,dn),e);nt(this,nh,fp).call(this,!1)}else H(this,vn)&&nt(this,nl,th).call(this,H(this,vn)),H(this,dn)&&nt(this,nl,th).call(this,H(this,dn));let n=[H(this,vn),H(this,dn)].filter(Boolean);if(H(this,De).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Xu(n,H(this,Ro)),r=H(this,He).measureBox(s);e=H(this,He).measureBox(H(this,jn));let o=H(this,He).pos+r+e;for(let a of H(this,Co)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(H(this,jn).largeSize=!0)}let t=Xu(n,H(this,Ro));H(this,He).writeBox(t),H(this,jn).size=e,H(this,He).writeBox(H(this,jn));for(let i of H(this,Co))for(let s of i.samples)H(this,He).write(s.data),s.data=null}else if(H(this,De).fastStart==="fragmented"){let e=H(this,He).pos,t=_1(n);H(this,He).writeBox(t);let i=H(this,He).pos-e;H(this,He).seek(H(this,He).pos-4),H(this,He).writeU32(i)}else{let e=H(this,He).offsets.get(H(this,jn)),t=H(this,He).pos-e;H(this,jn).size=t,H(this,jn).largeSize=t>=2**32,H(this,He).patchBox(H(this,jn));let i=Xu(n,H(this,Ro));if(typeof H(this,De).fastStart=="object"){H(this,He).seek(H(this,eh)),H(this,He).writeBox(i);let s=e-H(this,He).pos;H(this,He).writeBox(PT(s))}else H(this,He).writeBox(i)}nt(this,Po,sl).call(this),H(this,He).finalize(),pn(this,tl,!0)}};De=new WeakMap;He=new WeakMap;eh=new WeakMap;jn=new WeakMap;vn=new WeakMap;dn=new WeakMap;Ro=new WeakMap;Co=new WeakMap;lp=new WeakMap;Sr=new WeakMap;Mr=new WeakMap;tl=new WeakMap;Kd=new WeakSet;o_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof ih))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!C1.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!I1.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!L1.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Jd=new WeakSet;a_=function(){var n;if(H(this,He).writeBox(IT({holdsAvc:((n=H(this,De).video)==null?void 0:n.codec)==="avc",fragmented:H(this,De).fastStart==="fragmented"})),pn(this,eh,H(this,He).pos),H(this,De).fastStart==="in-memory")pn(this,jn,Xd(!1));else if(H(this,De).fastStart!=="fragmented"){if(typeof H(this,De).fastStart=="object"){let e=nt(this,cp,l_).call(this);H(this,He).seek(H(this,He).pos+e)}pn(this,jn,Xd(!0)),H(this,He).writeBox(H(this,jn))}nt(this,Po,sl).call(this)};cp=new WeakSet;l_=function(){if(typeof H(this,De).fastStart!="object")return;let n=0,e=[H(this,De).fastStart.expectedVideoChunks,H(this,De).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};jd=new WeakSet;c_=function(){if(H(this,De).video&&pn(this,vn,{id:1,info:{type:"video",codec:H(this,De).video.codec,width:H(this,De).video.width,height:H(this,De).video.height,rotation:H(this,De).video.rotation??0,decoderConfig:null},timescale:H(this,De).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,De).audio&&(pn(this,dn,{id:H(this,De).video?2:1,info:{type:"audio",codec:H(this,De).audio.codec,numberOfChannels:H(this,De).audio.numberOfChannels,sampleRate:H(this,De).audio.sampleRate,decoderConfig:null},timescale:H(this,De).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,De).audio.codec==="aac")){let n=nt(this,up,u_).call(this,2,H(this,De).audio.sampleRate,H(this,De).audio.numberOfChannels);H(this,dn).info.decoderConfig={codec:H(this,De).audio.codec,description:n,numberOfChannels:H(this,De).audio.numberOfChannels,sampleRate:H(this,De).audio.sampleRate}}};up=new WeakSet;u_=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};Zu=new WeakSet;Qd=function(n,e,t,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,u=nt(this,hp,h_).call(this,a,l,n);return a=u.presentationTimestamp,l=u.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Wi(c,n.timescale)}};Vi=new WeakSet;ds=function(n,e){H(this,De).fastStart!=="fragmented"&&n.samples.push(e);let t=Wi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Wi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,H(this,De).fastStart!=="fragmented"){let o=Ju(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Ju(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,H(this,De).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Wi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(H(this,De).fastStart==="fragmented"){let r=H(this,vn)??H(this,dn),o=H(this,De).minFragmentDuration??1;n===r&&e.type==="key"&&s>=o&&(i=!0,nt(this,nh,fp).call(this))}else i=s>=.5}i&&(n.currentChunk&&nt(this,nl,th).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};hp=new WeakSet;h_=function(n,e,t){var o,a;let i=H(this,De).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(H(this,De).firstTimestampBehavior==="offset"||H(this,De).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let l;H(this,De).firstTimestampBehavior==="offset"?l=t.firstDecodeTimestamp:l=Math.min(((o=H(this,vn))==null?void 0:o.firstDecodeTimestamp)??1/0,((a=H(this,dn))==null?void 0:a.firstDecodeTimestamp)??1/0),e-=l,n-=l}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};nl=new WeakSet;th=function(n){if(H(this,De).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),H(this,Co).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Ju(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),H(this,De).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=H(this,He).pos;for(let e of n.currentChunk.samples)H(this,He).write(e.data),e.data=null;nt(this,Po,sl).call(this)}};nh=new WeakSet;fp=function(n=!0){if(H(this,De).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[H(this,vn),H(this,dn)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=AT(this,lp)._++;if(t===1){let a=Xu(e,H(this,Ro),!0);H(this,He).writeBox(a)}let i=H(this,He).pos,s=K0(t,e);H(this,He).writeBox(s);{let a=Xd(!1),l=0;for(let u of e)for(let f of u.currentChunk.samples)l+=f.size;let c=H(this,He).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=H(this,He).measureBox(a)+l),a.size=c,H(this,He).writeBox(a)}for(let a of e){a.currentChunk.offset=H(this,He).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)H(this,He).write(l.data),l.data=null}let r=H(this,He).pos;H(this,He).seek(H(this,He).offsets.get(s));let o=K0(t,e);H(this,He).writeBox(o),H(this,He).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),H(this,Co).push(a.currentChunk),a.currentChunk=null;n&&nt(this,Po,sl).call(this)};Po=new WeakSet;sl=function(){H(this,He)instanceof ap&&H(this,He).flush()};Ku=new WeakSet;ep=function(){if(H(this,tl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Lo=Math.pow(2,-24),rl=Symbol("SKIP_GENERATION"),sh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[rl]:!1};function It(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function ol(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function dp(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function rh(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function lt(n,e){return e[n+15]===65535}function yt(n,e){return e[n+6]}function Tt(n,e){return e[n+14]}function gt(n){return n+8}function _t(n,e){let t=e[n+6];return n+t*8}function Do(n,e){return e[n+7]}function oh(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,m=-1/0,x=-1/0,g=-1/0,p=n.offset||0;for(let _=(e-p)*6,M=(e+t-p)*6;_<M;_+=6){let y=n[_+0],b=n[_+1],A=y-b,v=y+b;A<r&&(r=A),v>l&&(l=v),y<f&&(f=y),y>m&&(m=y);let S=n[_+2],T=n[_+3],w=S-T,E=S+T;w<o&&(o=w),E>c&&(c=E),S<h&&(h=S),S>x&&(x=S);let R=n[_+4],L=n[_+5],C=R-L,U=R+L;C<a&&(a=C),U>u&&(u=U),R<d&&(d=R),R>g&&(g=R)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=m,s[4]=x,s[5]=g}var qi=8,mp=8,pp=new Int32Array(qi),Xi=new Float32Array(qi*6),No=new Float32Array(qi*6),Ei=new Float32Array(6),ah=new Float32Array(6),Hs=new Int32Array(mp),p_=new Float32Array(mp*6);function U1(n,e,t,i){for(let s=0;s<3;s++){let r=e[n+2*s],o=e[n+2*s+1],a=r-o,l=r+o;a<t[i+s]&&(t[i+s]=a),l>t[i+s+3]&&(t[i+s+3]=l)}}function m_(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],s=n[e+5]-n[e+2];return 2*(t*i+i*s+s*t)}function g_(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=ol(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=ol(n),o!==-1&&(a=F1(t,i,s,o));else if(r===2){let l=rh(n),c=1.25*s,u=t.offset||0,f=(i-u)*6,h=(i+s-u)*6;for(let d=0;d<3;d++){let m=e[d],p=(e[d+3]-m)/qi;if(s<mp){for(let _=0;_<s;_++){let M=f+_*6,y=t[M+2*d],b=_;for(;b>0&&t[Hs[b-1]+2*d]>y;)Hs[b]=Hs[b-1],b--;Hs[b]=M}for(let _=0;_<3;_++)Ei[_]=1/0,Ei[_+3]=-1/0,ah[_]=1/0,ah[_+3]=-1/0;for(let _=s-1;_>=0;_--)dp(Hs[_],t,ah),p_.set(ah,_*6);for(let _=0;_<s-1;_++){dp(Hs[_],t,Ei);let M=t[Hs[_+1]+2*d];if(t[Hs[_]+2*d]===M)continue;let y=_+1,b=s-y,A=rh(Ei)/l,v=m_(p_,y*6)/l,S=1+1.25*(A*y+v*b);S<c&&(o=d,c=S,a=M)}}else{for(let y=0;y<qi;y++){pp[y]=0;for(let b=0;b<3;b++)Xi[y*6+b]=1/0,Xi[y*6+b+3]=-1/0}for(let y=f;y<h;y+=6){let v=~~((t[y+2*d]-m)/p);v>=qi&&(v=qi-1),pp[v]++,U1(y,t,Xi,v*6)}let _=(qi-1)*6;for(let y=0;y<6;y++)No[_+y]=Xi[_+y];for(let y=qi-2;y>=0;y--){let b=y*6,A=b+6;for(let v=0;v<3;v++)No[b+v]=Math.min(Xi[b+v],No[A+v]),No[b+v+3]=Math.max(Xi[b+v+3],No[A+v+3])}let M=0;for(let y=0;y<qi-1;y++){let b=y*6,A=pp[y];if(A!==0)for(let E=0;E<3;E++)M===0?(Ei[E]=Xi[b+E],Ei[E+3]=Xi[b+E+3]):(Ei[E]=Math.min(Ei[E],Xi[b+E]),Ei[E+3]=Math.max(Ei[E+3],Xi[b+E+3]));M+=A;let v=0,S=0;M!==0&&(v=rh(Ei)/l);let T=s-M;T!==0&&(S=m_(No,b+6)/l);let w=1+1.25*(v*M+S*T);w<c&&(o=d,c=w,a=m+p+y*p)}}}}else typeof r=="function"?{axis:o,pos:a}=r(n,e,t,i,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function F1(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}function __(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+c]<l;)o++;for(;o<=a&&t[(a-u)*6+c]>=l;)a--;if(o<a){for(let f=0;f<e;f++){let h=n[o*e+f];n[o*e+f]=n[a*e+f],n[a*e+f]=h}for(let f=0;f<6;f++){let h=o-u,d=a-u,m=t[h*6+f];t[h*6+f]=t[d*6+f],t[d*6+f]=m}o++,a--}else return o}}var O1=Math.pow(2,32),Uo=new Float32Array(6),lh=new Float32Array(6);function B1(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:f,useSharedArrayBuffer:h=!1}=s,d=n.primitiveBuffer,m=n.primitiveBufferStride,x=h?SharedArrayBuffer:ArrayBuffer,g=new x(32*Math.max(1,2*Math.ceil(i)-1)),p=new Float32Array(g),_=new Uint32Array(g),M=new Uint16Array(g),y=0,b=!1;return oh(e,t,i,Uo,lh),S(t,i,0),g.slice(0,y*32);function A(T){f&&f((T-r.offset)/r.count)}function v(T,w,E){let R=T*2;_[T+6]=w,M[R+14]=E,M[R+15]=65535,A(w+E)}function S(T,w,E){let R=y++,L=R*8;p.set(Uo,L),!b&&E>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let C=w>c;if(w<=l&&!C||E>=o){v(L,T,w);return}let U=g_(Uo,lh,e,T,w,u),O=U.axis===-1?-1:__(d,m,e,T,w,U);if(U.axis===-1||O===T||O===T+w){if(!C){v(L,T,w);return}U.axis=Math.max(0,ol(Uo)),O=T+Math.max(1,Math.floor(w/2))}_[L+7]=U.axis;let k=O-T;oh(e,T,k,Uo,lh),S(T,k,E+1);let K=y-R;if(K>O1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[L+6]=K;let V=w-k;oh(e,O,V,Uo,lh),S(O,V,E+1)}}function x_(n,e){let t=n.getRootRanges(e.range),i=t[0],s=t[t.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},o=new Float32Array(6*r.count);o.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,o),n._roots=t.map(a=>B1(n,o,a.offset,a.count,e,r))}var Vs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var gp=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},je=new gp;var Gs,Oo,Fo=[],ch=new Vs(()=>new dt);function y_(n,e,t,i,s,r){Gs=ch.getPrimitive(),Oo=ch.getPrimitive(),Fo.push(Gs,Oo),je.setBuffer(n._roots[e]);let o=_p(0,n.geometry,t,i,s,r);je.clearBuffer(),ch.releasePrimitive(Gs),ch.releasePrimitive(Oo),Fo.pop(),Fo.pop();let a=Fo.length;return a>0&&(Oo=Fo[a-1],Gs=Fo[a-2]),o}function _p(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=n*2;if(lt(u,l)){let h=yt(n,c),d=Tt(u,l);return It(n,a,Gs),i(h,d,!1,o,r+n/8,Gs)}else{let w=function(R){let{uint16Array:L,uint32Array:C}=je,U=R*2;for(;!lt(U,L);)R=gt(R),U=R*2;return yt(R,C)},E=function(R){let{uint16Array:L,uint32Array:C}=je,U=R*2;for(;!lt(U,L);)R=_t(R,C),U=R*2;return yt(R,C)+Tt(U,L)},h=gt(n),d=_t(n,c),m=h,x=d,g,p,_,M;if(s&&(_=Gs,M=Oo,It(m,a,_),It(x,a,M),g=s(_),p=s(M),p<g)){m=d,x=h;let R=g;g=p,p=R,_=M}_||(_=Gs,It(m,a,_));let y=lt(m*2,l),b=t(_,y,g,o+1,r+m/8),A;if(b===2){let R=w(m),C=E(m)-R;A=i(R,C,!0,o+1,r+m/8,_)}else A=b&&_p(m,e,t,i,s,r,o+1);if(A)return!0;M=Oo,It(x,a,M);let v=lt(x*2,l),S=t(M,v,p,o+1,r+x/8),T;if(S===2){let R=w(x),C=E(x)-R;T=i(R,C,!0,o+1,r+x/8,M)}else T=S&&_p(x,e,t,i,s,r,o+1);return!!T}}var al=new je.constructor,uh=new je.constructor,Ws=new Vs(()=>new dt),Bo=new dt,ko=new dt,yp=new dt,vp=new dt,Sp=!1;function v_(n,e,t,i){if(Sp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Sp=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new Le().copy(t).invert();for(let u=0,f=s.length;u<f;u++){al.setBuffer(s[u]),l=0;let h=Ws.getPrimitive();It(0,al.float32Array,h),h.applyMatrix4(c);for(let d=0,m=r.length;d<m&&(uh.setBuffer(r[d]),o=Ti(0,0,t,c,i,a,l,0,0,h),uh.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Ws.releasePrimitive(h),al.clearBuffer(),a+=s[u].byteLength/32,o)break}return Sp=!1,o}function Ti(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=uh,h=al):(f=al,h=uh);let d=f.float32Array,m=f.uint32Array,x=f.uint16Array,g=h.float32Array,p=h.uint32Array,_=h.uint16Array,M=n*2,y=e*2,b=lt(M,x),A=lt(y,_),v=!1;if(A&&b)u?v=s(yt(e,p),Tt(e*2,_),yt(n,m),Tt(n*2,x),l,o+e/8,a,r+n/8):v=s(yt(n,m),Tt(n*2,x),yt(e,p),Tt(e*2,_),a,r+n/8,l,o+e/8);else if(A){let S=Ws.getPrimitive();It(e,g,S),S.applyMatrix4(t);let T=gt(n),w=_t(n,m);It(T,d,Bo),It(w,d,ko);let E=S.intersectsBox(Bo),R=S.intersectsBox(ko);v=E&&Ti(e,T,i,t,s,o,r,l,a+1,S,!u)||R&&Ti(e,w,i,t,s,o,r,l,a+1,S,!u),Ws.releasePrimitive(S)}else{let S=gt(e),T=_t(e,p);It(S,g,yp),It(T,g,vp);let w=c.intersectsBox(yp),E=c.intersectsBox(vp);if(w&&E)v=Ti(n,S,t,i,s,r,o,a,l+1,c,u)||Ti(n,T,t,i,s,r,o,a,l+1,c,u);else if(w)if(b)v=Ti(n,S,t,i,s,r,o,a,l+1,c,u);else{let R=Ws.getPrimitive();R.copy(yp).applyMatrix4(t);let L=gt(n),C=_t(n,m);It(L,d,Bo),It(C,d,ko);let U=R.intersectsBox(Bo),O=R.intersectsBox(ko);v=U&&Ti(S,L,i,t,s,o,r,l,a+1,R,!u)||O&&Ti(S,C,i,t,s,o,r,l,a+1,R,!u),Ws.releasePrimitive(R)}else if(E)if(b)v=Ti(n,T,t,i,s,r,o,a,l+1,c,u);else{let R=Ws.getPrimitive();R.copy(vp).applyMatrix4(t);let L=gt(n),C=_t(n,m);It(L,d,Bo),It(C,d,ko);let U=R.intersectsBox(Bo),O=R.intersectsBox(ko);v=U&&Ti(T,L,i,t,s,o,r,l,a+1,R,!u)||O&&Ti(T,C,i,t,s,o,r,l,a+1,R,!u),Ws.releasePrimitive(R)}}return v}var hh=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!lt(o,t);)r=gt(r),o=r*2;return yt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!lt(o,t);)r=_t(r,e),o=r*2;return yt(r,e)+Tt(o,t)};let s=(r,o,a)=>{let l=o*2,c=lt(l,t);if(!r(a,c,o)&&!c){let f=gt(o),h=_t(o,e);s(r,f,a+1),s(r,h,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=e[l+6],f=t[c+14];return r(o,a,new Float32Array(n,l*4,6),u,f)}else{let c=Do(l,e);return r(o,a,new Float32Array(n,l*4,6),c)}})}}};var S_="0.10.1";var M_=new dt,zo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=S_);var fh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...sh,...e},x_(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let f=e,h=e+t;f<h;f++){this.writePrimitiveBounds(f,zo,0);let[d,m,x,g,p,_]=zo;d<r&&(r=d),g>l&&(l=g),m<o&&(o=m),p>c&&(c=p),x<a&&(a=x),_>u&&(u=_)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=l,i[s+4]=c,i[s+5]=u,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,zo,0);let[a,l,c,u,f,h]=zo,d=(a+u)/2,m=(l+f)/2,x=(c+h)/2,g=(u-a)/2,p=(f-l)/2,_=(h-c)/2,M=(r-s)*6;i[M+0]=d,i[M+1]=g+(Math.abs(d)+g)*Lo,i[M+2]=m,i[M+3]=p+(Math.abs(m)+p)*Lo,i[M+4]=x,i[M+5]=_+(Math.abs(x)+_)*Lo}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(i=>i+e>=2**16)){let i=t.buffer.constructor;t=new Uint32Array(new i(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let i=0,s=t.length;i<s;i++)t[i]+=e}else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,f=2*u;lt(f,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){hh.setBVH(this,t),hh.traverse(e),hh.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,f=u*2;if(lt(f,o)){let d=yt(u,r),m=Tt(f,o);this.writePrimitiveRangeBounds(d,m,zo,0),a.set(zo,u)}else{let d=gt(u),m=_t(u,r);for(let x=0;x<3;x++){let g=a[d+x],p=a[d+x+3],_=a[m+x],M=a[m+x+3];a[u+x]=g<_?g:_,a[u+x+3]=p>M?p:M}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{It(0,new Float32Array(i),M_),e.union(M_)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let f=s;s=(h,d,m,x,g)=>f(h,d,m,x,g)?!0:a(h,d,this,r,m,x,o)}else s||(r?s=(f,h,d,m)=>a(f,h,this,r,d,m,o):s=(f,h,d)=>d);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(l=y_(this,f,i,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,i){let{intersectsRanges:s}=i;return v_(this,e,t,s)}};function b_(){return typeof SharedArrayBuffer<"u"}function Mp(n){return n.index?n.index.count:n.attributes.position.count}function $s(n){return Mp(n)/3}function z1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function w_(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=z1(t,i);n.setIndex(new ot(s,1));for(let r=0;r<t;r++)s[r]=r}}function H1(n,e,t){let i=Mp(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function V1(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function bp(n,e,t){let i=H1(n,e,t),s=V1(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,l=Mp(n)/t,c=[];for(let h of s){let{offset:d,count:m}=h,x=d,g=isFinite(m)?m:l-d,p=d+g;x<a&&p>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((h,d)=>h.pos!==d.pos?h.pos-d.pos:h.type==="end"?-1:1);let u=0,f=null;for(let h of c){let d=h.pos;u!==0&&d!==f&&r.push({offset:f,count:d-f}),u+=h.isStart?1:-1,f=d}return r}function G1(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((c,u)=>c+u.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<n.length;c++){let{offset:u,count:f}=n[c];for(let h=0;h<f;h++)a[l+h]=u+h;l+=f}return a}var dh=class extends fh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!b_())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...sh,...t},t[rl]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=bp(t,e.range,i),r=G1(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else w_(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new dt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:bp(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var ti=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};ti.prototype.setFromBox=(function(){let n=new D;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*u+r.z*(1-u);let f=t.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var W1=(function(){let n=new D,e=new D,t=new D;return function(s,r,o){let a=s.start,l=n,c=r.start,u=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let f=t.dot(u),h=u.dot(l),d=u.dot(u),m=t.dot(l),g=l.dot(l)*d-h*h,p,_;g!==0?p=(f*h-m*d)/g:p=0,_=(f+p*h)/d,o.x=p,o.y=_}})(),ll=(function(){let n=new Re,e=new D,t=new D;return function(s,r,o,a){W1(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let f;c<0?f=r.start:f=r.end;let h=e,d=t;if(s.closestPointToPoint(f,!0,e),r.closestPointToPoint(u,!0,t),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),E_=(function(){let n=new D,e=new D,t=new en,i=new xn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:f}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let p=x.projectPoint(l,e);if(o.containsPoint(p))return!0}return!1}})();var $1=["x","y","z"],ms=1e-15,T_=ms*ms;function ui(n){return Math.abs(n)<ms}var Sn=class extends _n{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new ti),this.points=[this.a,this.b,this.c],this.plane=new en,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new xn,this.needsUpdate=!0}intersectsSphere(e){return E_(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,s);let f=r[2],h=o[2];f.subVectors(t,i),h.setFromPoints(f,s);let d=r[3],m=o[3];d.subVectors(i,e),m.setFromPoints(d,s);let x=c.length(),g=f.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ms?g<ms||p<ms?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):g<ms?p<ms?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<ms&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};Sn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new xn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,u,f=1/0,h=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(h*d<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),o&&o.copy(n),0;for(let m=0;m<3;m++){let x=(m+1)%3;t.start.copy(c[m]),t.end.copy(c[x]),ll(t,s,n,e),u=n.distanceToSquared(e),u<f&&(f=u,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<f&&(f=u,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(f)}})();Sn.prototype.intersectsTriangle=(function(){let n=new Sn,e=new ti,t=new ti,i=new D,s=new D,r=new D,o=new D,a=new xn,l=new xn,c=new D,u=new Re,f=new Re;function h(M,y,b,A){let v=i;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?v.copy(M.plane.normal):v.copy(y.plane.normal);let S=M.satBounds,T=M.satAxes;for(let R=1;R<4;R++){let L=S[R],C=T[R];if(e.setFromPoints(C,y.points),L.isSeparated(e)||(o.copy(v).cross(C),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let w=y.satBounds,E=y.satAxes;for(let R=1;R<4;R++){let L=w[R],C=E[R];if(e.setFromPoints(C,M.points),L.isSeparated(e)||(o.crossVectors(v,C),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return b&&(A||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(M,y,b,A,v,S,T,w,E,R,L){let C=T/(T-w);R.x=A+(v-A)*C,L.start.subVectors(y,M).multiplyScalar(C).add(M),C=T/(T-E),R.y=A+(S-A)*C,L.end.subVectors(b,M).multiplyScalar(C).add(M)}function m(M,y,b,A,v,S,T,w,E,R,L){if(v>0)d(M.c,M.a,M.b,A,y,b,E,T,w,R,L);else if(S>0)d(M.b,M.a,M.c,b,y,A,w,T,E,R,L);else if(w*E>0||T!=0)d(M.a,M.b,M.c,y,b,A,T,w,E,R,L);else if(w!=0)d(M.b,M.a,M.c,b,y,A,w,T,E,R,L);else if(E!=0)d(M.c,M.a,M.b,A,y,b,E,T,w,R,L);else return!0;return!1}function x(M,y,b,A){let v=y.degenerateSegment,S=M.plane.distanceToPoint(v.start),T=M.plane.distanceToPoint(v.end);return ui(S)?ui(T)?h(M,y,b,A):(b&&(b.start.copy(v.start),b.end.copy(v.start)),M.containsPoint(v.start)):ui(T)?(b&&(b.start.copy(v.end),b.end.copy(v.end)),M.containsPoint(v.end)):M.plane.intersectLine(v,i)!=null?(b&&(b.start.copy(i),b.end.copy(i)),M.containsPoint(i)):!1}function g(M,y,b){let A=y.a;return ui(M.plane.distanceToPoint(A))&&M.containsPoint(A)?(b&&(b.start.copy(A),b.end.copy(A)),!0):!1}function p(M,y,b){let A=M.degenerateSegment,v=y.a;return A.closestPointToPoint(v,!0,i),v.distanceToSquared(i)<T_?(b&&(b.start.copy(v),b.end.copy(v)),!0):!1}function _(M,y,b,A){if(M.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let v=M.degenerateSegment,S=y.degenerateSegment,T=s,w=r;v.delta(T),S.delta(w);let E=i.subVectors(S.start,v.start),R=T.x*w.y-T.y*w.x;if(ui(R))return!1;let L=(E.x*w.y-E.y*w.x)/R,C=-(T.x*E.y-T.y*E.x)/R;if(L<0||L>1||C<0||C>1)return!1;let U=v.start.z+T.z*L,O=S.start.z+w.z*C;return ui(U-O)?(b&&(b.start.copy(v.start).addScaledVector(T,L),b.end.copy(v.start).addScaledVector(T,L)),!0):!1}else return y.isDegenerateIntoPoint?p(M,y,b):x(y,M,b,A);else{if(M.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(M.a)<T_?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:y.isDegenerateIntoSegment?p(y,M,b):g(y,M,b);if(y.isDegenerateIntoPoint)return g(M,y,b);if(y.isDegenerateIntoSegment)return x(M,y,b,A)}}return function(y,b=null,A=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);let v=_(this,y,b,A);if(v!==void 0)return v;let S=this.plane,T=y.plane,w=T.distanceToPoint(this.a),E=T.distanceToPoint(this.b),R=T.distanceToPoint(this.c);ui(w)&&(w=0),ui(E)&&(E=0),ui(R)&&(R=0);let L=w*E,C=w*R;if(L>0&&C>0)return!1;let U=S.distanceToPoint(y.a),O=S.distanceToPoint(y.b),k=S.distanceToPoint(y.c);ui(U)&&(U=0),ui(O)&&(O=0),ui(k)&&(k=0);let K=U*O,V=U*k;if(K>0&&V>0)return!1;s.copy(S.normal),r.copy(T.normal);let Y=s.cross(r),ie=0,pe=Math.abs(Y.x),Me=Math.abs(Y.y);Me>pe&&(pe=Me,ie=1),Math.abs(Y.z)>pe&&(ie=2);let Q=$1[ie],oe=this.a[Q],we=this.b[Q],ce=this.c[Q],Fe=y.a[Q],Mt=y.b[Q],Pe=y.c[Q];if(m(this,oe,we,ce,L,C,w,E,R,u,a))return h(this,y,b,A);if(m(y,Fe,Mt,Pe,K,V,U,O,k,f,l))return h(this,y,b,A);if(u.y<u.x){let $e=u.y;u.y=u.x,u.x=$e,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let $e=f.y;f.y=f.x,f.x=$e,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(b&&(f.x>u.x?b.start.copy(l.start):b.start.copy(a.start),f.y<u.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();Sn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Sn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new xn,s=new xn;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=t[f],m=o[d];this.closestPointToPoint(m,n),h=m.distanceToSquared(n),h<u&&(u=h,a&&a.copy(n),l&&l.copy(m));let x=this[d];o.closestPointToPoint(x,n),h=x.distanceToSquared(n),h<u&&(u=h,a&&a.copy(x),l&&l.copy(n))}for(let f=0;f<3;f++){let h=t[f],d=t[(f+1)%3];i.set(this[h],this[d]);for(let m=0;m<3;m++){let x=t[m],g=t[(m+1)%3];s.set(o[x],o[g]),ll(i,s,n,e);let p=n.distanceToSquared(e);p<u&&(u=p,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var Xt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Le,this.invMatrix=new Le,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new ti),this.alignedSatBounds=new Array(3).fill().map(()=>new ti),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Xt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,d=s[h];d.x=c?i.x:t.x,d.y=u?i.y:t.y,d.z=f?i.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],f=r[c],h=1<<c,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Xt.prototype.intersectsBox=(function(){let n=new ti;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();Xt.prototype.intersectsTriangle=(function(){let n=new Sn,e=new Array(3),t=new ti,i=new ti,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let d=a[h],m=l[h];if(t.setFromPoints(m,e),d.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=c[h],m=u[h];if(t.setFromPoints(m,f),d.isSeparated(t))return!1}for(let h=0;h<3;h++){let d=l[h];for(let m=0;m<4;m++){let x=u[m];if(s.crossVectors(d,x),t.setFromPoints(s,e),i.setFromPoints(s,f),t.isSeparated(i))return!1}}return!0}})();Xt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Xt.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Xt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new xn),t=new Array(12).fill().map(()=>new xn),i=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.clampPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let u=a*a,f=o.min,h=o.max,d=this.points,m=1/0;for(let g=0;g<8;g++){let p=d[g];s.copy(p).clamp(f,h);let _=p.distanceToSquared(s);if(_<m&&(m=_,l&&l.copy(p),c&&c.copy(s),_<u))return Math.sqrt(_)}let x=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){let M=(g+1)%3,y=(g+2)%3,b=p<<M|_<<y,A=1<<g|p<<M|_<<y,v=d[b],S=d[A];e[x].set(v,S);let w=n[g],E=n[M],R=n[y],L=t[x],C=L.start,U=L.end;C[w]=f[w],C[E]=p?f[E]:h[E],C[R]=_?f[R]:h[R],U[w]=h[w],U[E]=p?f[E]:h[E],U[R]=_?f[R]:h[R],x++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){s.x=g?h.x:f.x,s.y=p?h.y:f.y,s.z=_?h.z:f.z,this.closestPointToPoint(s,i);let M=s.distanceToSquared(i);if(M<m&&(m=M,l&&l.copy(i),c&&c.copy(s),M<u))return Math.sqrt(M)}for(let g=0;g<12;g++){let p=e[g];for(let _=0;_<12;_++){let M=t[_];ll(p,M,i,s);let y=i.distanceToSquared(s);if(y<m&&(m=y,l&&l.copy(i),c&&c.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(m)}})();var wp=class extends Vs{constructor(){super(()=>new Sn)}},kn=new wp;var cl=new D,Ep=new D;function A_(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(cl.copy(e).clamp(u.min,u.max),cl.distanceToSquared(e)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,cl);let h=e.distanceToSquared(cl);return h<a&&(Ep.copy(cl),a=h,l=f),h<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(Ep):t.point=Ep.clone(),t.distance=c,t.faceIndex=l,t}var ph=parseInt("187")>=169,X1=parseInt("187")<=161,Er=new D,Tr=new D,Ar=new D,mh=new Re,gh=new Re,_h=new Re,R_=new D,C_=new D,I_=new D,ul=new D;function q1(n,e,t,i,s,r,o,a){let l;if(r===yn?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==fn,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function P_(n,e,t,i,s,r,o,a,l,c,u){Er.fromBufferAttribute(e,r),Tr.fromBufferAttribute(e,o),Ar.fromBufferAttribute(e,a);let f=q1(n,Er,Tr,Ar,ul,l,c,u);if(f){if(i){mh.fromBufferAttribute(i,r),gh.fromBufferAttribute(i,o),_h.fromBufferAttribute(i,a),f.uv=new Re;let d=_n.getInterpolation(ul,Er,Tr,Ar,mh,gh,_h,f.uv);ph||(f.uv=d)}if(s){mh.fromBufferAttribute(s,r),gh.fromBufferAttribute(s,o),_h.fromBufferAttribute(s,a),f.uv1=new Re;let d=_n.getInterpolation(ul,Er,Tr,Ar,mh,gh,_h,f.uv1);ph||(f.uv1=d),X1&&(f.uv2=f.uv1)}if(t){R_.fromBufferAttribute(t,r),C_.fromBufferAttribute(t,o),I_.fromBufferAttribute(t,a),f.normal=new D;let d=_n.getInterpolation(ul,Er,Tr,Ar,R_,C_,I_,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),ph||(f.normal=d)}let h={a:r,b:o,c:a,normal:new D,materialIndex:0};if(_n.getNormal(Er,Tr,Ar,h.normal),f.face=h,f.faceIndex=r,ph){let d=new D;_n.getBarycoord(ul,Er,Tr,Ar,d),f.barycoord=d}}return f}function L_(n){return n&&n.isMaterial?n.side:n}function Ho(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,u=a+2,{index:f,groups:h}=n;n.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:d,normal:m,uv:x,uv1:g}=n.attributes;if(Array.isArray(e)){let p=i*3;for(let _=0,M=h.length;_<M;_++){let{start:y,count:b,materialIndex:A}=h[_];if(p>=y&&p<y+b){let v=L_(e[A]),S=P_(t,d,m,x,g,l,c,u,v,r,o);if(S)if(S.faceIndex=i,S.face.materialIndex=A,s)s.push(S);else return S}}}else{let p=L_(e),_=P_(t,d,m,x,g,l,c,u,p,r,o);if(_)if(_.faceIndex=i,_.face.materialIndex=0,s)s.push(_);else return _}return null}function Ft(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function D_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+s;u<f;u++)Ho(l,e,t,u,r,o,a)}function N_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+s;f<h;f++){let d;d=Ho(a,e,t,f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function U_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=u,Ft(o,h*3,l,c),o.needsUpdate=!0,i(o,h,s,r))return!0}return!1}function F_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,m=!1){let x=h*2;if(lt(x,a)){let g=yt(h,o),p=Tt(x,a),_=1/0,M=1/0,y=1/0,b=-1/0,A=-1/0,v=-1/0;for(let S=3*g,T=3*(g+p);S<T;S++){let w=i[S],E=s.getX(w),R=s.getY(w),L=s.getZ(w);E<_&&(_=E),E>b&&(b=E),R<M&&(M=R),R>A&&(A=R),L<y&&(y=L),L>v&&(v=L)}return l[h+0]!==_||l[h+1]!==M||l[h+2]!==y||l[h+3]!==b||l[h+4]!==A||l[h+5]!==v?(l[h+0]=_,l[h+1]=M,l[h+2]=y,l[h+3]=b,l[h+4]=A,l[h+5]=v,!0):!1}else{let g=gt(h),p=_t(h,o),_=m,M=!1,y=!1;if(e){if(!_){let w=g/8+d/32,E=p/8+d/32;M=e.has(w),y=e.has(E),_=!M&&!y}}else M=!0,y=!0;let b=_||M,A=_||y,v=!1;b&&(v=f(g,d,_));let S=!1;A&&(S=f(p,d,_));let T=v||S;if(T)for(let w=0;w<3;w++){let E=g+w,R=p+w,L=l[E],C=l[E+3],U=l[R],O=l[R+3];l[h+w]=L<U?L:U,l[h+w+3]=C>O?C:O}return T}}}function In(n,e,t,i,s){let r,o,a,l,c,u,f=1/t.direction.x,h=1/t.direction.y,d=1/t.direction.z,m=t.origin.x,x=t.origin.y,g=t.origin.z,p=e[n],_=e[n+3],M=e[n+1],y=e[n+3+1],b=e[n+2],A=e[n+3+2];return f>=0?(r=(p-m)*f,o=(_-m)*f):(r=(_-m)*f,o=(p-m)*f),h>=0?(a=(M-x)*h,l=(y-x)*h):(a=(y-x)*h,l=(M-x)*h),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(b-g)*d,u=(A-g)*d):(c=(A-g)*d,u=(b-g)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=i)}function O_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+s;u<f;u++){let h=c?c[u]:u;Ho(l,e,t,h,r,o,a)}}function B_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+s;f<h;f++){let d;d=Ho(a,e,t,l?l[f]:f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function k_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=t.resolveTriangleIndex(u),Ft(o,h*3,l,c),o.needsUpdate=!0,i(o,h,s,r))return!0}return!1}function z_(n,e,t,i,s,r,o){je.setBuffer(n._roots[e]),In(0,je.float32Array,i,r,o)&&Tp(0,n,t,i,s,r,o),je.clearBuffer()}function Tp(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=n*2;if(lt(u,l)){let h=yt(n,c),d=Tt(u,l);D_(e,t,i,h,d,s,r,o)}else{let h=gt(n);In(h,a,i,r,o)&&Tp(h,e,t,i,s,r,o);let d=_t(n,c);In(d,a,i,r,o)&&Tp(d,e,t,i,s,r,o)}}var Y1=["x","y","z"];function H_(n,e,t,i,s,r){je.setBuffer(n._roots[e]);let o=null;return In(0,je.float32Array,i,s,r)&&(o=Ap(0,n,t,i,s,r)),je.clearBuffer(),o}function Ap(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=n*2;if(lt(c,a)){let f=yt(n,l),h=Tt(c,a);return N_(e,t,i,f,h,s,r)}else{let f=Do(n,l),h=Y1[f],m=i.direction[h]>=0,x,g;m?(x=gt(n),g=_t(n,l)):(x=_t(n,l),g=gt(n));let _=In(x,o,i,s,r)?Ap(x,e,t,i,s,r):null;if(_){let b=_.point[h];if(m?b<=o[g+f]:b>=o[g+f+3])return _}let y=In(g,o,i,s,r)?Ap(g,e,t,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var xh=new dt,Vo=new Sn,Go=new Sn,hl=new Le,V_=new Xt,yh=new Xt;function G_(n,e,t,i){je.setBuffer(n._roots[e]);let s=Rp(0,n,t,i);return je.clearBuffer(),s}function Rp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),V_.set(t.boundingBox.min,t.boundingBox.max,i),s=V_),lt(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,m=t.attributes.position,x=yt(n,a),g=Tt(l,o);if(hl.copy(i).invert(),t.boundsTree)return It(n,r,yh),yh.matrix.copy(hl),yh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>yh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let M=x*3,y=(g+x)*3;M<y;M+=3)if(Ft(Go,M,f,h),Go.needsUpdate=!0,_.intersectsTriangle(Go))return!0;return!1}});{let p=$s(t);for(let _=x*3,M=(g+x)*3;_<M;_+=3){Ft(Vo,_,f,h),Vo.a.applyMatrix4(hl),Vo.b.applyMatrix4(hl),Vo.c.applyMatrix4(hl),Vo.needsUpdate=!0;for(let y=0,b=p*3;y<b;y+=3)if(Ft(Go,y,d,m),Go.needsUpdate=!0,Vo.intersectsTriangle(Go))return!0}}}else{let u=gt(n),f=_t(n,a);return It(u,r,xh),!!(s.intersectsBox(xh)&&Rp(u,e,t,i,s)||(It(f,r,xh),s.intersectsBox(xh)&&Rp(f,e,t,i,s)))}}var vh=new Le,Cp=new Xt,fl=new Xt,Z1=new D,K1=new D,J1=new D,j1=new D;function W_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Cp.set(e.boundingBox.min,e.boundingBox.max,t),Cp.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=kn.getPrimitive(),d=kn.getPrimitive(),m=Z1,x=K1,g=null,p=null;s&&(g=J1,p=j1);let _=1/0,M=null,y=null;return vh.copy(t).invert(),fl.matrix.copy(vh),n.shapecast({boundsTraverseOrder:b=>Cp.distanceToBox(b),intersectsBounds:(b,A,v)=>v<_&&v<o?(A&&(fl.min.copy(b.min),fl.max.copy(b.max),fl.needsUpdate=!0),!0):!1,intersectsRange:(b,A)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:S=>fl.distanceToBox(S),intersectsBounds:(S,T,w)=>w<_&&w<o,intersectsRange:(S,T)=>{for(let w=S,E=S+T;w<E;w++){Ft(d,3*w,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let R=b,L=b+A;R<L;R++){Ft(h,3*R,c,l),h.needsUpdate=!0;let C=h.distanceToTriangle(d,m,g);if(C<_&&(x.copy(m),p&&p.copy(g),_=C,M=R,y=w),C<r)return!0}}}});{let v=$s(e);for(let S=0,T=v;S<T;S++){Ft(d,3*S,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=b,E=b+A;w<E;w++){Ft(h,3*w,c,l),h.needsUpdate=!0;let R=h.distanceToTriangle(d,m,g);if(R<_&&(x.copy(m),p&&p.copy(g),_=R,M=w,y=S),R<r)return!0}}}}}),kn.releasePrimitive(h),kn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=M,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(vh),x.applyMatrix4(vh),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function $_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,m=!1){let x=h*2;if(lt(x,a)){let g=yt(h,o),p=Tt(x,a),_=1/0,M=1/0,y=1/0,b=-1/0,A=-1/0,v=-1/0;for(let S=g,T=g+p;S<T;S++){let w=3*n.resolveTriangleIndex(S);for(let E=0;E<3;E++){let R=w+E;R=i?i[R]:R;let L=s.getX(R),C=s.getY(R),U=s.getZ(R);L<_&&(_=L),L>b&&(b=L),C<M&&(M=C),C>A&&(A=C),U<y&&(y=U),U>v&&(v=U)}}return l[h+0]!==_||l[h+1]!==M||l[h+2]!==y||l[h+3]!==b||l[h+4]!==A||l[h+5]!==v?(l[h+0]=_,l[h+1]=M,l[h+2]=y,l[h+3]=b,l[h+4]=A,l[h+5]=v,!0):!1}else{let g=gt(h),p=_t(h,o),_=m,M=!1,y=!1;if(e){if(!_){let w=g/8+d/32,E=p/8+d/32;M=e.has(w),y=e.has(E),_=!M&&!y}}else M=!0,y=!0;let b=_||M,A=_||y,v=!1;b&&(v=f(g,d,_));let S=!1;A&&(S=f(p,d,_));let T=v||S;if(T)for(let w=0;w<3;w++){let E=g+w,R=p+w,L=l[E],C=l[E+3],U=l[R],O=l[R+3];l[h+w]=L<U?L:U,l[h+w+3]=C>O?C:O}return T}}}function X_(n,e,t,i,s,r,o){je.setBuffer(n._roots[e]),In(0,je.float32Array,i,r,o)&&Ip(0,n,t,i,s,r,o),je.clearBuffer()}function Ip(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=n*2;if(lt(u,l)){let h=yt(n,c),d=Tt(u,l);O_(e,t,i,h,d,s,r,o)}else{let h=gt(n);In(h,a,i,r,o)&&Ip(h,e,t,i,s,r,o);let d=_t(n,c);In(d,a,i,r,o)&&Ip(d,e,t,i,s,r,o)}}var Q1=["x","y","z"];function q_(n,e,t,i,s,r){je.setBuffer(n._roots[e]);let o=null;return In(0,je.float32Array,i,s,r)&&(o=Pp(0,n,t,i,s,r)),je.clearBuffer(),o}function Pp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=n*2;if(lt(c,a)){let f=yt(n,l),h=Tt(c,a);return B_(e,t,i,f,h,s,r)}else{let f=Do(n,l),h=Q1[f],m=i.direction[h]>=0,x,g;m?(x=gt(n),g=_t(n,l)):(x=_t(n,l),g=gt(n));let _=In(x,o,i,s,r)?Pp(x,e,t,i,s,r):null;if(_){let b=_.point[h];if(m?b<=o[g+f]:b>=o[g+f+3])return _}let y=In(g,o,i,s,r)?Pp(g,e,t,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var Sh=new dt,Wo=new Sn,$o=new Sn,dl=new Le,Y_=new Xt,Mh=new Xt;function Z_(n,e,t,i){je.setBuffer(n._roots[e]);let s=Lp(0,n,t,i);return je.clearBuffer(),s}function Lp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Y_.set(t.boundingBox.min,t.boundingBox.max,i),s=Y_),lt(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,m=t.attributes.position,x=yt(n,a),g=Tt(l,o);if(dl.copy(i).invert(),t.boundsTree)return It(n,r,Mh),Mh.matrix.copy(dl),Mh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Mh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let M=x,y=g+x;M<y;M++)if(Ft($o,3*e.resolveTriangleIndex(M),f,h),$o.needsUpdate=!0,_.intersectsTriangle($o))return!0;return!1}});{let p=$s(t);for(let _=x,M=g+x;_<M;_++){let y=e.resolveTriangleIndex(_);Ft(Wo,3*y,f,h),Wo.a.applyMatrix4(dl),Wo.b.applyMatrix4(dl),Wo.c.applyMatrix4(dl),Wo.needsUpdate=!0;for(let b=0,A=p*3;b<A;b+=3)if(Ft($o,b,d,m),$o.needsUpdate=!0,Wo.intersectsTriangle($o))return!0}}}else{let u=gt(n),f=_t(n,a);return It(u,r,Sh),!!(s.intersectsBox(Sh)&&Lp(u,e,t,i,s)||(It(f,r,Sh),s.intersectsBox(Sh)&&Lp(f,e,t,i,s)))}}var bh=new Le,Dp=new Xt,pl=new Xt,eA=new D,tA=new D,nA=new D,iA=new D;function K_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Dp.set(e.boundingBox.min,e.boundingBox.max,t),Dp.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=kn.getPrimitive(),d=kn.getPrimitive(),m=eA,x=tA,g=null,p=null;s&&(g=nA,p=iA);let _=1/0,M=null,y=null;return bh.copy(t).invert(),pl.matrix.copy(bh),n.shapecast({boundsTraverseOrder:b=>Dp.distanceToBox(b),intersectsBounds:(b,A,v)=>v<_&&v<o?(A&&(pl.min.copy(b.min),pl.max.copy(b.max),pl.needsUpdate=!0),!0):!1,intersectsRange:(b,A)=>{if(e.boundsTree){let v=e.boundsTree;return v.shapecast({boundsTraverseOrder:S=>pl.distanceToBox(S),intersectsBounds:(S,T,w)=>w<_&&w<o,intersectsRange:(S,T)=>{for(let w=S,E=S+T;w<E;w++){let R=v.resolveTriangleIndex(w);Ft(d,3*R,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=b,C=b+A;L<C;L++){let U=n.resolveTriangleIndex(L);Ft(h,3*U,c,l),h.needsUpdate=!0;let O=h.distanceToTriangle(d,m,g);if(O<_&&(x.copy(m),p&&p.copy(g),_=O,M=L,y=w),O<r)return!0}}}})}else{let v=$s(e);for(let S=0,T=v;S<T;S++){Ft(d,3*S,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=b,E=b+A;w<E;w++){let R=n.resolveTriangleIndex(w);Ft(h,3*R,c,l),h.needsUpdate=!0;let L=h.distanceToTriangle(d,m,g);if(L<_&&(x.copy(m),p&&p.copy(g),_=L,M=w,y=S),L<r)return!0}}}}}),kn.releasePrimitive(h),kn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=M,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(bh),x.applyMatrix4(bh),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function Np(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var wh=new Xt,Eh=new Kn,J_=new D,j_=new Le,Q_=new D,Up=["getX","getY","getZ"],gs=class n extends dh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new n(t,{...i,[rl]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let u=new ot(e.index,1,!1);t.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let f=c[u],h=new Uint32Array(f),d=new Uint16Array(f);for(let m=0,x=f.byteLength/32;m<x;m++){let g=8*m,p=2*g;lt(p,d)||(h[g+6]=h[g+6]/8-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,u=c+0,f=c+1,h=c+2;a&&(u=a[u],f=a[f],h=a[h]);for(let d=0;d<3;d++){let m=o[Up[d]](u),x=o[Up[d]](f),g=o[Up[d]](h),p=m;x<p&&(p=x),g<p&&(p=g);let _=m;x>_&&(_=x),g>_&&(_=g),t[i+d]=p,t[i+d+3]=_}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let h=["getX","getY","getZ"],d=i.offset;for(let m=e,x=e+t;m<x;m++){let p=(r?r[m]:m)*3,_=(m-d)*6,M=p+0,y=p+1,b=p+2;a&&(M=a[M],y=a[y],b=a[b]),l||(M=M*f+u,y=y*f+u,b=b*f+u);for(let A=0;A<3;A++){let v,S,T;l?(v=o[h[A]](M),S=o[h[A]](y),T=o[h[A]](b)):(v=c[M+A],S=c[y+A],T=c[b+A]);let w=v;S<w&&(w=S),T<w&&(w=T);let E=v;S>E&&(E=S),T>E&&(E=T);let R=(E-w)/2,L=A*2;i[_+L+0]=w+R,i[_+L+1]=R+(Math.abs(w)+R)*Lo}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;j_.copy(e.matrixWorld).invert(),Eh.copy(t.ray).applyMatrix4(j_),Q_.setFromMatrixScale(e.matrixWorld),J_.copy(Eh.direction).multiply(Q_);let r=J_.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Eh,s,o,a);l=Np(l,e,t),l&&i.push(l)}else{let l=this.raycast(Eh,s,o,a);for(let c=0,u=l.length;c<u;c++){let f=Np(l[c],e,t);f&&i.push(f)}}return i}refit(e=null){return(this.indirect?$_:F_)(this,e)}raycast(e,t=vi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?X_:z_;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,i,s);return o}raycastFirst(e,t=vi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?q_:H_;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,t,e,i,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?Z_:G_;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=kn.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?k_:U_});return kn.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=kn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=kn.getPrimitive(),u=e.geometry.index,f=e.geometry.attributes.position;if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let h=(d,m,x,g,p,_,M,y)=>{for(let b=x,A=x+g;b<A;b++){let v=e.resolveTriangleIndex(b);Ft(c,v*3,u,f),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let S=d,T=d+m;S<T;S++){let w=this.resolveTriangleIndex(S);if(Ft(o,w*3,a,l),o.needsUpdate=!0,r(o,c,w,v,p,_,M,y))return!0}}return!1};if(s){let d=s;s=function(m,x,g,p,_,M,y,b){return d(m,x,g,p,_,M,y,b)?!0:h(m,x,g,p,_,M,y,b)}}else s=h}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return wh.set(e.min,e.max,t),wh.needsUpdate=!0,this.shapecast({intersectsBounds:i=>wh.intersectsBox(i),intersectsTriangle:i=>wh.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?K_:W_)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return A_(this,e,t,i,s)}};var ml=[{id:"pla",name:"PLA",density:1.24,tech:"fdm",minWall:.8,maxOverhang:45,note:"Einfach zu drucken, wird ab ca. 55 \xB0C weich (Auto/Sonne)."},{id:"petg",name:"PETG",density:1.27,tech:"fdm",minWall:.8,maxOverhang:40,note:"Z\xE4her und hitzefester als PLA, neigt zu F\xE4den."},{id:"abs",name:"ABS",density:1.04,tech:"fdm",minWall:.8,maxOverhang:45,note:"Hitzefest, braucht geschlossenen Drucker (Verzug)."},{id:"asa",name:"ASA",density:1.07,tech:"fdm",minWall:.8,maxOverhang:45,note:"Wie ABS, UV-best\xE4ndig \u2013 gut f\xFCr drau\xDFen."},{id:"tpu",name:"TPU 95A",density:1.21,tech:"fdm",minWall:1.2,maxOverhang:35,note:"Flexibel. Langsam drucken, \xDCberh\xE4nge schwierig."},{id:"pa",name:"Nylon (PA)",density:1.14,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr z\xE4h, muss trocken gelagert werden."},{id:"pc",name:"PC",density:1.2,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr hitzefest, braucht hohe Temperaturen und Geh\xE4use."},{id:"resin",name:"Resin (Standard)",density:1.12,tech:"sla",minWall:.5,maxOverhang:30,note:"Sehr fein, aber spr\xF6de. Hohle Teile brauchen Ablaufl\xF6cher."}],gl=[{id:"a1mini",name:"Bambu Lab A1 mini",vol:[180,180,180],tech:"fdm"},{id:"a1",name:"Bambu Lab A1",vol:[256,256,256],tech:"fdm"},{id:"p1s",name:"Bambu Lab P1S / X1C",vol:[256,256,256],tech:"fdm"},{id:"mk4",name:"Prusa MK4S",vol:[250,210,220],tech:"fdm"},{id:"prusaxl",name:"Prusa XL",vol:[360,360,360],tech:"fdm"},{id:"mini",name:"Prusa MINI+",vol:[180,180,180],tech:"fdm"},{id:"ender3v3",name:"Creality Ender-3 V3 SE",vol:[220,220,250],tech:"fdm"},{id:"k1",name:"Creality K1 / K1C",vol:[220,220,250],tech:"fdm"},{id:"neptune4",name:"Elegoo Neptune 4 Pro",vol:[225,225,265],tech:"fdm"},{id:"mars",name:"Elegoo Mars 5 (Resin)",vol:[153,77,165],tech:"sla"},{id:"saturn",name:"Elegoo Saturn 4 (Resin)",vol:[218,123,220],tech:"sla"},{id:"photon",name:"Anycubic Photon Mono M5s (Resin)",vol:[218,123,200],tech:"sla"}],sx=[10,15,20,40,100],Rr=new D,Xo=new D,qo=new D,ex=new D,tx=new D,Cr=new D;function sA(n){if(n.userData.printFacts)return n.userData.printFacts;let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length/3:e.count/3,s=(T,w)=>t?t[T*3+w]:T*3+w,r=0,o=0,a=new Float32Array(i),l=new Float32Array(i*3),c=new Float32Array(i*3);for(let T=0;T<i;T++){Rr.fromBufferAttribute(e,s(T,0)),Xo.fromBufferAttribute(e,s(T,1)),qo.fromBufferAttribute(e,s(T,2)),r+=Rr.dot(Cr.crossVectors(Xo,qo)),ex.subVectors(Xo,Rr),tx.subVectors(qo,Rr),Cr.crossVectors(ex,tx);let w=Cr.length(),E=w/2;a[T]=E,o+=E,w>0&&Cr.divideScalar(w),l.set([Cr.x,Cr.y,Cr.z],T*3),c.set([(Rr.x+Xo.x+qo.x)/3,(Rr.y+Xo.y+qo.y)/3,(Rr.z+Xo.z+qo.z)/3],T*3)}if((r<0?-1:1)<0)for(let T=0;T<l.length;T++)l[T]=-l[T];let f=Math.abs(r)/6,h=1e3,d=new Map,m=new Int32Array(e.count);for(let T=0;T<e.count;T++){let w=Math.round(e.getX(T)*h)+","+Math.round(e.getY(T)*h)+","+Math.round(e.getZ(T)*h),E=d.get(w);E===void 0&&(E=d.size,d.set(w,E)),m[T]=E}let x=new Map;for(let T=0;T<i;T++)for(let w=0;w<3;w++){let E=m[s(T,w)],R=m[s(T,(w+1)%3)];if(E===R)continue;if(E>R){let C=E;E=R,R=C}let L=E*4194304+R;x.set(L,(x.get(L)||0)+1)}let g=0,p=0;for(let T of x.values())T===1?g++:T>2&&p++;let _=0;for(let T=0;T<i;T++)a[T]<1e-8&&_++;let M=new Int32Array(d.size);for(let T=0;T<M.length;T++)M[T]=T;let y=T=>{for(;M[T]!==T;)M[T]=M[M[T]],T=M[T];return T};for(let T=0;T<i;T++){let w=y(m[s(T,0)]),E=y(m[s(T,1)]),R=y(m[s(T,2)]);M[E]=w,M[y(R)]=y(w)}let b=new Set;for(let T=0;T<i;T++)b.add(y(m[s(T,0)]));let A=b.size,v=r<0;n.computeBoundingBox();let S={volume:f,area:o,triCount:i,triArea:a,triNormal:l,triCenter:c,openEdges:g,nonManifold:p,degenerate:_,shells:A,invertedNormals:v,box:n.boundingBox.clone(),thickness:null};return n.userData.printFacts=S,S}function rA(n,e,t=1500){if(e.thickness)return e.thickness;n.boundsTree||(n.boundsTree=new gs(n,{indirect:!0}));let i=n.boundsTree,s=e.triArea.length,r=new Float64Array(s),o=0;for(let x=0;x<s;x++)o+=e.triArea[x],r[x]=o;let a=new Kn,l=[],c=[],u=e.invertedNormals?-1:1,f=12345,h=()=>(f=f*1103515245+12345&2147483647)/2147483647,d=Math.min(t,s*4);for(let x=0;x<d;x++){let g=h()*o,p=0,_=s-1;for(;p<_;){let S=p+_>>1;r[S]<g?p=S+1:_=S}let M=p,y=e.triNormal[M*3],b=e.triNormal[M*3+1],A=e.triNormal[M*3+2];if(y===0&&b===0&&A===0)continue;a.direction.set(-y,-b,-A),a.origin.set(e.triCenter[M*3],e.triCenter[M*3+1],e.triCenter[M*3+2]).addScaledVector(a.direction,.001);let v=i.raycastFirst(a,fn);if(!(!v||v.distance<=.001)){if(v.face){let S=v.face.normal;if((S.x*y+S.y*b+S.z*A)*u>-.5)continue}l.push(v.distance),c.push({d:v.distance,t:M})}}l.sort((x,g)=>x-g);let m=x=>l.length?l[Math.min(l.length-1,Math.floor(l.length*x))]:null;return e.thickness={samples:l,points:c,p05:m(.05),p50:m(.5),min:l.length?l[0]:null},e.thickness}var oA=[{name:"wie im Modell (Z oben)",up:new D(0,0,1)},{name:"auf den Kopf gestellt",up:new D(0,0,-1)},{name:"auf die Vorderseite gelegt",up:new D(0,1,0)},{name:"auf die R\xFCckseite gelegt",up:new D(0,-1,0)},{name:"auf die linke Seite gelegt",up:new D(1,0,0)},{name:"auf die rechte Seite gelegt",up:new D(-1,0,0)}];function aA(n,e,t,i,s="fdm"){let r=Math.abs(e.x)>.5?"x":Math.abs(e.y)>.5?"y":"z",o=t[r],a=Math.min(...["x","y","z"].filter(u=>u!==r).map(u=>t[u]));n.height=o;let l=o/Math.max(a,1e-6),c=s==="fdm"?Math.max(0,l-3)*.02*i:0;return n.over-n.bed*.2+c}function nx(n,e,t){return e!==n&&e.score<n.score-.01*t}function lA(n,e,t){let i=-Math.sin(Wn.degToRad(90-t)),s=1/0,r=n.triArea.length;for(let u=0;u<r;u++){let f=n.triCenter[u*3]*e.x+n.triCenter[u*3+1]*e.y+n.triCenter[u*3+2]*e.z;f<s&&(s=f)}let o=0,a=0,l=.05,c=new Uint8Array(r);for(let u=0;u<r;u++){let f=n.triNormal[u*3]*e.x+n.triNormal[u*3+1]*e.y+n.triNormal[u*3+2]*e.z;if(f>=i)continue;if(n.triCenter[u*3]*e.x+n.triCenter[u*3+1]*e.y+n.triCenter[u*3+2]*e.z-s<l&&f<-.99){a+=n.triArea[u];continue}o+=n.triArea[u],c[u]=1}return{over:o,bed:a,mask:c}}function ix(n,e){let t=[n.x,n.y,n.z],i=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];for(let s of i)if(t[s[0]]<=e[0]&&t[s[1]]<=e[1]&&t[s[2]]<=e[2])return!0;return!1}function _l(n,e,t,i=1.2){let s=n.volume*e.density/1e3;if(e.tech==="sla"||t>=100)return{grams:s,solid:s};let r=Math.min(n.volume,n.area*i),o=Math.max(0,n.volume-r);return{grams:(r+o*t/100)*e.density/1e3,solid:s}}function rx(n,e,t){let i=sA(n),s=rA(n,i),r=i.box.getSize(new D),o=[];ix(r,t.vol)||o.push({code:"BUILD_VOLUME",level:"bad",text:`Passt nicht in den Bauraum (${t.vol.join(" \xD7 ")} mm). Teilen oder anderen Drucker w\xE4hlen.`});let a=cA(i);for(let x of a)o.push(x);if(s.p05!==null){let x=s.samples.filter(g=>g<e.minWall).length/s.samples.length;s.p05<e.minWall*.5&&x>.02?o.push({code:"WALL_TOO_THIN",level:"bad",text:`Sehr d\xFCnne W\xE4nde (ca. ${qe(s.p05,2)} mm). F\xFCr ${e.name} mindestens ${qe(e.minWall,1)} mm.`}):x>.05&&o.push({code:"THIN_WALLS",level:"warn",text:`${Math.round(x*100)} % der W\xE4nde d\xFCnner als ${qe(e.minWall,1)} mm (d\xFCnnste ca. ${qe(s.p05,2)} mm).`})}let l=oA.map(x=>{let g=lA(i,x.up,e.maxOverhang);return{...x,...g,score:aA(g,x.up,r,i.area,e.tech)}}),c=l[0],u=l.reduce((x,g)=>g.score<x.score?g:x),f=c.over/i.area;if(f>.08?o.push({code:"OVERHANG_SUPPORT",level:e.tech==="sla"?"ok":"warn",text:`${Math.round(f*100)} % der Fl\xE4che \xFCberh\xE4ngen mehr als ${e.maxOverhang}\xB0 \u2013 St\xFCtzen n\xF6tig.`}):f>.01&&o.push({code:"OVERHANG_MINOR",level:"ok",text:`Kleine \xDCberh\xE4nge (${Math.round(f*100)} % der Fl\xE4che), evtl. St\xFCtzen an wenigen Stellen.`}),nx(c,u,i.area)){let x=[];if(u.over<c.over*.9){let g=p=>p<.1?qe(p*100,1):String(Math.round(p*100));x.push(`weniger St\xFCtzen (${g(u.over/i.area)} % statt ${g(f)} %)`)}u.bed>c.bed*1.5+10&&x.push(`mehr Auflage (${qe(u.bed,0)} statt ${qe(c.bed,0)} mm\xB2)`),u.height<r.z*.8&&x.push(`niedriger (${qe(u.height,0)} statt ${qe(r.z,0)} mm)`),o.push({code:"ORIENTATION_TIP",level:"ok",text:`Tipp: ${u.name} \u2013 ${x.length?x.join(", "):"stabiler"}.`})}let h=c.bed/Math.max(r.x*r.y,1e-6);e.tech==="fdm"&&c.bed<20&&r.z>3*Math.sqrt(Math.max(c.bed,1))&&o.push({code:"SMALL_BED_CONTACT",level:"warn",text:`Wenig Auflagefl\xE4che auf dem Druckbett (${qe(c.bed,0)} mm\xB2) \u2013 Brim oder andere Ausrichtung verwenden.`});let d=Math.min(r.x,r.y);e.tech==="fdm"&&r.z>6*d&&r.z>40&&o.push({code:"TALL_THIN",level:"warn",text:"Hoch und schmal \u2013 kann beim Drucken wackeln. Liegend drucken oder Brim."});let m=o.some(x=>x.level==="bad")?"bad":o.some(x=>x.level==="warn")?"warn":"ok";return{dirs:l.map(x=>({name:x.name,up:[x.up.x,x.up.y,x.up.z],over:x.over,bed:x.bed,height:x.height,score:x.score})),facts:i,size:r,thickness:s,issues:o,level:m,overhangMask:c.mask,bedShare:h,geoOk:!a.some(x=>x.level!=="ok"),fits:ix(r,t.vol),overhangShare:f,bedContact:c.bed,bestOrientation:{name:u.name,up:[u.up.x,u.up.y,u.up.z],overhangShare:u.over/i.area,bedContact:u.bed,height:u.height,turn:nx(c,u,i.area)}}}function qe(n,e=1){return n==null||!isFinite(n)?"\u2013":n.toFixed(e).replace(".",",")}function cA(n){let e=[],t=Math.max(n.triCount*1.5,1),i=n.openEdges/t,s=n.nonManifold/t,r=n.openEdges+n.nonManifold;return i>.01?e.push({code:"NOT_CLOSED",level:"bad",geo:!0,text:`Nicht geschlossen: ${n.openEdges} offene Kanten. Kein g\xFCltiger Volumenk\xF6rper \u2013 vor dem Druck reparieren.`}):i>.002&&e.push({code:"SMALL_GAPS",level:"warn",geo:!0,text:`Kleine L\xFCcken in der Oberfl\xE4che (${n.openEdges} offene Kanten). Slicer repariert das meist.`}),s>.002&&e.push({code:"NON_MANIFOLD",level:"warn",geo:!0,text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante).`}),n.invertedNormals&&e.push({code:"INVERTED_NORMALS",level:"warn",geo:!0,text:"Fl\xE4chen zeigen nach innen (Normalen invertiert)."}),e.length||e.push({code:"GEOMETRY_OK",level:"ok",geo:!0,text:r?`Geometrie geschlossen (${r} winzige Netz-N\xE4hte durch die Triangulierung, unkritisch).`:"Geometrie geschlossen und sauber."}),n.shells>1&&e.push({code:"MULTIPLE_SHELLS",level:"ok",geo:!0,text:`Besteht aus ${n.shells} getrennten K\xF6rpern.`}),e}function uA(n,e){let t=new Kn(e.clone(),new D(.5773,.5774,.5775).normalize());return n.raycast(t,fn).length%2===1}function ox(n,e,t,i=400){t.boundsTree||(t.boundsTree=new gs(t,{indirect:!0}));let s=e.triArea.length,r=new Float64Array(s),o=0;for(let d=0;d<s;d++)o+=e.triArea[d],r[d]=o;let a=777,l=0,c=0,u=()=>(a=a*1103515245+12345&2147483647)/2147483647,f=t.boundingBox,h=new D;for(let d=0;d<i;d++){let m=u()*o,x=0,g=s-1;for(;x<g;){let p=x+g>>1;r[p]<m?x=p+1:g=p}h.set(e.triCenter[x*3],e.triCenter[x*3+1],e.triCenter[x*3+2]).addScaledVector(new D(e.triNormal[x*3],e.triNormal[x*3+1],e.triNormal[x*3+2]),-.05),f.containsPoint(h)&&(c++,uA(t.boundsTree,h)&&l++)}return{share:l/i,hits:l,tested:c}}function Th(n){if(n.userData.shapeMesh)return n.userData.shapeMesh;let e=n.attributes.position.array,t=n.index?n.index.array:null,i=t?t.length/3:e.length/9,s=(g,p)=>t?t[g*3+p]:g*3+p,r=new Map,o=e.length/3,a=new Int32Array(o),l=[];for(let g=0;g<o;g++){let p=Math.round(e[g*3]*1e3)+","+Math.round(e[g*3+1]*1e3)+","+Math.round(e[g*3+2]*1e3),_=r.get(p);_===void 0&&(_=r.size,r.set(p,_),l.push(e[g*3],e[g*3+1],e[g*3+2])),a[g]=_}let c=new Float64Array(l),u=new Int32Array(i*3),f=new Float64Array(i*3),h=new Float64Array(i*3),d=new Float64Array(i),m=0;for(let g=0;g<i;g++){let p=a[s(g,0)],_=a[s(g,1)],M=a[s(g,2)];u[g*3]=p,u[g*3+1]=_,u[g*3+2]=M;let y=c[p*3],b=c[p*3+1],A=c[p*3+2],v=c[_*3]-y,S=c[_*3+1]-b,T=c[_*3+2]-A,w=c[M*3]-y,E=c[M*3+1]-b,R=c[M*3+2]-A,L=S*R-T*E,C=T*w-v*R,U=v*E-S*w,O=Math.hypot(L,C,U);m+=y*(c[_*3+1]*c[M*3+2]-c[_*3+2]*c[M*3+1])-b*(c[_*3]*c[M*3+2]-c[_*3+2]*c[M*3])+A*(c[_*3]*c[M*3+1]-c[_*3+1]*c[M*3]),d[g]=O/2,O>0&&(L/=O,C/=O,U/=O),f[g*3]=L,f[g*3+1]=C,f[g*3+2]=U,h[g*3]=y+(v+w)/3,h[g*3+1]=b+(S+E)/3,h[g*3+2]=A+(T+R)/3}if(m<0)for(let g=0;g<f.length;g++)f[g]=-f[g];let x={nt:i,P:c,tri:u,nrm:f,cen:h,area:d,flipped:m<0};return n.userData.shapeMesh=x,x}function Ah(n,e){let t=new Int32Array(n.nt).fill(-1),i=[];e&&e.length&&e.forEach((s,r)=>{let o=[];for(let a=s.first;a<=s.last&&a<n.nt;a++)o.push(a),t[a]=r;i.push({index:r,tris:o})});for(let s of i)Object.assign(s,hA(n,s.tris));return{faces:i,of:t,brep:i.length>0}}function hA(n,e){let t=0,i=[0,0,0],s=[0,0,0],r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let c of e){let u=n.area[c];t+=u;for(let f=0;f<3;f++)i[f]+=n.cen[c*3+f]*u,s[f]+=n.nrm[c*3+f]*u;for(let f=0;f<3;f++){let h=n.tri[c*3+f];for(let d=0;d<3;d++){let m=n.P[h*3+d];m<r[d]&&(r[d]=m),m>o[d]&&(o[d]=m)}}}if(t>0)for(let c=0;c<3;c++)i[c]/=t;let a=Math.hypot(s[0],s[1],s[2])||1;for(let c=0;c<3;c++)s[c]/=a;let l=1;for(let c of e)l=Math.min(l,n.nrm[c*3]*s[0]+n.nrm[c*3+1]*s[1]+n.nrm[c*3+2]*s[2]);return{area:t,center:i,normal:s,planar:e.length>0&&l>.9995,min:r,max:o}}function fA(n){let e=[[n[0],n[1],n[2]],[n[1],n[3],n[4]],[n[2],n[4],n[5]]],t=[[1,0,0],[0,1,0],[0,0,1]];for(let i=0;i<30;i++){let s=0,r=1,o=Math.abs(e[0][1]);if(Math.abs(e[0][2])>o&&(s=0,r=2,o=Math.abs(e[0][2])),Math.abs(e[1][2])>o&&(s=1,r=2,o=Math.abs(e[1][2])),o<1e-14)break;let a=(e[r][r]-e[s][s])/(2*e[s][r]),l=Math.sign(a||1)/(Math.abs(a)+Math.sqrt(a*a+1)),c=1/Math.sqrt(l*l+1),u=l*c;for(let f=0;f<3;f++){let h=e[f][s],d=e[f][r];e[f][s]=c*h-u*d,e[f][r]=u*h+c*d}for(let f=0;f<3;f++){let h=e[s][f],d=e[r][f];e[s][f]=c*h-u*d,e[r][f]=u*h+c*d}for(let f=0;f<3;f++){let h=t[f][s],d=t[f][r];t[f][s]=c*h-u*d,t[f][r]=u*h+c*d}}return[0,1,2].map(i=>({val:e[i][i],vec:[t[0][i],t[1][i],t[2][i]]})).sort((i,s)=>i.val-s.val)}function dA(n,e){let t=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),i=t(n);return Math.abs(i)<1e-12?null:[0,1,2].map(s=>t(n.map((r,o)=>r.map((a,l)=>l===s?e[o]:a)))/i)}var xl=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],ax=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],lx=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function pA(n){let e=lx(n),t=Math.abs(e[0])>=Math.abs(e[1])&&Math.abs(e[0])>=Math.abs(e[2])?0:Math.abs(e[1])>=Math.abs(e[2])?1:2;e[t]<0&&(e=e.map(o=>-o));let i=Math.abs(e[2])<.9?[0,0,1]:[1,0,0],s=lx(ax(i,e)),r=ax(e,s);return{a:e,u:s,v:r}}function cx(n,e){if(e.length<4)return null;let t=[0,0,0,0,0,0],i=0;for(let w of e){let E=n.area[w],R=n.nrm[w*3],L=n.nrm[w*3+1],C=n.nrm[w*3+2];t[0]+=E*R*R,t[1]+=E*R*L,t[2]+=E*R*C,t[3]+=E*L*L,t[4]+=E*L*C,t[5]+=E*C*C,i+=E}if(i<=0)return null;let s=fA(t.map(w=>w/i));if(s[0].val>.003||s[1].val<.02)return null;let r=pA(s[0].vec),o=0,a=0,l=0,c=0,u=0,f=0,h=0,d=0,m=0,x=[];for(let w of e){let E=n.area[w],R=[n.cen[w*3],n.cen[w*3+1],n.cen[w*3+2]],L=[n.nrm[w*3],n.nrm[w*3+1],n.nrm[w*3+2]],C=xl(R,r.u),U=xl(R,r.v),O=xl(L,r.u),k=xl(L,r.v);x.push([C,U,O,k,xl(R,r.a),E]),o+=E,c+=E,l+=E*O,u+=E*k,f+=E*(O*O+k*k),h+=E*C,d+=E*U,m+=E*(C*O+U*k)}let g=dA([[o,0,l],[0,c,u],[l,u,f]],[h,d,m]);if(!g)return null;let[p,_]=g,M=0,y=0;for(let[w,E,R,L,,C]of x)M+=C*((w-p)*R+(E-_)*L),y+=C;M/=y;let b=Math.abs(M);if(b<.05||b>1e4)return null;let A=0,v=1/0,S=-1/0,T=[];for(let[w,E,R,L,C]of x){A=Math.max(A,Math.abs(Math.hypot(w-p,E-_)-b));let U=Math.atan2(L,R);T.push(U),v=Math.min(v,C),S=Math.max(S,C)}return A>.06*b+.02?null:{axis:r.a,frame:r,q:[p,_],radius:M,angles:T,axial:[v,S]}}function ux(n){if(n.length<2)return 360;let e=n.slice().sort((i,s)=>i-s),t=e[0]+2*Math.PI-e[e.length-1];for(let i=1;i<e.length;i++)t=Math.max(t,e[i]-e[i-1]);return t*180/Math.PI}function hx(n){let e=n.frame,t=(n.axial[0]+n.axial[1])/2;return[0,1,2].map(i=>e.u[i]*n.q[0]+e.v[i]*n.q[1]+e.a[i]*t)}function Rh(n,e,t,i=!1){let s=new Map;for(let r=0;r<n.nt;r++)for(let o=0;o<3;o++){let a=n.tri[r*3+o],l=n.tri[r*3+(o+1)%3];if(a===l)continue;if(a>l){let f=a;a=l,l=f}let c=a*67108864+l,u=s.get(c);u===void 0?s.set(c,r):u>=0&&((i||e[u]!==e[r])&&t(u,r,a,l),s.set(c,-1))}}function Ch(n,e,t,i,s){let r=-1;for(let a=0;a<3;a++){let l=n.tri[t*3+a];l!==i&&l!==s&&(r=l)}return r<0?!1:(n.P[r*3]-n.P[i*3])*n.nrm[e*3]+(n.P[r*3+1]-n.P[i*3+1])*n.nrm[e*3+1]+(n.P[r*3+2]-n.P[i*3+2])*n.nrm[e*3+2]>1e-6}function Ih(n,e,t){let i=new Map;for(let s of e)for(let r=0;r<3;r++){let o=n.tri[s*3+r],a=n.tri[s*3+(r+1)%3];if(o>a){let c=o;o=a,a=c}let l=o*67108864+a;i.set(l,(i.get(l)||0)+1)}for(let[s,r]of i){if(r!==1)continue;let o=Math.floor(s/67108864),a=s%67108864;t.push(n.P[o*3],n.P[o*3+1],n.P[o*3+2],n.P[a*3],n.P[a*3+1],n.P[a*3+2])}return t}var Ai=(n,e=2)=>n==null||!isFinite(n)?null:+(+n).toFixed(e),Yi=(n,e=2)=>n.map(t=>Ai(t,e));var Ir={loose:{name:"Locker \u2013 PLA (Bambu A1)",teardrop:5,lineWall:.45,minHole:2,minPin:1.8,fitMin:.2,fitMax:.3,cornerLen:3},strict:{name:"Streng \u2013 PETG (Prusa XL)",teardrop:3,lineWall:.45,minHole:2,minPin:1.8,fitMin:.25,fitMax:.4,cornerLen:3}},fx=[["teardrop","Waagrechtes Loch: Tropfenform ab \xD8","mm",.5],["minHole","Kleinste Bohrung \xD8","mm",.1],["minPin","D\xFCnnster Stift \xD8","mm",.1],["lineWall","Wand d\xFCnner als eine Linie unter","mm",.05],["fitMin","Spiel an F\xFCgestellen mindestens","mm",.05],["fitMax","Spiel an F\xFCgestellen h\xF6chstens","mm",.05],["cornerLen","Scharfe Innenecke melden ab L\xE4nge","mm",1]];var _s=(n,e=1)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",",");function mA(n,e){let t=[];for(let s of e){if(s.planar||s.tris.length<4)continue;let r=cx(n,s.tris);r&&t.push({...r,faces:[s.index],tris:s.tris.slice()})}let i=[];for(let s of t){let r=Math.abs(s.radius),o=i.find(a=>Math.sign(a.radius)===Math.sign(s.radius)&&Math.abs(a.axis[0]*s.axis[0]+a.axis[1]*s.axis[1]+a.axis[2]*s.axis[2])>.999&&Math.abs(Math.abs(a.radius)-r)<.03*r+.01&&Math.hypot(a.q[0]-s.q[0],a.q[1]-s.q[1])<.03*r+.02&&s.axial[0]<a.axial[1]+.1&&a.axial[0]<s.axial[1]+.1);if(!o){i.push({...s,angles:s.angles.slice()});continue}o.angles.push(...s.angles),o.faces.push(...s.faces),o.tris.push(...s.tris),o.axial=[Math.min(o.axial[0],s.axial[0]),Math.max(o.axial[1],s.axial[1])]}return i}function dx(n,e,t,i){let s=Th(n),{faces:r,of:o,brep:a}=Ah(s,e),l=[],c=[],u=(h,d,m)=>{let x=c.length;d&&Ih(s,d,c),m&&c.push(...m),l.push({...h,_seg:[x,c.length]})};if(a)for(let h of mA(s,r)){if(ux(h.angles)>50)continue;let d=2*Math.abs(h.radius),m=Math.abs(h.axis[2])<.17,x={faces:h.faces,center_mm:Yi(hx(h)),axis:Yi(h.axis,3),diameter_mm:Ai(d),length_mm:Ai(h.axial[1]-h.axial[0],1)};h.radius<0?d<i.minHole?u({rule:"SMALL_HOLE",level:"warn",...x,target_mm:i.minHole,text:`Bohrung \xD8 ${_s(d,2)} mm kleiner als \xD8 ${_s(i.minHole)} mm \u2013 w\xE4chst beim Druck zu. Vergr\xF6\xDFern oder sp\xE4ter aufbohren.`},h.tris):m&&d>=i.teardrop&&u({rule:"TEARDROP_HOLE",level:"warn",...x,target_mm:i.teardrop,text:`Waagrechtes rundes Loch \xD8 ${_s(d,1)} mm (ab \xD8 ${_s(i.teardrop)} mm) \u2013 Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, sonst St\xFCtzen im Loch.`},h.tris):d<i.minPin&&u({rule:"THIN_PIN",level:"warn",...x,target_mm:i.minPin,text:`Stift \xD8 ${_s(d,2)} mm d\xFCnner als \xD8 ${_s(i.minPin)} mm \u2013 bricht leicht. Verst\xE4rken.`},h.tris)}if(t&&t.points){let h=new Map;for(let d of t.points){if(d.d>=i.lineWall||d.d<.005)continue;let m=a&&o[d.t]>=0?o[d.t]:"c"+d.t,x=h.get(m)||{n:0,min:1/0,t:d.t};x.n++,d.d<x.min&&(x.min=d.d,x.t=d.t),h.set(m,x)}for(let[d,m]of h){if(m.n<2)continue;let x=typeof d=="number"?r[d]:null;u({rule:"WALL_BELOW_LINE",level:"bad",faces:x?[x.index]:[],center_mm:Yi([s.cen[m.t*3],s.cen[m.t*3+1],s.cen[m.t*3+2]]),measured_mm:Ai(m.min),target_mm:.9,samples:m.n,text:`Wand ca. ${_s(m.min,2)} mm \u2013 d\xFCnner als eine Linie (${_s(i.lineWall,2)} mm), der Slicer l\xE4sst sie weg. Auf \u2265 0,9 mm verst\xE4rken.`},x?x.tris:[m.t])}}if(a){let h=new Map;Rh(s,o,(m,x,g,p)=>{let _=r[o[m]],M=r[o[x]];if(!_||!M||!_.planar||!M.planar)return;let y=s.nrm[m*3]*s.nrm[x*3]+s.nrm[m*3+1]*s.nrm[x*3+1]+s.nrm[m*3+2]*s.nrm[x*3+2];if(y>.5||!Ch(s,m,x,g,p))return;let b=Math.min(_.index,M.index)+"-"+Math.max(_.index,M.index),A=h.get(b)||{len:0,faces:[_.index,M.index],lines:[],ang:Math.acos(Math.max(-1,Math.min(1,y)))},v=Math.hypot(s.P[g*3]-s.P[p*3],s.P[g*3+1]-s.P[p*3+1],s.P[g*3+2]-s.P[p*3+2]);A.len+=v,A.lines.push(s.P[g*3],s.P[g*3+1],s.P[g*3+2],s.P[p*3],s.P[p*3+1],s.P[p*3+2]),h.set(b,A)});let d=[...h.values()].filter(m=>m.len>=i.cornerLen).sort((m,x)=>x.len-m.len);for(let m of d.slice(0,5)){let x=m.lines,g=x.length/3,p=[0,0,0];for(let _=0;_<x.length;_+=3)p[0]+=x[_]/g,p[1]+=x[_+1]/g,p[2]+=x[_+2]/g;u({rule:"SHARP_INNER_CORNER",level:"ok",faces:m.faces,center_mm:Yi(p),length_mm:Ai(m.len,1),inner_angle_deg:Math.round(180-m.ang*180/Math.PI),target_radius_mm:[.5,1],text:`Scharfe Innenecke (${_s(m.len,0)} mm lang, ${Math.round(180-m.ang*180/Math.PI)}\xB0) \u2013 falls tragend, Radius 0,5\u20131 mm.`},null,x)}d.length>5&&l.push({rule:"SHARP_INNER_CORNER",level:"ok",faces:[],more:d.length-5,text:`\u2026 und ${d.length-5} weitere scharfe Innenecken.`})}let f=l.some(h=>h.level==="bad")?"bad":l.some(h=>h.level==="warn")?"warn":"ok";return{findings:l,level:f,brep:a,seg:new Float32Array(c)}}function px(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var Fp={ridgeWidth:.03,ridgeAngle:45,stepMax:.3,stepMin:5e-4,minArea:1};var yl=(n,e=2)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",","),gA=(n,e,t)=>n.min[0]-t<=e.max[0]&&e.min[0]-t<=n.max[0]&&n.min[1]-t<=e.max[1]&&e.min[1]-t<=n.max[1]&&n.min[2]-t<=e.max[2]&&e.min[2]-t<=n.max[2];function mx(n,e,t={}){let i={...Fp,...t},s=Th(n),{faces:r,of:o,brep:a}=Ah(s,e),l=[],c=[],u=(p,_,M)=>{let y=c.length;_&&Ih(s,_,c),M&&c.push(...M),l.push({...p,_seg:[y,c.length]})};if(!a)return{findings:[],level:"ok",brep:!1,seg:new Float32Array(0)};for(let p of r){let _=Math.hypot(p.max[0]-p.min[0],p.max[1]-p.min[1],p.max[2]-p.min[2]);if(_<.3||p.area<=0)continue;let M=p.area/_;M>=i.ridgeWidth||u({kind:"THIN_RIDGE",sub:"sliver_face",level:"warn",faces:[p.index],center_mm:Yi(p.center),length_mm:Ai(_,1),width_mm:Ai(M,3),text:`Schmaler Fl\xE4chenstreifen ${yl(M,3)} \xD7 ${yl(_,1)} mm \u2013 Grat oder Rest einer Schnittkante.`},p.tris)}let f=Math.cos(Math.PI-i.ridgeAngle*Math.PI/180),h=new Map;Rh(s,o,(p,_,M,y)=>{let b=s.nrm[p*3]*s.nrm[_*3]+s.nrm[p*3+1]*s.nrm[_*3+1]+s.nrm[p*3+2]*s.nrm[_*3+2];if(b>f||Ch(s,p,_,M,y))return;let A=o[p],v=o[_],S=Math.min(A,v)+"-"+Math.max(A,v),T=h.get(S)||{len:0,faces:[A,v],lines:[],c:b};T.len+=Math.hypot(s.P[M*3]-s.P[y*3],s.P[M*3+1]-s.P[y*3+1],s.P[M*3+2]-s.P[y*3+2]),T.c=Math.min(T.c,b),T.lines.push(s.P[M*3],s.P[M*3+1],s.P[M*3+2],s.P[y*3],s.P[y*3+1],s.P[y*3+2]),h.set(S,T)});for(let p of[...h.values()].filter(_=>_.len>=.3).sort((_,M)=>M.len-_.len).slice(0,15)){let _=p.lines,M=_.length/3,y=[0,0,0];for(let A=0;A<_.length;A+=3)y[0]+=_[A]/M,y[1]+=_[A+1]/M,y[2]+=_[A+2]/M;let b=Math.round(180-Math.acos(Math.max(-1,p.c))*180/Math.PI);u({kind:"THIN_RIDGE",sub:"knife_edge",level:"warn",faces:p.faces,center_mm:Yi(y),length_mm:Ai(p.len,1),inner_angle_deg:b,text:`Spitzer Grat (${b}\xB0 Innenwinkel, ${yl(p.len,1)} mm lang) \u2013 druckt ausgefranst, bricht leicht.`},null,_)}let d=r.filter(p=>p.planar&&p.area>=i.minArea),m=new Map;for(let p of d){let _=p.normal.map(M=>Math.round(M*50)).join(",");m.has(_)||m.set(_,[]),m.get(_).push(p)}let x=[];for(let p of m.values())for(let _=0;_<p.length;_++)for(let M=_+1;M<p.length;M++){let y=p[_],b=p[M];if(y.normal[0]*b.normal[0]+y.normal[1]*b.normal[1]+y.normal[2]*b.normal[2]<.99995)continue;let v=Math.abs((b.center[0]-y.center[0])*y.normal[0]+(b.center[1]-y.center[1])*y.normal[1]+(b.center[2]-y.center[2])*y.normal[2]);v<i.stepMin||v>i.stepMax||gA(y,b,v+.05)&&x.push({A:y,B:b,off:v})}x.sort((p,_)=>p.off-_.off);for(let p of x.slice(0,15)){let _=p.A.area<p.B.area?p.A:p.B,M=p.off<.01;u({kind:"MINI_STEP",sub:M?"offset_seam":"mini_step",level:"warn",faces:[p.A.index,p.B.index],center_mm:Yi(_.center),normal:Yi(p.A.normal,3),offset_mm:Ai(p.off,4),text:M?`Versetzte Naht in einer Wand (${yl(p.off*1e3,0)} \xB5m Versatz) \u2013 Fl\xE4chen sollten b\xFCndig sein.`:`Mini-Stufe in einer Wand (${yl(p.off,3)} mm) \u2013 druckt als sichtbare Kante, meist ungewollt.`},_.tris)}x.length>15&&l.push({kind:"MINI_STEP",level:"warn",faces:[],more:x.length-15,text:`\u2026 und ${x.length-15} weitere Mini-Stufen.`});let g=l.length?"warn":"ok";return{findings:l,level:g,brep:!0,seg:new Float32Array(c)}}function gx(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var Nh=[["weld","Punkte verschwei\xDFen","F\xFCgt doppelte Punkte an Fl\xE4chenn\xE4hten zusammen."],["degenerate","Entartete Dreiecke entfernen","Dreiecke ohne Fl\xE4che (Nadeln, Doppelpunkte)."],["duplicates","Doppelte und innere Fl\xE4chen entfernen","Gleiche Dreiecke doppelt, oder als Innenwand gegeneinander."],["orient","Normalen einheitlich nach au\xDFen","Dreht falsch herum liegende Dreiecke um."],["holes","L\xF6cher schlie\xDFen","F\xFCllt offene R\xE4nder glatt, passend zur W\xF6lbung der Umgebung. Die R\xE4nder selbst bleiben scharf."],["slivers","Splitter entfernen","L\xF6scht winzige lose Teilk\xF6rper (Bruchst\xFCcke)."]];function Dr(n,e){let t=n.attributes.position,i=n.index?n.index.array:null,s=i?i.length/3:t.count/3,r=1/e,o=new Map,a=[],l=new Int32Array(t.count);for(let u=0;u<t.count;u++){let f=t.getX(u),h=t.getY(u),d=t.getZ(u),m=Math.round(f*r),x=Math.round(h*r),g=Math.round(d*r),p=-1;for(let _=-1;_<=1&&p<0;_++)for(let M=-1;M<=1&&p<0;M++)for(let y=-1;y<=1&&p<0;y++){let b=o.get(m+_+","+(x+M)+","+(g+y));if(b!==void 0){let A=b*3;Math.abs(a[A]-f)<=e&&Math.abs(a[A+1]-h)<=e&&Math.abs(a[A+2]-d)<=e&&(p=b)}}p<0&&(p=a.length/3,a.push(f,h,d),o.set(m+","+x+","+g,p)),l[u]=p}let c=new Int32Array(s*3);for(let u=0;u<s*3;u++)c[u]=l[i?i[u]:u];return{verts:new Float64Array(a),tris:c,before:t.count}}function _A(n){let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length:e.count,s=new Float64Array(e.count*3);for(let o=0;o<e.count;o++)s[o*3]=e.getX(o),s[o*3+1]=e.getY(o),s[o*3+2]=e.getZ(o);let r=new Int32Array(i);for(let o=0;o<i;o++)r[o]=t?t[o]:o;return{verts:s,tris:r}}function Dh(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3,o=t[s]-t[i],a=t[s+1]-t[i+1],l=t[s+2]-t[i+2],c=t[r]-t[i],u=t[r+1]-t[i+1],f=t[r+2]-t[i+2],h=a*f-l*u,d=l*c-o*f,m=o*u-a*c;return Math.sqrt(h*h+d*d+m*m)/2}function vl(n,e){let t=[],i=[],s=0;for(let r=0;r<n.tris.length/3;r++)e(r)?(t.push(n.tris[r*3],n.tris[r*3+1],n.tris[r*3+2]),n.fid&&i.push(n.fid[r])):s++;return n.tris=Int32Array.from(t),n.fid&&(n.fid=Int32Array.from(i)),s}var Sl=(n,e)=>n<e?n*67108864+e:e*67108864+n;function xx(n){let e=n.tris.length/3,t=new Map,i=new Map;for(let a=0;a<e;a++)for(let l=0;l<3;l++){let c=n.tris[a*3+l],u=n.tris[a*3+(l+1)%3];if(c===u)continue;let f=Sl(c,u);t.set(f,(t.get(f)||0)+1);let h=c*67108864+u;i.set(h,(i.get(h)||0)+1)}let s=0,r=0,o=0;for(let[a,l]of t)if(l===1)s++;else if(l>2)r++;else{let c=Math.floor(a/67108864),u=a%67108864;((i.get(c*67108864+u)||0)===2||(i.get(u*67108864+c)||0)===2)&&o++}return{open:s,nonManifold:r,flipped:o,und:t}}function xA(n){let e=n.verts.length/3,t=n.tris.length/3,i=new Int32Array(e);for(let a=0;a<e;a++)i[a]=a;let s=a=>{for(;i[a]!==a;)i[a]=i[i[a]],a=i[a];return a};for(let a=0;a<t;a++){let l=s(n.tris[a*3]),c=s(n.tris[a*3+1]),u=s(n.tris[a*3+2]);i[c]=l,i[s(u)]=s(l)}let r=new Int32Array(t),o=new Map;for(let a=0;a<t;a++){let l=s(n.tris[a*3]);o.has(l)||o.set(l,o.size),r[a]=o.get(l)}return{comp:r,count:o.size}}function yx(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3;return t[i]*(t[s+1]*t[r+2]-t[s+2]*t[r+1])-t[i+1]*(t[s]*t[r+2]-t[s+2]*t[r])+t[i+2]*(t[s]*t[r+1]-t[s+1]*t[r])}function Op(n){let{comp:e,count:t}=xA(n),i=Array.from({length:t},()=>({tris:0,vol6:0,min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),s=n.verts;for(let r=0;r<n.tris.length/3;r++){let o=i[e[r]];o.tris++,o.vol6+=yx(n,r);for(let a=0;a<3;a++){let l=n.tris[r*3+a]*3;for(let c=0;c<3;c++)s[l+c]<o.min[c]&&(o.min[c]=s[l+c]),s[l+c]>o.max[c]&&(o.max[c]=s[l+c])}}for(let r of i)r.diag=Math.hypot(r.max[0]-r.min[0],r.max[1]-r.min[1],r.max[2]-r.min[2]);return{comp:e,st:i}}function Bp(n){let e=n.tris.length/3,t=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3],u=Sl(l,c);t.set(u,(t.get(u)||0)+1)}let i=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3];l===c||t.get(Sl(l,c))!==1||(i.has(c)||i.set(c,[]),i.get(c).push(l))}let s=[],r=0;for(let o of[...i.keys()])for(;i.has(o)&&i.get(o).length;){let a=[o],l=o,c=!1;for(let u=0;u<1e5;u++){let f=i.get(l);if(!f||!f.length)break;let h=f.pop();if(f.length||i.delete(l),h===o){c=!0;break}a.push(h),l=h}c&&a.length>=3?s.push(a):r++}return{loops:s,complex:r}}function xs(n,e={}){let t=e.tol||.001,i=_A(n),s=Dr(n,t),r=s.tris.length/3,o=0,a=1e-6;for(let _=0;_<r;_++){let M=s.tris[_*3],y=s.tris[_*3+1],b=s.tris[_*3+2];(M===y||y===b||M===b||Dh(s,_)<a)&&o++}vl(s,_=>{let M=s.tris[_*3],y=s.tris[_*3+1],b=s.tris[_*3+2];return M!==y&&y!==b&&M!==b&&Dh(s,_)>=a});let l=new Set,c=0;for(let _=0;_<s.tris.length/3;_++){let M=[s.tris[_*3],s.tris[_*3+1],s.tris[_*3+2]].sort((y,b)=>y-b).join(",");l.has(M)?c++:l.add(M)}let u=xx(s),{st:f}=Op(s),h=Math.max(...f.map(_=>Math.abs(_.vol6)),0),d=f.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<h*1e-4).length,m=f.filter(_=>_.vol6<0&&_.tris>=4).length,x=0;for(let _ of f)x+=_.vol6;let g=Bp(s),p={tris:r,vertsRaw:i.verts.length/3,verts:s.verts.length/3,seamPoints:i.verts.length/3-s.verts.length/3,openEdges:u.open,nonManifold:u.nonManifold,flippedEdges:u.flipped,degenerate:o,duplicates:c,shells:f.length,slivers:d,invertedShells:m,holes:g.loops.length,complexHoles:g.complex,volume:Math.abs(x)/6,selfIntersections:null};if(e.collectEdges){let _=[];for(let[M,y]of u.und){if(y===2)continue;let b=Math.floor(M/67108864),A=M%67108864;if(_.push(s.verts[b*3],s.verts[b*3+1],s.verts[b*3+2],s.verts[A*3],s.verts[A*3+1],s.verts[A*3+2]),_.length>6e5)break}p.markSegments=new Float32Array(_)}return e.selfIntersect&&(p.selfIntersections=r<=(e.maxSelfTris||4e5)?vA(s):-1),p.issues=yA(p),p.level=p.issues.some(_=>_.level==="bad")?"bad":p.issues.some(_=>_.level==="warn")?"warn":"ok",p}function yA(n){let e=[];return n.openEdges&&e.push({level:n.openEdges>.002*n.tris*1.5?"bad":"warn",code:"OPEN_EDGES",text:`${n.openEdges} offene Kanten in ${n.holes} Loch/L\xF6chern \u2013 nicht wasserdicht`}),n.nonManifold&&e.push({level:"warn",code:"NON_MANIFOLD",text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante)`}),n.flippedEdges&&e.push({level:"warn",code:"FLIPPED",text:`${n.flippedEdges} Kanten mit falsch herum liegenden Nachbardreiecken`}),n.invertedShells&&e.push({level:"warn",code:"INVERTED",text:`${n.invertedShells} K\xF6rper mit nach innen zeigenden Normalen`}),n.degenerate&&e.push({level:"info",code:"DEGENERATE",text:`${n.degenerate} entartete Dreiecke ohne Fl\xE4che (st\xF6ren den Druck nicht, werden beim Reparieren entfernt)`}),n.duplicates&&e.push({level:"warn",code:"DUPLICATES",text:`${n.duplicates} doppelte Dreiecke`}),n.slivers&&e.push({level:"warn",code:"SLIVERS",text:`${n.slivers} winzige lose Splitter`}),n.selfIntersections>0&&e.push({level:"warn",code:"SELF_INTERSECT",text:`${n.selfIntersections} sich schneidende Dreieckspaare (Selbst\xFCberschneidung oder \xFCberlappende K\xF6rper)`}),n.selfIntersections===-1&&e.push({level:"info",code:"SELF_SKIPPED",text:"Selbst\xFCberschneidung nicht gepr\xFCft (Netz zu gro\xDF)"}),n.shells>1&&e.push({level:"info",code:"SHELLS",text:`${n.shells} getrennte K\xF6rper im Objekt`}),n.seamPoints>0&&e.push({level:"info",code:"SEAMS",text:`${n.seamPoints} doppelte Punkte an Fl\xE4chenn\xE4hten (normal bei STEP, werden verschwei\xDFt)`}),e.some(t=>t.level!=="info")||e.unshift({level:"ok",code:"OK",text:"Wasserdicht, mannigfaltig und richtig ausgerichtet"}),e}function vA(n){let e=kp(n),t=new gs(e,{maxLeafSize:8}),i=e.index.array,s=0,r=(a,l)=>{for(let c=0;c<3;c++)for(let u=0;u<3;u++)if(i[a*3+c]===i[l*3+u])return!0;return!1},o=new xn;return t.bvhcast(t,new Le,{intersectsTriangles(a,l,c,u){return c>=u||r(c,u)?!1:(a.intersectsTriangle(l,o)&&o.distance()>1e-4&&s++,s>1e5)}}),e.dispose(),s}function Ml(n,e,t={}){let i=t.tol||.01,s=[],r=(l,c)=>s.push({cmd:l,res:c}),o;if(e.weld?(o=Dr(n,i),r(`weld(toleranz = ${i} mm)`,`${o.before} \u2192 ${o.verts.length/3} Punkte`)):o=Dr(n,1e-6),o.fid=vx(t.brepFaces,o.tris.length/3),e.degenerate){let l=vl(o,c=>{let u=o.tris[c*3],f=o.tris[c*3+1],h=o.tris[c*3+2];return u!==f&&f!==h&&u!==h&&Dh(o,c)>=1e-6});r("remove_degenerate(min_fl\xE4che = 1e-6 mm\xB2)",`${l} Dreiecke entfernt`)}if(e.duplicates){let l=new Map;for(let h=0;h<o.tris.length/3;h++){let d=[o.tris[h*3],o.tris[h*3+1],o.tris[h*3+2]].sort((m,x)=>m-x).join(",");l.has(d)||l.set(d,[]),l.get(d).push(h)}let c=new Set,u=0,f=0;for(let h of l.values()){if(h.length<2)continue;let d=_=>{let M=o.tris[_*3],y=o.tris[_*3+1],b=o.tris[_*3+2],A=Math.min(M,y,b);return A===M?y<b:A===y?b<M:M<y},m=h.filter(d),x=h.filter(_=>!d(_)),g=Math.min(m.length,x.length);for(let _=0;_<g;_++)c.add(m[_]),c.add(x[_]),f+=2;let p=m.length>g?m.slice(g):x.slice(g);for(let _=1;_<p.length;_++)c.add(p[_]),u++}vl(o,h=>!c.has(h)),r("remove_duplicates()",`${u} doppelte, ${f} Innenwand-Dreiecke entfernt`)}if(e.slivers){let{comp:l,st:c}=Op(o),u=Math.max(...c.map(d=>Math.abs(d.vol6)),0),f=c.map(d=>d.tris<4||d.diag<.2||Math.abs(d.vol6)<u*1e-4),h=vl(o,d=>!f[l[d]]);r("remove_slivers(min_gr\xF6\xDFe = 0.2 mm)",`${f.filter(Boolean).length} Splitter (${h} Dreiecke) entfernt`)}if(e.holes){let{loops:l,complex:c}=Bp(o),u=t.maxHole||2e3,f=0,h=0,d=0,m=Array.from(o.verts),x=Array.from(o.tris),g=new Set;for(let y of l)for(let b of y)g.add(b);let p=new Map,_=new Map;for(let y=0;y<o.tris.length/3;y++)for(let b=0;b<3;b++){let A=o.tris[y*3+b];if(!g.has(A))continue;p.has(A)||(p.set(A,new Set),_.set(A,[])),p.get(A).add(o.tris[y*3+(b+1)%3]),p.get(A).add(o.tris[y*3+(b+2)%3]);let v=o.tris[y*3]*3,S=o.tris[y*3+1]*3,T=o.tris[y*3+2]*3,w=o.verts,E=w[S]-w[v],R=w[S+1]-w[v+1],L=w[S+2]-w[v+2],C=w[T]-w[v],U=w[T+1]-w[v+1],O=w[T+2]-w[v+2],k=R*O-L*U,K=L*C-E*O,V=E*U-R*C,Y=Math.hypot(k,K,V);Y>0&&_.get(A).push([k/Y,K/Y,V/Y])}let M=o.fid?Array.from(o.fid):null;for(let y of l){if(y.length>u){d++;continue}let b=SA(y,m,{rimNb:p,rimN:_});for(let A of b)x.push(A);if(M)for(let A=0;A<b.length/3;A++)M.push(-1);h+=b.length/3,f++}o.verts=Float64Array.from(m),o.tris=Int32Array.from(x),M&&(o.fid=Int32Array.from(M)),r(`fill_holes(max_kanten = ${u})`,`${f} L\xF6cher mit ${h} Dreiecken geschlossen${d?`, ${d} zu gro\xDF`:""}${c?`, ${c} verzweigte R\xE4nder \xFCbersprungen`:""}`)}if(e.orient){let l=MA(o);r("orient_normals(nach_au\xDFen)",`${l.flipped} Dreiecke umgedreht, ${l.shellsFlipped} K\xF6rper gewendet`)}return{geometry:bA(o),log:s}}function SA(n,e,t={}){let i=n.length;if(i===3)return[n[0],n[1],n[2]];let s=n.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),r=0,o=0,a=0,l=0,c=0,u=0;for(let S=0;S<i;S++){let T=s[S],w=s[(S+1)%i];r+=(T[1]-w[1])*(T[2]+w[2]),o+=(T[2]-w[2])*(T[0]+w[0]),a+=(T[0]-w[0])*(T[1]+w[1]),l+=T[0],c+=T[1],u+=T[2]}l/=i,c/=i,u/=i;let f=Math.hypot(r,o,a),h=()=>{let S=0,T=0;for(let O=0;O<i;O++){let k=s[O],K=s[(O+1)%i];S+=Math.hypot(k[0]-K[0],k[1]-K[1],k[2]-K[2]),T+=Math.hypot(k[0]-l,k[1]-c,k[2]-u)}S/=i,T/=i;let w=Math.max(1,Math.min(12,Math.round(T/Math.max(S,1e-9)))),E=e.length/3,R=[n];for(let O=1;O<w;O++){let k=O/w,K=[];for(let V=0;V<i;V++)K.push(e.length/3),e.push(s[V][0]+(l-s[V][0])*k,s[V][1]+(c-s[V][1])*k,s[V][2]+(u-s[V][2])*k);R.push(K)}let L=e.length/3;e.push(l,c,u);let C=[];for(let O=0;O<w-1;O++){let k=R[O],K=R[O+1];for(let V=0;V<i;V++){let Y=(V+1)%i;C.push(k[V],k[Y],K[Y],k[V],K[Y],K[V])}}let U=R[w-1];for(let O=0;O<i;O++)C.push(U[O],U[(O+1)%i],L);if(L>E||w>1){let O=new Map,k=(V,Y)=>{V>=E&&(O.has(V)||O.set(V,new Set),O.get(V).add(Y))};for(let V=0;V<C.length;V+=3){let Y=C[V],ie=C[V+1],pe=C[V+2];k(Y,ie),k(Y,pe),k(ie,Y),k(ie,pe),k(pe,Y),k(pe,ie)}let K=[...O.keys()];for(let V=0;V<60;V++)for(let Y of K){let ie=0,pe=0,Me=0,Z=O.get(Y);for(let Q of Z)ie+=e[Q*3],pe+=e[Q*3+1],Me+=e[Q*3+2];e[Y*3]=ie/Z.size,e[Y*3+1]=pe/Z.size,e[Y*3+2]=Me/Z.size}if(t.rimNb){let V=new Map(O);for(let Me of n){let Z=new Set(t.rimNb.get(Me)||[]);for(let Q=0;Q<C.length;Q+=3)for(let oe=0;oe<3;oe++)C[Q+oe]===Me&&(Z.add(C[Q+(oe+1)%3]),Z.add(C[Q+(oe+2)%3]));V.set(Me,Z)}let Y=new Map,ie=Me=>{let Z=V.get(Me),Q=0,oe=0,we=0;for(let ce of Z)Q+=e[ce*3],oe+=e[ce*3+1],we+=e[ce*3+2];return[Q/Z.size-e[Me*3],oe/Z.size-e[Me*3+1],we/Z.size-e[Me*3+2]]},pe=Math.min(4e3,Math.round(3e6/Math.max(K.length,1)));for(let Me=0;Me<pe;Me++){let Z=0;for(let Q of V.keys())Y.set(Q,ie(Q));for(let Q of K){let oe=V.get(Q),we=Y.get(Q),ce=0,Fe=0,Mt=0,Pe=0,$e=0;for(let mn of oe){let Et=Y.get(mn);Et&&(ce+=Et[0],Fe+=Et[1],Mt+=Et[2],Pe+=1/V.get(mn).size,$e++)}if(!$e)continue;let ct=1+Pe/oe.size,Je=.8*(ce/$e-we[0])/ct,Yt=.8*(Fe/$e-we[1])/ct,$t=.8*(Mt/$e-we[2])/ct;e[Q*3]-=Je,e[Q*3+1]-=Yt,e[Q*3+2]-=$t,Z=Math.max(Z,Math.abs(Je),Math.abs(Yt),Math.abs($t))}if(Z<S*1e-5)break}}}return C};if(f<1e-12||i>400)return h();let d=new D(r/f,o/f,a/f),m=new D,x=new D;m.set(Math.abs(d.x)<.9?1:0,Math.abs(d.x)<.9?0:1,0).cross(d).normalize(),x.crossVectors(d,m);let g=s.map(S=>[S[0]*m.x+S[1]*m.y+S[2]*m.z,S[0]*x.x+S[1]*x.y+S[2]*x.z]),p=0;for(let S of s)p=Math.max(p,Math.abs((S[0]-l)*d.x+(S[1]-c)*d.y+(S[2]-u)*d.z));let _=0;for(let S of s)_=Math.max(_,Math.hypot(S[0]-l,S[1]-c,S[2]-u));if(p>_*.05)return h();if(t.rimN){let S=1;for(let T of n)for(let w of t.rimN.get(T)||[])S=Math.min(S,Math.abs(w[0]*d.x+w[1]*d.y+w[2]*d.z));if(S<Math.cos(10*Math.PI/180)&&S>Math.cos(80*Math.PI/180))return h()}let M=[...Array(i).keys()],y=[],b=(S,T,w)=>(g[T][0]-g[S][0])*(g[w][1]-g[S][1])-(g[T][1]-g[S][1])*(g[w][0]-g[S][0]),A=(S,T,w,E)=>{let R=b(T,w,S),L=b(w,E,S),C=b(E,T,S);return R>0&&L>0&&C>0},v=0;for(;M.length>3&&v++<i*i;){let S=!1;for(let T=0;T<M.length;T++){let w=M[(T+M.length-1)%M.length],E=M[T],R=M[(T+1)%M.length];if(b(w,E,R)<=1e-12)continue;let L=!0;for(let C of M)if(C!==w&&C!==E&&C!==R&&A(C,w,E,R)){L=!1;break}if(L){y.push(n[w],n[E],n[R]),M.splice(T,1),S=!0;break}}if(!S)return h()}return M.length===3&&y.push(n[M[0]],n[M[1]],n[M[2]]),y}function MA(n){let e=n.tris.length/3,t=n.tris,i=new Map;for(let m=0;m<e;m++)for(let x=0;x<3;x++){let g=Sl(t[m*3+x],t[m*3+(x+1)%3]);i.has(g)||i.set(g,[]),i.get(g).push(m)}let s=(m,x,g)=>{for(let p=0;p<3;p++)if(t[m*3+p]===x&&t[m*3+(p+1)%3]===g)return!0;return!1},r=m=>{let x=t[m*3+1];t[m*3+1]=t[m*3+2],t[m*3+2]=x},o=new Uint8Array(e),a=new Int32Array(e).fill(-1),l=0,c=0;for(let m=0;m<e;m++){if(o[m])continue;let x=[m];for(o[m]=1,a[m]=c;x.length;){let g=x.pop();for(let p=0;p<3;p++){let _=t[g*3+p],M=t[g*3+(p+1)%3],y=i.get(Sl(_,M));if(!y||y.length!==2)continue;let b=y[0]===g?y[1]:y[0];o[b]||(s(b,_,M)&&(r(b),l++),o[b]=1,a[b]=c,x.push(b))}}c++}let u=new Float64Array(c);for(let m=0;m<e;m++)u[a[m]]+=yx(n,m);let f=new Uint8Array(c);for(let[m,x]of i)x.length!==2&&(f[a[x[0]]]=1);for(let m=0;m<c;m++)f[m]&&(u[m]=0);let h=0,d=new Uint8Array(c);for(let m=0;m<c;m++)u[m]<0&&(d[m]=1,h++);for(let m=0;m<e;m++)d[a[m]]&&r(m);return{flipped:l,shellsFlipped:h}}function kp(n){let e=new Ct;return e.setAttribute("position",new ot(Float32Array.from(n.verts),3)),e.setIndex(new ot(Uint32Array.from(n.tris),1)),e}function bA(n){return Sx(n.verts,n.tris,zp,n.fid,1)}function vx(n,e){if(!n||!n.length)return null;let t=new Int32Array(e).fill(-1);return n.forEach((i,s)=>{for(let r=i.first;r<=i.last&&r<e;r++)t[r]=s}),t}var zp=40;function Sx(n,e,t=zp,i=null,s=1){let r=e.length/3,o=n.length/3,a=new Float64Array(r*3),l=new Float64Array(r);for(let y=0;y<r;y++){let b=e[y*3]*3,A=e[y*3+1]*3,v=e[y*3+2]*3,S=n[A]-n[b],T=n[A+1]-n[b+1],w=n[A+2]-n[b+2],E=n[v]-n[b],R=n[v+1]-n[b+1],L=n[v+2]-n[b+2],C=T*L-w*R,U=w*E-S*L,O=S*R-T*E,k=Math.hypot(C,U,O);l[y]=k,k>0&&(a[y*3]=C/k,a[y*3+1]=U/k,a[y*3+2]=O/k)}let c=null;if(i){let y=new Map,b=new Map,A=new Set;for(let v=0;v<r;v++){let S=i[v];if(S<0||!l[v])continue;b.set(S,(b.get(S)||0)+1);let T=y.get(S);T?a[v*3]*a[T*3]+a[v*3+1]*a[T*3+1]+a[v*3+2]*a[T*3+2]<.99985&&A.add(S):y.set(S,v)}c=new Uint8Array(r);for(let v=0;v<r;v++){let S=i[v];S>=0&&!A.has(S)&&b.get(S)>=s&&(c[v]=1)}}let u=new Int32Array(o+1);for(let y=0;y<e.length;y++)u[e[y]+1]++;for(let y=0;y<o;y++)u[y+1]+=u[y];let f=u.slice(0,o),h=new Int32Array(e.length);for(let y=0;y<e.length;y++)h[f[e[y]]++]=y;let d=Math.cos(t*Math.PI/180),m=[],x=[],g=new Uint32Array(e.length),p=[],_=y=>{for(;p[y]!==y;)p[y]=p[p[y]],y=p[y];return y};for(let y=0;y<o;y++){let b=u[y],A=u[y+1],v=A-b;if(!v)continue;p.length=v;for(let w=0;w<v;w++)p[w]=w;let S=new Map;for(let w=0;w<v;w++){let E=h[b+w],R=E/3|0;for(let L=0;L<3;L++){let C=e[R*3+L];if(C===y)continue;let U=S.get(C);if(U===void 0){S.set(C,w);continue}let O=h[b+U]/3|0,k=a[R*3]*a[O*3]+a[R*3+1]*a[O*3+1]+a[R*3+2]*a[O*3+2],K=c&&i[R]===i[O];if(!(c&&!K&&(c[R]||c[O]))&&(k>=d||!l[R]||!l[O])){let Y=_(w),ie=_(U);Y!==ie&&(p[Y]=ie)}}}let T=new Map;for(let w=0;w<v;w++){let E=_(w),R=T.get(E);R===void 0&&(R=m.length/3,T.set(E,R),m.push(n[y*3],n[y*3+1],n[y*3+2]),x.push(0,0,0));let L=h[b+w],C=L/3|0,U=l[C];x[R*3]+=a[C*3]*U,x[R*3+1]+=a[C*3+1]*U,x[R*3+2]+=a[C*3+2]*U,g[L]=R}}for(let y=0;y<x.length;y+=3){let b=Math.hypot(x[y],x[y+1],x[y+2])||1;x[y]/=b,x[y+1]/=b,x[y+2]/=b}let M=new Ct;return M.setAttribute("position",new ot(Float32Array.from(m),3)),M.setAttribute("normal",new ot(Float32Array.from(x),3)),M.setIndex(new ot(m.length/3>65535?g:Uint16Array.from(g),1)),M.computeBoundingBox(),M}function Hp(n,e=null,t=zp){let i=Dr(n,1e-4);return Sx(i.verts,i.tris,t,vx(e,i.tris.length/3),3)}function Mx(n){let e=0;for(let f of n)e+=(f.geometry.index?f.geometry.index.count:f.geometry.attributes.position.count)/3;let t=new ArrayBuffer(84+e*50),i=new DataView(t),s="Jannis CAD Compiler export";for(let f=0;f<s.length;f++)i.setUint8(f,s.charCodeAt(f));i.setUint32(80,e,!0);let r=84,o=new D,a=new D,l=new D,c=new D,u=new D;for(let f of n){let h=f.geometry.attributes.position,d=f.geometry.index,m=d?d.count:h.count;for(let x=0;x<m;x+=3){let g=d?d.getX(x):x,p=d?d.getX(x+1):x+1,_=d?d.getX(x+2):x+2;o.fromBufferAttribute(h,g),a.fromBufferAttribute(h,p),l.fromBufferAttribute(h,_),c.subVectors(a,o).cross(u.subVectors(l,o)).normalize();for(let M of[c,o,a,l])i.setFloat32(r,M.x,!0),i.setFloat32(r+4,M.y,!0),i.setFloat32(r+8,M.z,!0),r+=12;i.setUint16(r,0,!0),r+=2}}return new Blob([t],{type:"model/stl"})}var _x=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[e]);function bx(n){let e=[],t=[];n.forEach((a,l)=>{let c=l+1,u=kp(Dr(a.geometry,1e-5)),f=u.attributes.position,h=u.index,d=[];for(let p=0;p<f.count;p++)d.push(`<vertex x="${+f.getX(p).toFixed(5)}" y="${+f.getY(p).toFixed(5)}" z="${+f.getZ(p).toFixed(5)}"/>`);let m=[],x=h?h.count:f.count;for(let p=0;p<x;p+=3)m.push(`<triangle v1="${h?h.getX(p):p}" v2="${h?h.getX(p+1):p+1}" v3="${h?h.getX(p+2):p+2}"/>`);let g=a.color?` pid="1" pindex="${l}"`:"";e.push(`<object id="${c+1}" name="${_x(a.name)}" type="model"${g}><mesh><vertices>${d.join("")}</vertices><triangles>${m.join("")}</triangles></mesh></object>`),t.push(`<item objectid="${c+1}"/>`)});let s=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Jannis CAD</metadata><resources><basematerials id="1">${n.map(a=>`<base name="${_x(a.name)}" displaycolor="#${(a.color||"AAAAAA").toUpperCase()}"/>`).join("")}</basematerials>${e.join("")}</resources><build>${t.join("")}</build></model>`;return TA([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",s]],"model/3mf")}var wA=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function EA(n){let e=4294967295;for(let t=0;t<n.length;t++)e=wA[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function TA(n,e){let t=new TextEncoder,i=[],s=[],r=0;for(let[l,c]of n){let u=typeof c=="string"?t.encode(c):c,f=t.encode(l),h=EA(u),d=new DataView(new ArrayBuffer(30));d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(8,0,!0),d.setUint32(14,h,!0),d.setUint32(18,u.length,!0),d.setUint32(22,u.length,!0),d.setUint16(26,f.length,!0),i.push(d.buffer,f,u);let m=new DataView(new ArrayBuffer(46));m.setUint32(0,33639248,!0),m.setUint16(4,20,!0),m.setUint16(6,20,!0),m.setUint32(16,h,!0),m.setUint32(20,u.length,!0),m.setUint32(24,u.length,!0),m.setUint16(28,f.length,!0),m.setUint32(42,r,!0),s.push(m.buffer,f),r+=30+f.length+u.length}let o=s.reduce((l,c)=>l+(c.byteLength||c.length),0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,o,!0),a.setUint32(16,r,!0),new Blob([...i,...s,a.buffer],{type:e})}var hi=n=>{let e=(+(+n).toFixed(6)).toString();return e==="-0"&&(e="0"),e=e.replace(/e/,"E"),e.includes(".")?e:e.includes("E")?e.replace("E",".E"):e+"."},Zi=n=>"'"+String(n).replace(/\\/g,"\\\\").replace(/'/g,"''").replace(/[^\x20-\x7e]/g,e=>{let t=e.codePointAt(0);return t<65536?"\\X2\\"+t.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":"_"})+"'",Ki=new D,Ph=new D,Lh=new D,Pr=new D,Lr=new D;function AA(n,e,t){let i=t/3,s=new Int32Array(t);for(let g=0;g<t;g++)s[g]=e?e.getX(g):g;let r=new Float64Array(i*3),o=new Float64Array(i),a=new Uint8Array(i),l=new Uint8Array(i);for(let g=0;g<i;g++){if(Ki.fromBufferAttribute(n,s[g*3]),Ph.fromBufferAttribute(n,s[g*3+1]),Lh.fromBufferAttribute(n,s[g*3+2]),s[g*3]===s[g*3+1]||s[g*3+1]===s[g*3+2]||s[g*3]===s[g*3+2])continue;Pr.subVectors(Ph,Ki).cross(Lr.subVectors(Lh,Ki));let p=Pr.length(),_=Math.max(Ki.distanceTo(Ph),Ph.distanceTo(Lh),Lh.distanceTo(Ki));if(p<1e-12){l[g]=2,a[g]=1;continue}Pr.divideScalar(p),p/Math.max(_,1e-12)<2e-4&&(l[g]=1),r[g*3]=Pr.x,r[g*3+1]=Pr.y,r[g*3+2]=Pr.z,o[g]=Pr.dot(Ki),a[g]=1}let c=67108864,u=new Map;for(let g=0;g<i;g++)if(a[g])for(let p=0;p<3;p++)u.set(s[g*3+p]*c+s[g*3+(p+1)%3],g);let f=(g,p)=>{for(let _=0;_<3;_++)if(Ki.fromBufferAttribute(n,s[g*3+_]),Math.abs(Ki.x*r[p*3]+Ki.y*r[p*3+1]+Ki.z*r[p*3+2]-o[p])>2e-4)return!1;return!0},h=new Int32Array(i).fill(-1),d=[],m=g=>({normal:new D(r[g*3],r[g*3+1],r[g*3+2]),loops:[[s[g*3],s[g*3+1],s[g*3+2]]]}),x=[];for(let g=0;g<i;g++)a[g]&&!l[g]&&x.push(g);for(let g=0;g<i;g++)a[g]&&l[g]&&x.push(g);for(let g of x){if(!a[g]||h[g]>=0)continue;if(l[g]){h[g]=d.length,l[g]===1&&d.push(m(g));continue}let p=d.length,_=[g];h[g]=p;for(let S=0;S<_.length;S++){let T=_[S];for(let w=0;w<3;w++){let E=s[T*3+w],R=s[T*3+(w+1)%3],L=u.get(R*c+E);if(!(L===void 0||h[L]>=0)){if(l[L]){f(L,g)&&(h[L]=p,_.push(L));continue}r[L*3]*r[g*3]+r[L*3+1]*r[g*3+1]+r[L*3+2]*r[g*3+2]<.9999995||Math.abs(o[L]-o[g])>2e-4||(h[L]=p,_.push(L))}}}if(_.length===1){for(let S of _)l[S]!==2&&d.push(m(S));continue}let M=new Set(_),y=new Map,b=!1;for(let S of _)for(let T=0;T<3;T++){let w=s[S*3+T],E=s[S*3+(T+1)%3],R=u.get(E*c+w);if(!(R!==void 0&&M.has(R))){if(y.has(w)){b=!0;break}y.set(w,E)}}let A=[];if(!b){let S=new Set;for(let T of y.keys()){if(S.has(T))continue;let w=[],E=T,R=0;for(;!S.has(E)&&R++<1e6;)if(S.add(E),w.push(E),E=y.get(E),E===void 0){b=!0;break}if(b||E!==T){b=!0;break}A.push(w)}}let v=new D(r[g*3],r[g*3+1],r[g*3+2]);if(!b){let S=E=>{let R=new D,L=new D,C=new D;for(let U=0;U<E.length;U++)L.fromBufferAttribute(n,E[U]),C.fromBufferAttribute(n,E[(U+1)%E.length]),R.add(L.clone().cross(C));return R.dot(v)/2},T=A.map(S);if(T.filter(E=>E>0).length!==1)b=!0;else{let E=T.findIndex(L=>L>0),R=[A[E],...A.filter((L,C)=>C!==E)];if(R.some(L=>L.length<3))b=!0;else{d.push({normal:v,loops:R});continue}}}for(let S of _)l[S]!==2&&d.push(m(S))}return d}function Vp(n,e="model"){let t=[],i=0,s=w=>(t.push(`#${++i}=${w};`),i),r=s("APPLICATION_CONTEXT('automotive design')");s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${r})`);let o=s(`PRODUCT_CONTEXT('',#${r},'mechanical')`),a=s(`PRODUCT_DEFINITION_CONTEXT('part definition',#${r},'design')`),l=s("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=s("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=s("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),f=s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07),#${l},'distance_accuracy_value','confusion accuracy')`),h=s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${f}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${l},#${c},#${u}))REPRESENTATION_CONTEXT('Context3D','3D'))`),d=()=>{let w=s("CARTESIAN_POINT('',(0.,0.,0.))"),E=s("DIRECTION('',(0.,0.,1.))"),R=s("DIRECTION('',(1.,0.,0.))");return s(`AXIS2_PLACEMENT_3D('',#${w},#${E},#${R})`)},m=w=>{let E=s(`PRODUCT(${Zi(w)},${Zi(w)},'',(#${o}))`),R=s(`PRODUCT_DEFINITION_FORMATION('','',#${E})`),L=s(`PRODUCT_DEFINITION('design','',#${R},#${a})`),C=s(`PRODUCT_DEFINITION_SHAPE('','',#${L})`);return{p:E,pd:L,pds:C}},x=m(e),g=d(),p=n.map(()=>d()),_=s(`SHAPE_REPRESENTATION(${Zi(e)},(#${g}${p.map(w=>",#"+w).join("")}),#${h})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${x.pds},#${_})`);let M=[],y=[x.p],b=0;n.forEach((w,E)=>{let R=m(w.name);y.push(R.p);let L,C=[];if(w.brep){let U=new Map,O=w.brep(()=>++i,(V,Y)=>U.set(V,Y));for(let[V,Y]of U)t.push(`#${V}=${Y};`);C=O.solids;let k=d(),K=O.kinds.every(V=>V==="MANIFOLD_SOLID_BREP"||V==="BREP_WITH_VOIDS");L=s(`${K?"ADVANCED_BREP_SHAPE_REPRESENTATION":"SHAPE_REPRESENTATION"}(${Zi(w.name)},(${C.map(V=>"#"+V).join(",")},#${k}),#${O.ctx||h})`),A(w,E,R,L,k),b++}else{let U=v(w,R);L=U.rep,C=[U.item]}if(w.color){let U=w.color.replace("#",""),O=parseInt(U.slice(0,2),16)/255,k=parseInt(U.slice(2,4),16)/255,K=parseInt(U.slice(4,6),16)/255,V=s(`COLOUR_RGB('',${hi(O)},${hi(k)},${hi(K)})`),Y=s(`FILL_AREA_STYLE_COLOUR('',#${V})`),ie=s(`FILL_AREA_STYLE('',(#${Y}))`),pe=s(`SURFACE_STYLE_FILL_AREA(#${ie})`),Me=s(`SURFACE_SIDE_STYLE('',(#${pe}))`),Z=s(`SURFACE_STYLE_USAGE(.BOTH.,#${Me})`),Q=s(`PRESENTATION_STYLE_ASSIGNMENT((#${Z}))`);for(let oe of C)M.push(s(`STYLED_ITEM('color',(#${Q}),#${oe})`))}});function A(w,E,R,L,C){s(`SHAPE_DEFINITION_REPRESENTATION(#${R.pds},#${L})`);let U=s(`NEXT_ASSEMBLY_USAGE_OCCURRENCE('${E+1}',${Zi(w.name)},'',#${x.pd},#${R.pd},$)`),O=s(`PRODUCT_DEFINITION_SHAPE('','',#${U})`),k=s(`ITEM_DEFINED_TRANSFORMATION('','',#${C},#${p[E]})`),K=s(`(REPRESENTATION_RELATIONSHIP('','',#${L},#${_})REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION(#${k})SHAPE_REPRESENTATION_RELATIONSHIP())`);s(`CONTEXT_DEPENDENT_SHAPE_REPRESENTATION(#${K},#${O})`)}function v(w,E){let R=n.indexOf(w),L=kp(Dr(w.geometry,1e-4)),C=L.attributes.position,U=L.index,O=U?U.count:C.count,k=new Int32Array(C.count);for(let Q=0;Q<C.count;Q++)k[Q]=s(`CARTESIAN_POINT('',(${hi(C.getX(Q))},${hi(C.getY(Q))},${hi(C.getZ(Q))}))`);let K=[],V=(Q,oe,we)=>{Lr.subVectors(we,Q),Lr.addScaledVector(oe,-Lr.dot(oe)).normalize();let ce=s(`DIRECTION('',(${hi(oe.x)},${hi(oe.y)},${hi(oe.z)}))`),Fe=s(`DIRECTION('',(${hi(Lr.x)},${hi(Lr.y)},${hi(Lr.z)}))`);return s(`PLANE('',#${s(`AXIS2_PLACEMENT_3D('',#${k[Q.i]},#${ce},#${Fe})`)})`)},Y=Q=>{let oe=new D().fromBufferAttribute(C,Q);return oe.i=Q,oe};for(let Q of AA(C,U,O)){let oe=Y(Q.loops[0][0]),we=Y(Q.loops[0][1]),ce=V(oe,Q.normal,we),Fe=Q.loops.map((Mt,Pe)=>{let $e=s(`POLY_LOOP('',(${Mt.map(ct=>"#"+k[ct]).join(",")}))`);return s(`${Pe===0?"FACE_OUTER_BOUND":"FACE_BOUND"}('',#${$e},.T.)`)});K.push(s(`FACE_SURFACE('',(${Fe.map(Mt=>"#"+Mt).join(",")}),#${ce},.T.)`))}let ie=w.closed!==!1,pe;if(ie){let Q=s(`CLOSED_SHELL('',(${K.map(oe=>"#"+oe).join(",")}))`);pe=s(`FACETED_BREP(${Zi(w.name)},#${Q})`)}else{let Q=s(`OPEN_SHELL('',(${K.map(oe=>"#"+oe).join(",")}))`);pe=s(`SHELL_BASED_SURFACE_MODEL(${Zi(w.name)},(#${Q}))`)}let Me=d(),Z=s(ie?`FACETED_BREP_SHAPE_REPRESENTATION(${Zi(w.name)},(#${pe},#${Me}),#${h})`:`MANIFOLD_SURFACE_SHAPE_REPRESENTATION(${Zi(w.name)},(#${pe},#${Me}),#${h})`);return A(w,R,E,Z,Me),{rep:Z,item:pe}}M.length&&s(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${M.map(w=>"#"+w).join(",")}),#${h})`),s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${y.map(w=>"#"+w).join(",")}))`);let S=new Date().toISOString().slice(0,19);return`ISO-10303-21;
HEADER;
FILE_DESCRIPTION((${b===n.length?"'Jannis CAD export (exact B-rep)'":"'Jannis CAD Compiler export (faceted)'"}),'2;1');
FILE_NAME(${Zi(e+".step")},'${S}',(''),(''),'Jannis CAD','Jannis CAD','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;
`}function Gp(n,e={}){let t=e.tol||.01,i=e.max||20,s=_=>Math.round(_*1e3)/1e3,r=Dr(n,t);vl(r,_=>{let M=r.tris[_*3],y=r.tris[_*3+1],b=r.tris[_*3+2];return M!==y&&y!==b&&M!==b&&Dh(r,_)>=1e-6});let o=r.verts,a=_=>[o[_*3],o[_*3+1],o[_*3+2]],l=Bp(r).loops.map(_=>{let M=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0],b=0,A=[0,0,0];return _.forEach((v,S)=>{let T=a(v),w=a(_[(S+1)%_.length]);b+=Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2]);for(let E=0;E<3;E++)A[E]+=T[E]/_.length,M[E]=Math.min(M[E],T[E]),y[E]=Math.max(y[E],T[E])}),{edges:_.length,center_mm:A.map(s),size_mm:y.map((v,S)=>s(v-M[S])),perimeter_mm:s(b)}}).sort((_,M)=>M.perimeter_mm-_.perimeter_mm),c=xx(r),u=new Map;for(let[_,M]of c.und){if(M<=2)continue;let y=Math.floor(_/67108864),b=_%67108864,A=a(y),v=a(b),S=[(A[0]+v[0])/2,(A[1]+v[1])/2,(A[2]+v[2])/2],T=S.map(E=>Math.floor(E)).join(","),w=u.get(T)||{edges:0,faces_at_edge:0,s:[0,0,0]};w.edges++,w.faces_at_edge=Math.max(w.faces_at_edge,M);for(let E=0;E<3;E++)w.s[E]+=S[E];u.set(T,w)}let f=[...u.values()].map(_=>({edges:_.edges,faces_at_edge:_.faces_at_edge,center_mm:_.s.map(M=>s(M/_.edges))})).sort((_,M)=>M.edges-_.edges),{st:h}=Op(r),d=Math.max(...h.map(_=>Math.abs(_.vol6)),0),m=_=>({center_mm:_.min.map((M,y)=>s((M+_.max[y])/2)),size_mm:_.min.map((M,y)=>s(_.max[y]-M))}),x=h.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<d*1e-4).map(_=>({triangles:_.tris,...m(_)})),g=h.filter(_=>_.vol6<0&&_.tris>=4).map(_=>({triangles:_.tris,...m(_)})),p=_=>({total:_.length,items:_.slice(0,i)});return{open_edge_loops:p(l),non_manifold_clusters:p(f),slivers:p(x),inverted_bodies:p(g)}}var vt=(n,e=2)=>n==null||!isFinite(n)?null:+n.toFixed(e),fi=n=>[vt(n.x??n[0]),vt(n.y??n[1]),vt(n.z??n[2])],Uh={"0,0,1":null,"0,0,-1":{axis:"X",deg:180},"0,1,0":{axis:"X",deg:90},"0,-1,0":{axis:"X",deg:-90},"1,0,0":{axis:"Y",deg:-90},"-1,0,0":{axis:"Y",deg:90}};function RA(n,e){if(!n||!n.length)return null;let t=n.map(s=>s.first),i=new Int32Array(e).fill(-1);return n.forEach((s,r)=>{for(let o=s.first;o<=s.last&&o<e;o++)i[o]=r}),{of:i,count:t.length}}function wx(n,e){let t=0,i=new D,s=new D,r=1,o=new D;for(let a of e){let l=n.triArea[a];t+=l,i.x+=n.triCenter[a*3]*l,i.y+=n.triCenter[a*3+1]*l,i.z+=n.triCenter[a*3+2]*l,s.x+=n.triNormal[a*3]*l,s.y+=n.triNormal[a*3+1]*l,s.z+=n.triNormal[a*3+2]*l}t>0&&i.divideScalar(t),s.normalize();for(let a of e)o.set(n.triNormal[a*3],n.triNormal[a*3+1],n.triNormal[a*3+2]),r=Math.min(r,o.dot(s));return{area:t,center:i,normal:s,planar:r>.9995}}function Ex(n,e,t,i){let s=new Map;for(let r of n){let o=t&&t.of[r]>=0?"f"+t.of[r]:"g"+Math.floor(e.triCenter[r*3]/i)+","+Math.floor(e.triCenter[r*3+1]/i)+","+Math.floor(e.triCenter[r*3+2]/i);s.has(o)||s.set(o,[]),s.get(o).push(r)}return s}function Tx(n,e,t){return n[0]!=="f"?{brep_face_index:null,surface:"mesh_region"}:{brep_face_index:+n.slice(1),surface:t.planar?"planar":"curved"}}var CA=/komponent|kaufteil|zukauf|normteil|purchased|component|hardware|elektronik|vendor|referenz/i;function Fh(n){let e=n.some(({p:t})=>(t.path||[]).some(i=>/druck|print/i.test(i)));return new Map(n.map(({p:t})=>{let i=(t.path||[]).join(" / "),s=e?/druck|print/i.test(i):!CA.test(i);return[t,s?"printed":"reference"]}))}function IA(n,e,t,i,s,r){let o=e.facts,a=o.triArea.length,l=RA(n.brepFaces,a),c=e.size,u=Math.max(2,Math.max(c.x,c.y,c.z)/20),f=e.thickness,h=(f.points||[]).filter(S=>S.d<t.minWall),d=Ex(h.map(S=>S.t),o,l,u),m=new Map;for(let S of h)(!m.has(S.t)||m.get(S.t)>S.d)&&m.set(S.t,S.d);let x=[...d].map(([S,T])=>{let w=S[0]==="f"&&l?n.brepFaces[+S.slice(1)]:null,E=w?Array.from({length:w.last-w.first+1},(C,U)=>w.first+U):T,R=wx(o,E),L=T.map(C=>m.get(C)).sort((C,U)=>C-U);return{...Tx(S,l,R),center_mm:fi(R.center),normal:fi(R.normal),face_area_mm2:vt(R.area,1),measured_thickness_mm:{min:vt(L[0]),median:vt(L[Math.floor(L.length/2)])},required_mm:t.minWall,samples:T.length}}).sort((S,T)=>S.measured_thickness_mm.min-T.measured_thickness_mm.min).slice(0,12),g=new D(0,0,1),p=[];for(let S=0;S<a;S++)e.overhangMask&&e.overhangMask[S]&&p.push(S);let _=Ex(p,o,l,u),M=o.box.min.z,y=[..._].map(([S,T])=>{let w=wx(o,T),E=Wn.radToDeg(Math.asin(Math.min(1,Math.max(0,-w.normal.dot(g)))));return{...Tx(S,l,w),center_mm:fi(w.center),normal:fi(w.normal),overhang_area_mm2:vt(w.area,1),overhang_angle_deg:vt(E,0),allowed_deg:t.maxOverhang,height_above_bed_mm:vt(w.center.z-M,1)}}).filter(S=>S.overhang_area_mm2>=1).sort((S,T)=>T.overhang_area_mm2-S.overhang_area_mm2).slice(0,12),b=_l(o,t,s),A=(e.dirs||[]).map(S=>({up_vector:S.up,rotation_to_print:Uh[S.up.join(",")],description:S.name,overhang_mm2:vt(S.over,0),overhang_share:vt(S.over/o.area,3),bed_contact_mm2:vt(S.bed,0)})),v=e.bestOrientation;return{name:n.name,step_path:n.path||[],color:"#"+n.color.getHexString(),verdict:e.level,bbox_mm:{min:fi(o.box.min),max:fi(o.box.max),size:fi(c)},volume_mm3:vt(o.volume,1),surface_mm2:vt(o.area,1),weight_g:vt(b.grams,2),weight_solid_g:vt(b.solid,2),fits_build_volume:e.fits,brep_faces:l?l.count:null,mesh_check:r?{watertight:r.openEdges===0,open_edges:r.openEdges,holes:r.holes,non_manifold_edges:r.nonManifold,flipped_edges:r.flippedEdges,inverted_shells:r.invertedShells,degenerate_triangles:r.degenerate,duplicate_triangles:r.duplicates,shells:r.shells,slivers:r.slivers,note:"Nach Verschwei\xDFen der STEP-Fl\xE4chenn\xE4hte (0,01 mm) gepr\xFCft; reine Tessellierungsn\xE4hte z\xE4hlen nicht als Fehler."}:null,walls:{required_min_mm:t.minWall,p05_mm:vt(f.p05),median_mm:vt(f.p50),min_sample_mm:vt(f.min),samples:f.samples.length,thin_regions:x},overhangs:{share:vt(e.overhangShare,3),allowed_deg:t.maxOverhang,regions:y},bed_contact_mm2:vt(e.bedContact,1),orientation:{current_up:[0,0,1],best:{up_vector:v.up,rotation_to_print:Uh[v.up.join(",")],description:v.name,overhang_share:vt(v.overhangShare,3)},candidates:A},issues:e.issues.map(S=>({code:S.code,level:S.level,text:S.text})),print_rules:e.rules?px(e.rules):null,_bestKey:v.up.join(",")}}function PA(n,e){let t=[],i=n.slice(0,40),s={},r={},o=new Le;for(let a=0;a<i.length;a++)for(let l=a+1;l<i.length;l++){let c=i[a],u=i[l];if(!c.r.facts.box.clone().expandByScalar(1).intersectsBox(u.r.facts.box))continue;let h=c.p.mesh.geometry,d=u.p.mesh.geometry;h.boundsTree||(h.boundsTree=new gs(h,{indirect:!0}));try{if(!h.boundsTree.closestPointToGeometry(d,o,s,r,0,1.5))continue;let x=s.distance;t.push({a:c.p.name,b:u.p.name,min_gap_mm:vt(x,3),point_a_mm:x>1e-4?fi(s.point):null,point_b_mm:x>1e-4?fi(r.point):null})}catch{}e&&e()}return t}var LA=n=>Math.ceil(n/.4-1e-9)*.4;function Rx({results:n,mat:e,printer:t,ruleProfile:i,infill:s,interference:r,appVersion:o,sourceFile:a,designBox:l,compilerResults:c}){let u=Fh(n),f=i||Ir.loose,h=n.map(({p:E,r:R})=>({role:u.get(E),...IA(E,R,e,t,s,c&&c.get(E))})),d=PA(n).filter(E=>{let R=h.find(C=>C.name===E.a),L=h.find(C=>C.name===E.b);return R&&R.role==="printed"||L&&L.role==="printed"}),m=r&&r.overlaps?r.overlaps:[],x=[],g=0,p=E=>x.push({id:"A"+ ++g,...E}),_=5;for(let E of h){if(E.role==="reference"){delete E._bestKey;continue}let R=E.mesh_check;R&&(R.open_edges||R.non_manifold_edges||R.flipped_edges||R.inverted_shells||R.duplicate_triangles)&&p({part:E.name,type:"repair_mesh",priority:R.open_edges?"high":"medium",detail:{open_edges:R.open_edges,holes:R.holes,non_manifold_edges:R.non_manifold_edges,flipped_edges:R.flipped_edges,duplicate_triangles:R.duplicate_triangles,inverted_shells:R.inverted_shells},how:"Im CAD: K\xF6rper schlie\xDFen (Sew/Heal, fehlende Fl\xE4chen erg\xE4nzen). Schnell: Compiler-Reiter \u2192 Reparieren \u2192 STL/3MF."}),E.fits_build_volume||p({part:E.name,type:"split_or_scale",priority:"high",detail:{size_mm:E.bbox_mm.size,build_volume_mm:t.vol}});for(let C of E.walls.thin_regions.slice(0,_))p({part:E.name,type:"thicken_wall",priority:C.measured_thickness_mm.min<e.minWall*.5?"high":"medium",target:{brep_face_index:C.brep_face_index,center_mm:C.center_mm,normal:C.normal},detail:{measured_min_mm:C.measured_thickness_mm.min,target_mm:vt(Math.max(e.minWall,LA(e.minWall)),2)}});for(let C of E.overhangs.regions.slice(0,_))C.overhang_area_mm2<Math.max(5,E.surface_mm2*.005)||p({part:E.name,type:"reduce_overhang",priority:C.overhang_angle_deg>=80&&C.overhang_area_mm2>50?"high":"low",target:{brep_face_index:C.brep_face_index,center_mm:C.center_mm,normal:C.normal},detail:{angle_deg:C.overhang_angle_deg,allowed_deg:C.allowed_deg,area_mm2:C.overhang_area_mm2,height_above_bed_mm:C.height_above_bed_mm},options:["Fase/Schr\xE4ge auf max. "+C.allowed_deg+"\xB0 zur Senkrechten","Bohrungen als Tropfenform","Teil drehen (siehe reorient)","St\xFCtzstruktur im Slicer"]});let L=E.orientation.best;E._bestKey!=="0,0,1"&&L.overhang_share<E.overhangs.share*.6&&E.overhangs.share>.02&&p({part:E.name,type:"reorient",priority:"low",detail:{up_vector:L.up_vector,rotation_to_print:L.rotation_to_print,overhang_share_before:E.overhangs.share,overhang_share_after:L.overhang_share}});for(let C of E.print_rules||[]){if(C.more)continue;let U={brep_face_index:C.brep_face_index,center_mm:C.center_mm,...C.axis?{axis:C.axis}:{}};C.rule==="TEARDROP_HOLE"?p({part:E.name,type:"teardrop_hole",priority:"medium",target:U,detail:{diameter_mm:C.diameter_mm,length_mm:C.length_mm,teardrop_from_mm:C.target_mm},how:"Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, Spitze nach oben (+Z). Unterer Halbkreis und Durchmesser bleiben."}):C.rule==="SMALL_HOLE"?p({part:E.name,type:"enlarge_hole",priority:"medium",target:U,detail:{diameter_mm:C.diameter_mm,target_min_mm:C.target_mm},how:"Bohrung vergr\xF6\xDFern oder als Bohr-Vorlage kleiner lassen und sp\xE4ter aufbohren (bei Passbohrung nachfragen)."}):C.rule==="THIN_PIN"?p({part:E.name,type:"thicken_pin",priority:"medium",target:U,detail:{diameter_mm:C.diameter_mm,target_min_mm:C.target_mm}}):C.rule==="WALL_BELOW_LINE"?p({part:E.name,type:"wall_below_line",priority:"high",target:U,detail:{measured_mm:C.measured_mm,target_mm:C.target_mm,line_width_mm:f.lineWall},how:"Der Slicer l\xE4sst W\xE4nde unter einer Linienbreite weg: auf \u2265 0,9 mm verst\xE4rken oder bewusst entfernen."}):C.rule==="SHARP_INNER_CORNER"&&p({part:E.name,type:"round_inner_corner",priority:"low",target:U,detail:{length_mm:C.length_mm,inner_angle_deg:C.inner_angle_deg,target_radius_mm:C.target_radius_mm},how:"Nur wenn die Ecke Last tr\xE4gt (Schnapphaken, Clip, Steg): Innenradius 0,5\u20131 mm. Sonst lassen."})}E.issues.some(C=>C.code==="SMALL_BED_CONTACT")&&p({part:E.name,type:"improve_bed_contact",priority:"medium",detail:{bed_contact_mm2:E.bed_contact_mm2},options:["flache Auflagefl\xE4che erg\xE4nzen","Brim","andere Ausrichtung"]}),delete E._bestKey}let M=e.tech==="sla"?.1:f.fitMin,y=e.tech==="sla"?.2:f.fitMax;for(let E of d){let R=m.find(L=>L.a===E.a&&L.b===E.b||L.a===E.b&&L.b===E.a);E.status=R?"overlap":E.min_gap_mm<.02?"touching":E.min_gap_mm<M*.9?"too_tight":"ok",R&&(E.overlap_surface_share=vt(R.surfaceShare,3)),E.status!=="ok"&&p({part:E.a+" \u2194 "+E.b,type:"adjust_clearance",priority:E.status==="overlap"?"high":E.status==="too_tight"?"medium":"low",note:E.status==="touching"?"Fl\xE4chen ber\xFChren sich. Bei fest verbundenen Teilen (Kleben, Schrauben) ok; bei Steck- oder Schiebepassung Spiel einplanen.":E.status==="overlap"?"Volumen \xFCberschneiden sich \u2013 im Druck nicht montierbar.":"Spalt kleiner als \xFCbliches Druckspiel.",target:{point_a_mm:E.point_a_mm,point_b_mm:E.point_b_mm},detail:{min_gap_mm:E.min_gap_mm,status:E.status,target_gap_mm:{press_fit:.1,sliding_fit:vt((M+y)/2,2),range:[M,y],loose_fit:vt(y+.1,2)}}})}let b={high:0,medium:1,low:2};x.sort((E,R)=>b[E.priority]-b[R.priority]),x.forEach((E,R)=>{E.id="A"+(R+1)});let A=l,v=0,S=0,T=0;for(let E of h)v+=E.volume_mm3,S+=E.weight_g,T+=E.weight_solid_g;let w=h.some(E=>E.verdict==="bad")?"bad":h.some(E=>E.verdict==="warn")?"warn":"ok";return{schema:"jannis-cad/print-analysis@2",generator:{app:"Jannis CAD",version:o,created:new Date().toISOString()},source_file:a,units:"mm",coordinate_system:"Koordinaten der Quelldatei (unexplodiert, unverschoben). Z = oben = Druckrichtung, Druckbett = kleinstes Z des Teils.",roles:"role = printed (wird gedruckt, alle Pr\xFCfungen) oder reference (Kauf-/Elektronikteil laut STEP-Struktur: nur Passung/Abstand zu den Druckteilen wird bewertet).",face_reference:"brep_face_index = 0-basierter Index der Fl\xE4che im K\xF6rper in TopExp_Explorer-Reihenfolge (OpenCascade, wie occt-import-js / CadQuery shape.Faces()). center_mm + normal identifizieren die Fl\xE4che auch ohne Index.",settings:{material:{id:e.id,name:e.name,density_g_cm3:e.density,technology:e.tech,min_wall_mm:e.minWall,max_overhang_deg:e.maxOverhang},printer:{id:t.id,name:t.name,build_volume_mm:t.vol,technology:t.tech},infill_percent:e.tech==="sla"?100:s,fit_clearance_mm:[M,y],print_rules:e.tech==="fdm"?{profile:f.name,teardrop_from_mm:f.teardrop,min_hole_mm:f.minHole,min_pin_mm:f.minPin,line_wall_mm:f.lineWall,fit_clearance_mm:[f.fitMin,f.fitMax],sharp_corner_min_length_mm:f.cornerLen,not_checked:["Hohlr\xE4ume / unzug\xE4ngliche Br\xFCcken","Schrift/Pr\xE4gung","modellierte Gewinde","Radius zur Platte"],orientation:"wie im Modell, Z = oben"}:null},summary:{verdict:w,overall_size_mm:fi(A.getSize(new D)),overall_bbox_mm:{min:fi(A.min),max:fi(A.max)},parts_analyzed:h.length,parts_printed:h.filter(E=>E.role==="printed").length,parts_reference:h.filter(E=>E.role==="reference").map(E=>E.name),volume_mm3:vt(v,1),weight_g:vt(S,2),weight_solid_g:vt(T,2),actions:{high:x.filter(E=>E.priority==="high").length,medium:x.filter(E=>E.priority==="medium").length,low:x.filter(E=>E.priority==="low").length}},fix_actions:x,clearances:d,parts:h}}var Ax={ok:"gut druckbar",warn:"druckbar mit Einschr\xE4nkungen",bad:"problematisch"},DA={repair_mesh:"Netz reparieren",split_or_scale:"Teilen/Skalieren",thicken_wall:"Wand verst\xE4rken",reduce_overhang:"\xDCberhang entsch\xE4rfen",reorient:"Anders ausrichten",improve_bed_contact:"Auflage verbessern",adjust_clearance:"Spiel anpassen",teardrop_hole:"Loch als Tropfen",enlarge_hole:"Bohrung vergr\xF6\xDFern",thicken_pin:"Stift verst\xE4rken",wall_below_line:"Wand unter einer Linie",round_inner_corner:"Innenecke runden"},Vt=(n,e=1)=>n==null?"\u2013":qe(n,e),Nr=n=>n?`(${n.map(e=>Vt(e,1)).join(", ")})`:"\u2013";function Cx(n){let e=[];if(e.push(`# Druck-Auswertung: ${n.source_file}`),e.push(`${n.generator.app} ${n.generator.version} \xB7 Schema ${n.schema} \xB7 ${n.settings.material.name} auf ${n.settings.printer.name} (${n.settings.printer.build_volume_mm.join(" \xD7 ")} mm) \xB7 Infill ${n.settings.infill_percent} %`),e.push(""),e.push("## Aufgabe f\xFCr Claude"),e.push("Die STEP-Datei liegt bei (sonst bitte anfordern). Arbeite die Liste **Korrekturen** von oben nach unten ab:"),e.push("1. Ordne jede Korrektur der Fl\xE4che im Modell zu: \xFCber `brep_face_index` (Reihenfolge wie CadQuery `shape.Faces()`), sonst \xFCber `center_mm` und `normal`."),e.push("2. Pr\xFCfe, ob die Korrektur konstruktiv sinnvoll ist (Funktion, Passung, Optik). Begr\xFCnde, wenn du eine verwirfst."),e.push("3. \xC4ndere das Modell parametrisch (z. B. CadQuery) mit den Zielwerten aus der Liste und gib eine neue STEP-Datei aus."),e.push("4. Antworte mit einer Tabelle `id | umgesetzt ja/nein | \xC4nderung in mm | Grund` und dem Skript."),e.push("Koordinaten in mm, Z = Druckrichtung, Werte gelten f\xFCr das unexplodierte Modell."),n.settings.print_rules){let t=n.settings.print_rules;e.push(`Druckregeln (Profil ${t.profile}): nur was der Slicer nicht selbst l\xF6st. Gewollte Sichtradien und Funktionsma\xDFe nicht ohne R\xFCckfrage \xE4ndern; \`round_inner_corner\` nur umsetzen, wo die Ecke Last tr\xE4gt. Nach der \xC4nderung: 0 offene Kanten, W\xE4nde \u2265 0,85 mm, nach Booleschen Operationen UnifySameDomain (Toleranz 1e-4).`)}if(e.push(""),e.push(`## Ergebnis: ${Ax[n.summary.verdict]}`),n.summary.parts_reference.length&&e.push(`Referenzteile (nicht gedruckt, nur Passung gepr\xFCft): ${n.summary.parts_reference.join(", ")}`),e.push(`Au\xDFenma\xDFe ${n.summary.overall_size_mm.map(t=>Vt(t)).join(" \xD7 ")} mm \xB7 ${n.summary.parts_analyzed} Teile \xB7 ca. ${Vt(n.summary.weight_g)} g (massiv ${Vt(n.summary.weight_solid_g)} g) \xB7 Korrekturen: ${n.summary.actions.high} hoch, ${n.summary.actions.medium} mittel, ${n.summary.actions.low} niedrig`),e.push(""),e.push("## Korrekturen"),!n.fix_actions.length)e.push("Keine n\xF6tig.");else{e.push("| id | Prio | Teil | Was | Wo (Fl\xE4che, Punkt mm) | Ist \u2192 Soll |"),e.push("|---|---|---|---|---|---|");for(let t of n.fix_actions){let i=t.target||{},s=i.brep_face_index!==void 0&&i.brep_face_index!==null?`F${[].concat(i.brep_face_index).join("/")} ${Nr(i.center_mm)}`:i.center_mm?Nr(i.center_mm):i.point_a_mm?Nr(i.point_a_mm):"\u2013",r=t.detail||{},o="";t.type==="thicken_wall"?o=`${Vt(r.measured_min_mm,2)} \u2192 \u2265 ${Vt(r.target_mm,1)} mm`:t.type==="reduce_overhang"?o=`${r.angle_deg}\xB0 (${Vt(r.area_mm2,0)} mm\xB2) \u2192 \u2264 ${r.allowed_deg}\xB0`:t.type==="adjust_clearance"?o=`${r.status==="overlap"?"\xDCberschneidung":r.status==="touching"?"ber\xFChren sich":Vt(r.min_gap_mm,2)+" mm"} \u2192 ${Vt(r.target_gap_mm.sliding_fit,1)} mm Spiel`:t.type==="reorient"?o=`${r.rotation_to_print?"drehen "+r.rotation_to_print.axis+" "+r.rotation_to_print.deg+"\xB0":""}: \xDCberhang ${Math.round(r.overhang_share_before*100)} % \u2192 ${Math.round(r.overhang_share_after*100)} %`:t.type==="repair_mesh"?o=[r.open_edges&&`${r.open_edges} offene Kanten`,r.non_manifold_edges&&`${r.non_manifold_edges} nicht-mannigfaltig`,r.flipped_edges&&`${r.flipped_edges} gedrehte Kanten`,r.duplicate_triangles&&`${r.duplicate_triangles} doppelte Dreiecke`,r.inverted_shells&&"Normalen innen"].filter(Boolean).join(", "):t.type==="split_or_scale"?o=`${r.size_mm.map(a=>Vt(a)).join("\xD7")} > ${r.build_volume_mm.join("\xD7")}`:t.type==="teardrop_hole"?o=`\xD8 ${Vt(r.diameter_mm,1)} waagrecht \u2192 Tropfen/Raute`:t.type==="enlarge_hole"||t.type==="thicken_pin"?o=`\xD8 ${Vt(r.diameter_mm,2)} \u2192 \u2265 ${Vt(r.target_min_mm,1)} mm`:t.type==="wall_below_line"?o=`${Vt(r.measured_mm,2)} \u2192 \u2265 ${Vt(r.target_mm,1)} mm`:t.type==="round_inner_corner"?o=`${Vt(r.length_mm,0)} mm, ${r.inner_angle_deg}\xB0 \u2192 R 0,5\u20131 (falls tragend)`:t.type==="improve_bed_contact"&&(o=`${Vt(r.bed_contact_mm2,0)} mm\xB2 Auflage`),e.push(`| ${t.id} | ${t.priority} | ${t.part} | ${DA[t.type]||t.type} | ${s} | ${o} |`)}}e.push(""),e.push("## Teile");for(let t of n.parts)if(t.role!=="reference"){e.push(`### ${t.name} \u2013 ${Ax[t.verdict]}`),e.push(`- Pfad: ${t.step_path.join(" / ")||"\u2013"} \xB7 ${t.brep_faces??"\u2013"} B-rep-Fl\xE4chen \xB7 Box ${Nr(t.bbox_mm.min)} \u2013 ${Nr(t.bbox_mm.max)}, Gr\xF6\xDFe ${t.bbox_mm.size.map(i=>Vt(i)).join(" \xD7 ")} mm`),e.push(`- ${Vt(t.weight_g)} g \xB7 Wand p05 ${Vt(t.walls.p05_mm,2)} mm / Median ${Vt(t.walls.median_mm,2)} mm (Soll \u2265 ${Vt(t.walls.required_min_mm,1)}) \xB7 \xDCberhang ${Math.round(t.overhangs.share*100)} % \xB7 Auflage ${Vt(t.bed_contact_mm2,0)} mm\xB2`),t.mesh_check&&e.push(`- Netz: ${t.mesh_check.watertight?"wasserdicht":`${t.mesh_check.open_edges} offene Kanten in ${t.mesh_check.holes} L\xF6chern`}, ${t.mesh_check.non_manifold_edges} nicht-mannigfaltige Kanten, ${t.mesh_check.shells} K\xF6rper`);for(let i of t.issues)i.level!=="ok"&&e.push(`- [${i.level}] ${i.text}`);for(let i of t.print_rules||[])e.push(`- [Regel${i.level==="ok"?", Hinweis":""}] ${i.text}${i.center_mm?` bei ${Nr(i.center_mm)}`:""}`)}if(n.clearances.length){e.push(""),e.push("## Abst\xE4nde zwischen Teilen (unter 1,5 mm)");for(let t of n.clearances)e.push(`- ${t.a} \u2194 ${t.b}: ${Vt(t.min_gap_mm,2)} mm bei ${Nr(t.point_a_mm)} \u2013 ${t.status}`)}return e.push(""),e.push("## Maschinenlesbare Daten"),e.push("```json"),e.push(JSON.stringify(n)),e.push("```"),e.join(`
`)}var NA=new Set(["MANIFOLD_SOLID_BREP","BREP_WITH_VOIDS","FACETED_BREP","SHELL_BASED_SURFACE_MODEL"]),Px=/('(?:[^']|'')*')|#(\d+)/g;function UA(n){let e=new Map,t=n.indexOf("DATA;");if(t<0)return e;let i=t+5,s=n.length;for(;i<s;){let r=n.indexOf("#",i);if(r<0)break;let o=n.indexOf("=",r);if(o<0)break;let a=+n.slice(r+1,o).trim(),l=o+1,c=!1;for(;l<s;l++){let f=n.charCodeAt(l);if(f===39)c=!c;else if(f===59&&!c)break}let u=n.slice(o+1,l).trim();if(i=l+1,!!Number.isFinite(a)){if(u.startsWith("("))e.set(a,{type:"COMPLEX",args:u});else{let f=u.indexOf("(");e.set(a,{type:u.slice(0,f).trim().toUpperCase(),args:u.slice(f+1,u.lastIndexOf(")"))})}if(n.startsWith("ENDSEC",FA(n,i)))break}}return e}function FA(n,e){for(;e<n.length&&/\s/.test(n[e]);)e++;return e}function Ot(n){let e=[],t=0,i=!1,s="";for(let r=0;r<n.length;r++){let o=n[r];if(o==="'"&&(i=!i),!i){if(o==="(")t++;else if(o===")")t--;else if(o===","&&t===0){e.push(s.trim()),s="";continue}}s+=o}return(s.trim()!==""||e.length)&&e.push(s.trim()),e}var St=n=>n&&n[0]==="#"?+n.slice(1):null,wl=n=>{let e=[];return n.replace(Px,(t,i,s)=>(s&&e.push(+s),t)),e},Ix=n=>n&&n[0]==="'"?n.slice(1,-1).replace(/''/g,"'"):"",bl=n=>n.replace(/[()]/g,"").split(",").map(e=>parseFloat(e));function Wp(n){let e=[],t=1,i=n;for(;t<i.length-1;){for(;t<i.length&&/\s/.test(i[t]);)t++;let s=i.indexOf("(",t);if(s<0)break;let r=i.slice(t,s).trim().toUpperCase(),o=0,a=!1,l=s;for(;l<i.length;l++){let c=i[l];if(c==="'")a=!a;else if(!a){if(c==="(")o++;else if(c===")"&&(o--,o===0))break}}e.push({type:r,args:i.slice(s+1,l)}),t=l+1}return e}function Lx(n){let e=UA(n);if(!e.size)return null;let t=S=>e.get(S),i=S=>{let T=t(S);if(!T||T.type!=="AXIS2_PLACEMENT_3D")return new Le;let w=Ot(T.args),E=bl(Ot(t(St(w[1])).args)[1]),R=St(w[2])?bl(Ot(t(St(w[2])).args)[1]):[0,0,1],L=St(w[3])?bl(Ot(t(St(w[3])).args)[1]):[1,0,0],C=new D(...R).normalize(),U=new D(...L);U.addScaledVector(C,-U.dot(C)).normalize();let O=new D().crossVectors(C,U);return new Le().makeBasis(U,O,C).setPosition(E[0],E[1],E[2])},s=S=>{let T=t(S);if(!T)return null;if(T.type==="ITEM_DEFINED_TRANSFORMATION"){let w=Ot(T.args);return i(St(w[3])).multiply(i(St(w[2])).invert())}return null},r=new Map,o=new Map,a=new Map,l=new Map,c=new Map,u=new Map,f=new Map,h=new Map,d=(S,T,w)=>{f.has(S)||f.set(S,[]),f.get(S).push({rep:T,T:w})},m=(S,T)=>{for(let[w,E]of[[S,T],[T,S]])h.has(w)||h.set(w,[]),h.get(w).push(E)},x=0;for(let[S,T]of e){let w=T.type;if(w==="PRODUCT_DEFINITION"){let E=Ot(T.args),R=t(St(E[2])),L=R&&t(St(Ot(R.args)[2]));if(L){let C=Ot(L.args);l.set(S,Ix(C[1])||Ix(C[0]))}}else if(w==="PRODUCT_DEFINITION_SHAPE")c.set(S,St(Ot(T.args)[2]));else if(w==="NEXT_ASSEMBLY_USAGE_OCCURRENCE"){let E=Ot(T.args);u.set(St(E[4]),St(E[3]))}else if(/SHAPE_REPRESENTATION$|^SHAPE_REPRESENTATION$/.test(w)&&w!=="CONTEXT_DEPENDENT_SHAPE_REPRESENTATION"&&w!=="SHAPE_DEFINITION_REPRESENTATION"){let E=Ot(T.args);r.set(S,wl(E[1])),o.set(S,St(E[2]))}else if(w==="SHAPE_REPRESENTATION_RELATIONSHIP"||w==="REPRESENTATION_RELATIONSHIP"){let E=Ot(T.args);m(St(E[2]),St(E[3]))}else if(w==="COMPLEX"){let E=Wp(T.args),R=E.find(C=>C.type==="REPRESENTATION_RELATIONSHIP"),L=E.find(C=>C.type==="REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");if(R&&L){let C=Ot(R.args),U=s(St(Ot(L.args)[0]));if(!U){x++;continue}d(St(C[3]),St(C[2]),U)}else if(R){let C=Ot(R.args);m(St(C[2]),St(C[3]))}else if(E.some(C=>/SHAPE_REPRESENTATION$/.test(C.type))){let C=E.find(O=>O.type==="REPRESENTATION")||E.find(O=>/SHAPE_REPRESENTATION$/.test(O.type)),U=Ot(C.args);U.length>=3&&(r.set(S,wl(U[1])),o.set(S,St(U[2])))}}}let g=new Set(u.keys()),p=[];for(let[,S]of e){if(S.type!=="SHAPE_DEFINITION_REPRESENTATION")continue;let T=Ot(S.args),w=c.get(St(T[0])),E=St(T[1]);w==null||!l.has(w)||(a.set(E,l.get(w)),g.has(w)||p.push(E))}let _=[],M=(S,T,w,E)=>{if(E.has(S))return;E=new Set(E),E.add(S);let R=a.get(S)||w,L=[];for(let C of r.get(S)||[]){let U=t(C);if(U){if(NA.has(U.type))L.push(C);else if(U.type==="MAPPED_ITEM"){let O=Ot(U.args),k=t(St(O[1]));if(!k)continue;let K=Ot(k.args),V=i(St(O[2])).multiply(i(St(K[0])).invert());M(St(K[1]),T.clone().multiply(V),R,E)}}}L.length&&_.push({name:R,solids:L,T:T.clone(),ctx:o.get(S)});for(let C of h.get(S)||[])M(C,T,R,E);for(let C of f.get(S)||[])M(C.rep,T.clone().multiply(C.T),R,E)};for(let S of p)M(S,new Le,a.get(S)||"",new Set);let y=new Map;for(let S of _){let T=S.solids.join(",")+"|"+S.T.elements.map(w=>w.toFixed(6)).join(",");y.has(T)||y.set(T,S)}let b=[...y.values()];if(!b.length)return null;let A=new Set(b.map(S=>OA(e,S.ctx)));if(A.size!==1||A.has(null))return null;let v=[...A][0];for(let S of b)S.box=Ux(e,S.solids,S.T,v);return{E:e,instances:b,scale:v,unsupported:x}}function OA(n,e){let t=n.get(e);if(!t)return null;let i=[];if(t.type==="COMPLEX"){let s=Wp(t.args).find(r=>r.type==="GLOBAL_UNIT_ASSIGNED_CONTEXT");s&&i.push(...wl(s.args))}for(let s of i){let r=Dx(n,s,0);if(r)return r}return null}var BA={$:1e3,".MILLI.":1,".CENTI.":10,".DECI.":100,".KILO.":1e6,".MICRO.":.001};function Dx(n,e,t){let i=n.get(e);if(!i||t>4||i.type!=="COMPLEX")return null;let s=Wp(i.args);if(!s.some(a=>a.type==="LENGTH_UNIT"))return null;let r=s.find(a=>a.type==="SI_UNIT");if(r){let a=Ot(r.args);return/METRE/.test(a[1]||"")?BA[a[0]]??null:null}let o=s.find(a=>a.type==="CONVERSION_BASED_UNIT");if(o){let a=n.get(St(Ot(o.args)[1]));if(!a)return null;let l=Ot(a.args),c=parseFloat(l[0].replace(/^[A-Z_]+\(|\)$/g,"")),u=Dx(n,St(l[1]),t+1);return u&&c?c*u:null}return null}function Nx(n,e){let t=new Set,i=[...e];for(;i.length;){let s=i.pop();if(t.has(s))continue;let r=n.get(s);if(r){t.add(s);for(let o of wl(r.args))t.has(o)||i.push(o)}}return t}function Ux(n,e,t,i){let s=new dt,r=new D,o=Nx(n,e),a=!1,l=c=>{let u=n.get(c);if(!u||u.type!=="CARTESIAN_POINT")return;let f=bl(Ot(u.args)[1]);f.length===3&&(s.expandByPoint(r.set(f[0],f[1],f[2]).applyMatrix4(t).multiplyScalar(i)),a=!0)};for(let c of o){let u=n.get(c);u.type==="VERTEX_POINT"?l(St(Ot(u.args)[1])):u.type==="POLY_LOOP"&&wl(u.args).forEach(l)}if(!a)for(let c of o)l(c);return s}function Fx(n,e,t,i){let s=t.getSize(new D),r=t.getCenter(new D),o=.02*s.length()+.3,a=h=>h.getCenter(new D).distanceTo(r)+h.getSize(new D).distanceTo(s),l=null,c=1/0,u=(h,d)=>{let m=h.solids.join(",")+"|"+h.T.elements.join(",");if(i.has(m))return;let x=a(h.box)-(d?.001:0);x<c&&(c=x,l={...h,key:m})},f=t.clone().expandByScalar(o);for(let h of n.instances)h.name===e&&f.containsBox(h.box)&&u(h,!0);if(l)c=Math.min(c,0);else for(let h of n.instances)u(h,h.name===e);if(!(c<=o)){for(let h of n.instances)if(h.solids.length>1)for(let d of h.solids)h.single||(h.single=new Map),h.single.has(d)||h.single.set(d,{name:h.name,solids:[d],T:h.T,ctx:h.ctx,box:Ux(n.E,[d],h.T,n.scale)}),u(h.single.get(d),h.name===e)}return!(c<=o)||l.T.determinant()<0?null:(i.add(l.key),l)}function Ox(n,e,t){return(i,s)=>{let{E:r,scale:o}=n,a=new Le().makeScale(o,o,o),c=new Le().makeScale(1/o,1/o,1/o).clone().multiply(t).multiply(a).multiply(e.T),u=new ze().setFromMatrix4(c),f=Nx(r,o===1?e.solids:e.solids.concat([e.ctx])),h=new Map;for(let g of f)h.set(g,i());let d=new D,m=g=>{if(Math.abs(g)<1e-12)return"0.";let p=(+g.toPrecision(15)).toString().replace("e","E");return p.includes(".")||(p=p.includes("E")?p.replace("E",".E"):p+"."),p};for(let g of f){let p=r.get(g),_=p.args;if(p.type==="CARTESIAN_POINT"||p.type==="DIRECTION"){let M=Ot(_),y=bl(M[1]);y.length===3&&(d.set(y[0],y[1],y[2]),p.type==="CARTESIAN_POINT"?d.applyMatrix4(c):d.applyMatrix3(u).normalize(),_=`${M[0]},(${m(d.x)},${m(d.y)},${m(d.z)})`)}_=_.replace(Px,(M,y,b)=>y||"#"+h.get(+b)),s(h.get(g),p.type==="COMPLEX"?_:`${p.type}(${_})`)}let x=e.solids.map(g=>r.get(g).type);return{solids:e.solids.map(g=>h.get(g)),ctx:o===1?null:h.get(e.ctx),kinds:x}}}var F=n=>document.querySelector(n),ry=[],kA=F("#viewport"),Gt=new Fu({antialias:!0,powerPreference:"high-performance"});Gt.setPixelRatio(Math.min(window.devicePixelRatio,2));Gt.setSize(window.innerWidth,window.innerHeight);Gt.localClippingEnabled=!0;kA.appendChild(Gt.domElement);var wn=new ga;wn.background=new Be(1777446);tn.DEFAULT_UP.set(0,0,1);var Lt=new On(40,window.innerWidth/window.innerHeight,.1,1e5);Lt.up.set(0,0,1);var it=new fr(-1,1,1,-1,-1e5,1e5);it.up.set(0,0,1);var ht=Lt;Lt.position.set(150,-200,120);wn.add(new Ca(16777215,4477030,1.6));var em=new Pa(16777215,1.6);em.position.set(.4,.6,1);Lt.add(em.clone());it.add(em.clone());wn.add(Lt);wn.add(it);var Dt=oy(ht);function oy(n,e){let t=new Hu(n,Gt.domElement);return t.enableDamping=!0,t.dampingFactor=.12,t.rotateSpeed=.9,t.zoomSpeed=1.1,t.screenSpacePanning=!0,t.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},e&&t.target.copy(e),t.addEventListener("change",At),t.addEventListener("end",()=>{typeof Pi<"u"&&Pi&&Zs&&(F("#sl-zoom").value=Math.round(Math.log(Py()/100)/Math.log(4)*100))}),t}var zh=new Fi;wn.add(zh);var wt=null,Fr=new Fi;wn.add(Fr);var Zp=!0;function At(){Zp=!0}var ay=new Da;function ly(){requestAnimationFrame(ly);let n=Math.min(ay.getDelta(),.1);if(typeof er<"u"&&er)return;Dt.autoRotate&&(Al+=2*Math.PI/60*Dt.autoRotateSpeed*n,qs+=n,vy()&&Br());let e=Dt.update(n);(Zp||e)&&(Zp=!1,lR(),Gt.render(wn,ht))}ly();window.addEventListener("resize",()=>{Gt.setSize(window.innerWidth,window.innerHeight),Lt.aspect=window.innerWidth/window.innerHeight,Lt.updateProjectionMatrix(),Nl(),Kh()});var W={parts:[],modelBox:new dt,modelCenter:new D,modelSize:1,selected:null,edges:!0,xray:!1,explode:0,section:{on:!1,axis:"z",t:.5,flip:!1},measuring:!1,measurePts:[]},Il=new en(new D(0,0,-1),0),Yo=null,zA=0,El=new Map;function HA(){return Yo||(Yo=new Worker("worker.js"),Yo.onmessage=n=>{let e=El.get(n.data.id);e&&(El.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data.result))},Yo.onerror=n=>{for(let e of El.values())e.reject(new Error("Worker: "+(n.message||"Fehler")));El.clear(),Yo=null}),Yo}var $p=null;function VA(){return $p||($p=new Promise((n,e)=>{let t=document.createElement("script");t.src="occt-import-js.js",t.onload=()=>window.occtimportjs({locateFile:i=>i}).then(n,e),t.onerror=()=>e(new Error("OpenCascade konnte nicht geladen werden")),document.head.appendChild(t)})),$p}var Bx=!1;async function cy(n,e,t){let i=e.slice(0);if(!Bx)try{return await GA(n,e,t)}catch(a){if(!/Worker/.test(a.message))throw a;Bx=!0}let s=await VA(),r=t==="fine"?5e-4:t==="coarse"?.004:.0015,o=s.ReadFile(n,new Uint8Array(i),{linearUnit:"millimeter",linearDeflectionType:"bounding_box_ratio",linearDeflection:r,angularDeflection:t==="fine"?.2:.5});if(!o||!o.success)throw new Error("Datei konnte nicht gelesen werden.");for(let a of o.meshes)a.attributes.position.array=new Float32Array(a.attributes.position.array),a.attributes.normal&&(a.attributes.normal.array=new Float32Array(a.attributes.normal.array)),a.index.array=new Uint32Array(a.index.array);return o}function GA(n,e,t){return new Promise((i,s)=>{let r=++zA;El.set(r,{resolve:i,reject:s}),HA().postMessage({id:r,format:n,buffer:e,quality:t},[e])})}function WA(n,e){let t=(n.split(".").pop()||"").toLowerCase();if(t==="step"||t==="stp")return"step";if(t==="iges"||t==="igs")return"iges";if(t==="brep"||t==="brp")return"brep";if(t==="stl")return"stl";let i=new TextDecoder().decode(e.slice(0,400));return i.includes("ISO-10303-21")?"step":i.includes("DBRep_DrawableShape")||i.includes("CASCADE Topology")?"brep":/^.{72}S\s*\d+\s*$/m.test(i)?"iges":/^\s*solid/.test(i)||e.length>84?"stl":null}async function qh(n,e,t){let i=t&&t.url?null:e.slice(0),s=new Uint8Array(e),r=WA(n,s);if(!r){st("Unbekanntes Dateiformat");return}Nn(),Li(`Lade ${n} \u2026`);let o=performance.now();try{let a;if(ys=null,r==="stl"){let c=new Vu().parse(e);a=[{name:n.replace(/\.[^.]+$/,""),geometry:c,color:null,faceColors:null}]}else{jh(`OpenCascade liest ${r.toUpperCase()} \u2026`);let c=F("#sel-quality").value,u=r==="step"&&new TextDecoder().decode(new Uint8Array(e,0,Math.min(800,e.byteLength))).includes("Jannis CAD Compiler export"),f=r==="step"?new TextDecoder().decode(s):null,h=await cy(r,e,c);a=uy(h,u),ys=f?{text:f,brep:void 0}:null}if(!a.length)throw new Error("Keine Geometrie in der Datei gefunden.");$A(a),F("#file-name").textContent=n,bs(),F("#empty-state").hidden=!0,document.body.classList.remove("no-model"),Xs=!1,Kp=50,setTimeout(()=>af(),0),window.__applyChosenBg&&window.__applyChosenBg(),IR(n,i,t&&t.url?t.url:null);let l=((performance.now()-o)/1e3).toFixed(1);st(`${a.length} ${a.length===1?"Teil":"Teile"} geladen (${l} s)`),hR(n),zn=n,TR(),na()}catch(a){console.error(a),st("Fehler: "+a.message,4e3)}finally{ws()}}function uy(n,e=!1){let t=[],i=(s,r,o)=>{let a=s.name||"";if(e&&(s.meshes||[]).length){let l=[],c=[],u=0,f=null;for(let d of s.meshes){let m=n.meshes[d],x=new Ct;x.setAttribute("position",new ot(m.attributes.position.array,3)),x.setIndex(new ot(m.index.array,1)),l.push(x),f=f||m.color||null;for(let g of m.brep_faces||[])c.push({first:g.first+u,last:g.last+u,color:null});u+=m.index.array.length/3}let h=l.length===1?l[0]:zd(l);t.push({name:a||r||`Teil ${t.length+1}`,path:o,geometry:Hp(h,c),color:f,faceColors:null,brepFaces:c})}for(let l of e?[]:s.meshes||[]){let c=n.meshes[l],u=new Ct;u.setAttribute("position",new ot(c.attributes.position.array,3)),c.attributes.normal&&u.setAttribute("normal",new ot(c.attributes.normal.array,3)),u.setIndex(new ot(c.index.array,1)),c.attributes.normal||u.computeVertexNormals(),t.push({name:c.name||a||r||`Teil ${t.length+1}`,path:o,geometry:u,color:c.color||null,faceColors:c.brep_faces&&c.brep_faces.some(f=>f.color)?c.brep_faces:null,brepFaces:c.brep_faces||null})}for(let l of s.children||[])i(l,l.name||r,l.name?o.concat([l.name]):o)};return i(n.root,n.root.name,n.root.name?[n.root.name]:[]),t}var kx=[9413567,13215339,8369050,11898815,12554127,9420735,10724259];function zx(n){return new Ea({color:n,metalness:.05,roughness:.55,side:fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function $A(n){hy(),n.forEach((e,t)=>{let i=e.color?new Be(e.color[0],e.color[1],e.color[2]):new Be(kx[t%kx.length]),s=zx(i),r=e.geometry;if(e.faceColors){let l=[s],c=new Map;for(let u of e.faceColors){let f=0;if(u.color){let h=u.color.join(",");c.has(h)||(c.set(h,l.length),l.push(zx(new Be(u.color[0],u.color[1],u.color[2])))),f=c.get(h)}r.addGroup(u.first*3,(u.last-u.first+1)*3,f)}s=l}r.computeBoundingBox();let o=new Vn(r,s);o.userData.partIndex=t,zh.add(o);let a=r.boundingBox.getCenter(new D);W.parts.push({id:"p"+t,path:e.path||[],mesh:o,name:e.name,color:i.clone(),origColor:i.clone(),visible:!0,transparent:!1,center:a,edges:null,brepFaces:e.brepFaces||null})}),W.modelBox.setFromObject(zh),W.modelBox.getCenter(W.modelCenter),W.modelSize=Math.max(W.modelBox.getSize(new D).length(),.001),qA(),KA(),Dl(),ta(),ni(),Gr(),im("iso"),W.edges&&Yh()}function XA(n){let e=Math.max(n,.001)/20,t=Math.pow(10,Math.floor(Math.log10(e)));for(let i of[1,2,5,10])if(i*t>=e*.999)return i*t;return 10*t}function qA(){let n=W.modelBox.getSize(new D),e=Math.max(n.x,n.y),t=XA(e),i=Math.max(2,Math.ceil(e*2/t/2)*2);wt=new Na(i*t,i,3818064,2764858),wt.rotation.x=Math.PI/2,wt.position.set(W.modelCenter.x,W.modelCenter.y,W.modelBox.min.z-.01),wt.visible=F("#tg-grid").checked,document.body.classList.contains("light-bg")&&(wt.material.color=new Be(13883615)),wn.add(wt);let s=`${t.toLocaleString("de-DE")} mm`;F("#grid-step").textContent=`(${s})`,F("#grid-badge").textContent=`Raster ${s}`,Ll()}function Ll(){F("#grid-badge").hidden=!(wt&&wt.visible)}function hy(){try{vs.length=0,di="rep"}catch{}Dn(null),om();for(let n of W.parts)n.mesh.geometry.dispose(),(Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]).forEach(e=>e.dispose()),n.edges&&(n.edges.geometry.dispose(),n.edges.material.dispose()),n.origGeometry&&n.origGeometry!==n.mesh.geometry&&n.origGeometry.dispose(),n.repGeometry&&n.repGeometry!==n.mesh.geometry&&n.repGeometry.dispose();zh.clear(),W.parts=[],dR.clear(),wt&&(wn.remove(wt),wt.geometry.dispose(),wt=null),F("#grid-step").textContent="",Ll(),F("#sl-explode2").value=0,W.explode=0,W.tree=null,W.units=[]}var Hx=0;function Yh(){let n=++Hx,e=0,t=()=>{if(n!==Hx)return;let i=performance.now()+25;for(;e<W.parts.length&&performance.now()<i;){let s=W.parts[e++];if(!s.edges){let r=new Ma(s.mesh.geometry,28),o=new Oi({color:1053722,transparent:!0,opacity:.75});s.edges=new Ns(r,o),s.edges.raycast=()=>{},s.mesh.add(s.edges),Ci(s)}s.edges.visible=W.edges}At(),e<W.parts.length&&setTimeout(t,0)};t()}function fy(n){return Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]}function Ci(n){let e=W.section.on?[Il]:[],t=W.xray||n.transparent;for(let i of fy(n))i.transparent=t,i.opacity=t?.28:1,i.depthWrite=!t,i.emissive.setHex(Tl.has(n)?2056104:0),i.clippingPlanes=e,i.needsUpdate=!0;n.edges&&(n.edges.material.clippingPlanes=e,n.edges.material.color.setHex(Tl.has(n)?5088255:1053722),n.edges.visible=W.edges,n.edges.material.opacity=t?.3:.75),n.mesh.visible=n.visible,n.mesh.renderOrder=t?1:0}function Dl(){W.parts.forEach(Ci),At()}var Tl=new Set;function Ii(n){return n?n.mesh?[n]:n.all:[]}function Dn(n){let e=[...Tl];W.selected=n,Tl=new Set(Ii(n));for(let t of e)Ci(t);for(let t of Tl)Ci(t);F("#selection-chip").hidden=!n||W.measuring,n&&(F("#selection-name").textContent=n.mesh?n.name:`${n.name} (${n.all.length} Teile)`),Zh(),document.querySelectorAll("#parts-list [data-key]").forEach(t=>t.classList.toggle("sel",!!n&&t.dataset.key===n.id)),At()}function dy(n){if(!n||!W.units)return[];if(W.units.includes(n))return[n];let e=new Set(Ii(n));return W.units.filter(t=>Ii(t).every(i=>e.has(i)))}function Zh(){let n=document.getElementById("sel-move");if(!n)return;let e=dy(W.selected),t=e.length>0&&e.every(i=>i.animate&&i.explodeMode!=="fixed");n.textContent=t?"Bewegung: an":"Bewegung: aus",n.classList.toggle("on",t)}function ea(n){let e=new dt;for(let t of n)e.expandByObject(t.mesh);return e}var py=0;function Xp(n,e){return{id:"n"+ ++py,name:n,parent:e,children:[],parts:[],all:[],open:!1,explodeMode:"auto"}}function YA(n){return(n||"").trim().split(/\s+/)[0].toLowerCase()}function ZA(n){let e=n.map(i=>i.trim().split(/\s+/)),t=[];for(let i=0;i<e[0].length&&e.every(s=>s[i]===e[0][i]);i++)t.push(e[0][i]);return t.join(" ")||n[0]}function KA(){py=0;let n=Xp("",null);for(let r of W.parts){let o=n;for(let a of r.path){let l=o.children.find(c=>c.name===a);l||(l=Xp(a,o),o.children.push(l)),o=l}o.parts.push(r)}let e=r=>{r.children.forEach(e);let o=[];for(let a of r.children)!a.children.length&&a.parts.length===1?r.parts.push(a.parts[0]):o.push(a);r.children=o};e(n);let t=r=>{if(r.children.forEach(t),r.parts.length<3)return;let o=new Map;for(let l of r.parts){let c=YA(l.name);o.has(c)||o.set(c,[]),o.get(c).push(l)}if(o.size===1&&!r.children.length)return;let a=[];for(let l of o.values())if(l.length>=2){let c=Xp(ZA(l.map(u=>u.name)),r);c.parts=l,c.prefix=!0,r.children.push(c)}else a.push(l[0]);r.parts=a};for(t(n);!n.parts.length&&n.children.length===1;)n=n.children[0];n.parent=null;let i=r=>{r.all=r.parts.slice();for(let o of r.children)o.parent=r===n?null:r,i(o),r.all.push(...o.all)};i(n),W.tree=n;for(let r of W.parts)r.center=r.mesh.geometry.boundingBox.getCenter(new D);let s=r=>{let o=r!==n&&!r.children.length&&r.parts.every(a=>a.name===r.name);if(r.prefix||o){r.isUnit=!0,r.center=ea(r.all).getCenter(new D);return}r.children.forEach(s)};s(n),tm()}function tm(){W.units=[];let n=e=>{if(e.isUnit){if(e.split)for(let t of e.all)t.unit=t,t.explodeMode||(t.explodeMode=e.explodeMode||"auto"),t.animate===void 0&&(t.animate=!!e.animate),W.units.push(t);else W.units.push(e),e.all.forEach(t=>t.unit=e);return}for(let t of e.parts)t.unit=t,t.explodeMode=t.explodeMode||"auto",W.units.push(t);e.children.forEach(n)};n(W.tree)}function my(){let n=[],e=t=>{n.push(t),t.children.forEach(e)};return W.tree&&e(W.tree),n}function JA(n){let e=[],t=n.mesh?jA(n):n.parent;for(;t&&t!==W.tree;)e.push(t),t=t.parent;return e}function jA(n){let e=t=>{if(t.parts.includes(n))return t;for(let i of t.children){let s=e(i);if(s)return s}return null};return e(W.tree)}var Vx=[["#4da3ff","Hellblau"],["#2f6fd6","Blau"],["#8fa3bf","Graublau"],["#2bb673","Gr\xFCn"],["#7fb39a","Mint"],["#f2c94c","Gelb"],["#c9a66b","Sand"],["#f2994a","Orange"],["#eb5757","Rot"],["#bf8f8f","Altrosa"],["#b58fbf","Flieder"],["#9b51e0","Lila"],["#f5f5f5","Wei\xDF"],["#a3a3a3","Grau"],["#4f4f4f","Anthrazit"],["#1c1c1c","Schwarz"]];function QA(n){let e=[...new Set(n.map(o=>"#"+o.color.getHexString()))],i=n.every(o=>o.color.equals(o.origColor))?"orig":e.length===1?e[0]:"mixed",s=Vx.some(([o])=>o===i);return{html:['<option value="orig">Original aus Datei</option>'].concat(i==="mixed"?['<option value="mixed">Gemischt</option>']:[]).concat(Vx.map(([o,a])=>`<option value="${o}">${a}</option>`)).concat(i.startsWith("#")&&!s?[`<option value="${i}">Eigene (${i})</option>`]:[]).concat(['<option value="custom">Eigene Farbe \u2026</option>']).join(""),cur:i,swatch:e.length===1?e[0]:null}}function Gx(n,e){for(let t of n)lm(t,e==="orig"?"#"+t.origColor.getHexString():e);fR()}function eR(n,e,t){let i=QA(t),s=t.some(a=>a.visible),r=t.every(a=>a.transparent),o=i.swatch?`background:${i.swatch}`:"background:conic-gradient(#eb5757,#f2c94c,#2bb673,#4da3ff,#9b51e0,#eb5757)";return{c:i,html:`
      <div class="prow"><span class="swatch" style="${o}"></span><span class="pname"></span>${e?`<span class="pcount">${e}</span>`:""}
        <button class="eye tr ${r?"on":""}" aria-label="Transparenz">${nR}</button>
        <button class="eye vis" aria-label="Sichtbarkeit">${s?tR:iR}</button></div>
      <div class="pcolor"><span>Farbe</span><select class="csel">${i.html}</select><input type="color" class="cpick" value="${i.swatch||"#888888"}"></div>`}}function Wx(n,e,t,i){let{c:s,html:r}=eR(e,i.mesh?0:t.length,t);n.insertAdjacentHTML("beforeend",r),n.querySelector(":scope > .prow .pname").textContent=e;let o=n.querySelector(":scope > .pcolor .csel");o.value=s.cur;let a=n.querySelector(":scope > .pcolor .cpick");o.onchange=()=>{if(o.value==="custom"){a.click(),o.value=s.cur;return}o.value!=="mixed"&&(Gx(t,o.value),ni())},a.onchange=()=>{Gx(t,a.value),ni()},n.querySelector(":scope > .prow .pname").onclick=()=>{Dn(i),Qs(ea(t))},n.querySelector(":scope > .prow .tr").onclick=()=>{let l=!t.every(c=>c.transparent);t.forEach(c=>{c.transparent=l,Ci(c)}),ni(),At()},n.querySelector(":scope > .prow .vis").onclick=()=>{let l=!t.some(c=>c.visible);t.forEach(c=>{c.visible=l,Ci(c)}),ni(),bs(),At()}}function ni(){let n=F("#parts-list"),e=F("#sheet-parts").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(i,s,r)=>{for(let o of i.children){let a=document.createElement("li");if(a.className="grp"+(o.all.some(l=>l.visible)?"":" off"),a.dataset.key=o.id,a.style.setProperty("--depth",r),a.insertAdjacentHTML("beforeend",`<button class="chev" aria-label="Aufklappen">${o.open?"\u25BE":"\u25B8"}</button>`),Wx(a,o.name,o.all,o),a.querySelector(".chev").onclick=()=>{o.open=!o.open,ni()},W.selected===o&&a.classList.add("sel"),s.appendChild(a),o.open){let l=document.createElement("ul");l.className="sub",a.appendChild(l),t(o,l,r+1)}}for(let o of i.parts){let a=document.createElement("li");a.className=(o.visible?"":"off")+(W.selected===o?" sel":""),a.dataset.key=o.id,Wx(a,o.name,[o],o),s.appendChild(a)}};t(W.tree,n,0),F("#sheet-parts").scrollTop=e}var tR='<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',nR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".35"/></svg>',iR='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2"/></svg>';function Hh(){let n=new dt;for(let e of W.parts)e.visible&&n.expandByObject(e.mesh);return n.isEmpty()?W.modelBox.clone():n}function nm(){let n=new dt;for(let e of W.parts)e.visible&&n.union(e.mesh.geometry.boundingBox);return n.isEmpty()?W.modelBox.clone():n}function bs(){if(!W.parts.length){F("#file-info").textContent="";return}let n=nm().getSize(new D),e=i=>(i>=100?i.toFixed(0):i.toFixed(1)).replace(".",","),t=W.parts.filter(i=>i.visible).length;F("#file-info").textContent=`${e(n.x)} \xD7 ${e(n.y)} \xD7 ${e(n.z)} mm \xB7 ${t}/${W.parts.length} Teile`}var gy={iso:[1,-1.2,.9],front:[0,-1,1e-4],back:[0,1,1e-4],top:[0,-1e-4,1],bottom:[0,-1e-4,-1],left:[-1,0,1e-4],right:[1,0,1e-4]},Vh=new D(...gy.iso).normalize();function im(n){if(n==="fit"){Qs(Hh());return}Vh=new D(...gy[n]).normalize(),Qs(Hh(),Vh)}function Qs(n,e){if(n.isEmpty())return;let t=n.getCenter(new D),i=Math.max(n.getSize(new D).length()/2,.5),s=e||ht.position.clone().sub(Dt.target).normalize(),r=Wn.degToRad(Lt.fov/2),o=Math.atan(Math.tan(r)*Lt.aspect),a=i/Math.sin(Math.min(r,o))*1.08;Lt.position.copy(t).addScaledVector(s,a),Lt.near=Math.max(a/1e3,.01),Lt.far=a*100,Lt.updateProjectionMatrix(),it.position.copy(Lt.position),it.zoom=1,Or=i*1.15/Math.min(1,window.innerWidth/window.innerHeight),Nl(),Dt.target.copy(t),ht.lookAt(t),Dt.update(),At()}var Or=100;function Nl(){let n=window.innerWidth/window.innerHeight,e=Or;it.left=-e*n,it.right=e*n,it.top=e,it.bottom=-e,it.updateProjectionMatrix()}function sm(n){let e=Dt.target.clone(),t=ht;if(ht=n?it:Lt,ht.position.copy(t.position),ht.quaternion.copy(t.quaternion),n)Or=t.position.distanceTo(e)*Math.tan(Wn.degToRad(Lt.fov/2)),it.zoom=1,Nl();else{let r=(it.top-it.bottom)/it.zoom/2/Math.tan(Wn.degToRad(Lt.fov/2));Lt.position.copy(e).addScaledVector(t.position.clone().sub(e).normalize(),r)}let i=Dt.autoRotate;Dt.dispose(),Dt=oy(ht,e),Dt.autoRotate=i,Dt.autoRotateSpeed=Ri,At()}var rm=["x","y","z"];function Gh(n){return rm.filter(e=>(n||"").includes(e)&&n!=="auto"&&n!=="fixed")}function _y(){return W.explode/100*2.4*W.modelSize*.5}function xy(){let n=W.units||[],e=n.filter(s=>s.explodeMode==="fixed"),t=e.length?ea(e.flatMap(Ii)).getCenter(new D):W.modelCenter,i=W.modelSize*.005;for(let s of n){let r=new D,o=s.center.clone().sub(t),a=s.explodeMode||"auto";if(a==="auto")o.length()<i&&o.set(0,0,1),r.copy(o.normalize());else if(a!=="fixed"){for(let l of Gh(a)){let c={x:0,y:1,z:2}[l],u=o.getComponent(c);r.setComponent(c,Math.abs(u)<i?1:Math.sign(u))}r.lengthSq()===0&&r.set(0,0,1),r.normalize()}s.dir=r}}var Xs=!1,Kp=50,Al=0,qs=0,Ji=4,bn=0,Rl=1;try{Ji=+(localStorage.getItem("oscSpeed")||4),bn=+(localStorage.getItem("oscHold")||0)}catch{}function Wh(){return 60/Ji}function Cl(){return Wh()+bn}function sR(){return Math.max(_y(),W.modelSize*.35)}function rR(n){let e=Cl()*Rl,t=bn*Rl,i=Wh()*Rl,s=(n%e+e)%e;return s<t?0:.5-.5*Math.cos(2*Math.PI*(s-t)/i)}function oR(n){return n.paused?n.pausedS||0:rR(qs)}function yy(){return!Xs&&(W.units||[]).some(n=>n.animate&&n.explodeMode!=="fixed")}function vy(){return(Pi||typeof er<"u"&&er)&&yy()}function Vr(){xy(),Br()}function Br(){(W.units||[]).some(i=>!i.dir)&&xy();let n=_y(),e=vy(),t=sR();for(let i of W.units||[]){let s=i.dir.clone();e&&i.animate&&i.explodeMode!=="fixed"?s.multiplyScalar(t*oR(i)):s.multiplyScalar(n);for(let r of Ii(i))r.mesh.position.copy(s)}At()}function Sy(n,e){for(let t of n)t.explodeMode=e,e==="fixed"&&(t.animate=!1);Vr(),Gr(),Zh()}function $x(n){let e=n.map(s=>s.explodeMode||"auto"),t=s=>{let r=e.filter(s).length;return r===e.length?"on":r?"part":""},i=(s,r,o)=>`<button class="chip ${o}" data-k="${s}">${r}</button>`;return`<div class="chips">${i("auto","Auto",t(s=>s==="auto"))}${rm.map(s=>i(s,s.toUpperCase(),t(r=>Gh(r).includes(s)))).join("")}${i("fixed","Fixiert",t(s=>s==="fixed"))}</div>`}function Xx(n,e){n.querySelectorAll(".chips .chip").forEach(t=>t.onclick=()=>{let i=t.dataset.k;if(i==="auto"||i==="fixed"){Sy(e,i);return}let s=e.every(r=>Gh(r.explodeMode).includes(i));for(let r of e){let o=Gh(r.explodeMode);o=s?o.filter(a=>a!==i):[...new Set([...o,i])],r.explodeMode=o.length?rm.filter(a=>o.includes(a)).join(""):"auto"}Vr(),Gr()})}function qx(n,e){n.split=e;for(let t of n.all)t.dir=null;if(!e)for(let t of n.all)t.explodeMode=void 0,t.animate=void 0,t.paused=!1;tm(),Vr(),Gr()}function aR(n){return W.units.filter(e=>Ii(e).every(t=>n.all.includes(t)))}function Gr(){let n=F("#explode-list");if(!n)return;let e=F("#sheet-explode").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(r,o)=>{for(let a of r.children){if(a.isUnit){a.split?s(a,o):i(a,o);continue}let l=aR(a),c=document.createElement("li");if(c.className="grp",c.innerHTML=`<div class="prow"><button class="chev">${a.open?"\u25BE":"\u25B8"}</button><span class="pname"></span><span class="pcount">${l.length}</span></div>
        <div class="mrow"><span>Alle</span>${$x(l)}</div>`,c.querySelector(".pname").textContent=a.name,Xx(c.querySelector(".mrow"),l),c.querySelector(".chev").onclick=()=>{a.open=!a.open,Gr()},c.querySelector(".pname").onclick=()=>Dn(a),o.appendChild(c),a.open){let u=document.createElement("ul");u.className="sub",c.appendChild(u),t(a,u)}}for(let a of r.parts)i(a,o)},i=(r,o)=>{let a=document.createElement("li"),l=!r.mesh&&r.all.length>1,c=l?`<span class="pcount">${r.all.length} K\xF6rper</span>`:"";a.innerHTML=`<div class="prow"><span class="swatch" style="background:#${Ii(r)[0].color.getHexString()}"></span><span class="pname"></span>${c}
        ${l?'<button class="mini split">Trennen</button>':""}</div>
      <div class="mrow">${$x([r])}</div>
      <label class="anim-row"><input type="checkbox" class="anim" ${r.animate?"checked":""} ${r.explodeMode==="fixed"?"disabled":""}><span>Bewegung</span></label>`,a.querySelector(".pname").textContent=r.name,Xx(a.querySelector(".mrow"),[r]),a.querySelector(".anim").onchange=u=>{r.animate=u.target.checked,r.paused=!1,r.animate&&(Xs=!1),Br(),Zh(),af()},l&&(a.querySelector(".split").onclick=()=>qx(r,!0)),a.querySelector(".pname").onclick=()=>Dn(r),o.appendChild(a)},s=(r,o)=>{let a=document.createElement("li");a.className="grp",a.innerHTML='<div class="prow"><span class="pname"></span><span class="pcount">getrennt</span><button class="mini join">Verbinden</button></div>',a.querySelector(".pname").textContent=r.name,a.querySelector(".join").onclick=()=>qx(r,!1),a.querySelector(".pname").onclick=()=>Dn(r);let l=document.createElement("ul");l.className="sub",a.appendChild(l);for(let c of r.all)i(c,l);o.appendChild(a)};t(W.tree,n),F("#sheet-explode").scrollTop=e}F("#sl-explode2").oninput=n=>{W.explode=+n.target.value,Vr()};F("#explode-reset").onclick=()=>Sy(W.units,"auto");function ta(){let n=W.section,e=W.modelBox,t={x:0,y:1,z:2}[n.axis],i=new D;i.setComponent(t,n.flip?1:-1);let s=e.min.getComponent(t),r=e.max.getComponent(t),o=s+(r-s)*n.t;Il.normal.copy(i),Il.constant=n.flip?-o:o;let a=l=>l.toFixed(1).replace(".",",");F("#section-pos-label").textContent=`${n.axis.toUpperCase()} = ${a(o)} mm`,Dl()}var Yx=new La;function Zx(n,e){let t=Gt.domElement.getBoundingClientRect(),i=new Re((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);Yx.setFromCamera(i,ht);let s=Yx.intersectObjects(W.parts.filter(r=>r.visible).map(r=>r.mesh),!1);for(let r of s)if(!(W.section.on&&Il.distanceToPoint(r.point)<0))return r;return null}function lR(){if(Fr.children.length)for(let n of Fr.children){if(!n.isMesh)continue;let e=ht.isPerspectiveCamera?ht.position.distanceTo(n.position)*.012:(ht.top-ht.bottom)/ht.zoom*.006;n.scale.setScalar(e)}}function om(){W.measurePts=[],Fr.children.slice().forEach(n=>{n.geometry.dispose(),n.material.dispose(),Fr.remove(n)}),At()}function cR(n){W.measurePts.length>=2&&om(),W.measurePts.push(n.clone());let e=new Vn(new wa(1,16,12),new ur({color:16763955,depthTest:!1}));if(e.renderOrder=10,e.position.copy(n),Fr.add(e),W.measurePts.length===2){let[t,i]=W.measurePts,s=new go(new Ct().setFromPoints([t,i]),new Oi({color:16763955,depthTest:!1}));s.renderOrder=10,Fr.add(s);let r=i.clone().sub(t),o=a=>Math.abs(a).toFixed(2).replace(".",",");F("#measure-chip").innerHTML=`Abstand <b>${o(r.length())} mm</b><br>\u0394X ${o(r.x)} \xB7 \u0394Y ${o(r.y)} \xB7 \u0394Z ${o(r.z)}`}else F("#measure-chip").innerHTML="Zweiten Punkt antippen";At()}function am(n){W.measuring=n,F("#btn-measure").classList.toggle("on",n),F("#measure-chip").hidden=!n,F("#measure-chip").innerHTML="Ersten Punkt auf dem Modell antippen",n?Dn(null):om(),F("#selection-chip").hidden=!0}var Mn=null,qp=0;Gt.domElement.addEventListener("pointerdown",n=>{if(!n.isPrimary){Mn=null;return}Mn={x:n.clientX,y:n.clientY,t:performance.now(),multi:!1,fromShow:Pi}});Gt.domElement.addEventListener("pointerdown",n=>{!n.isPrimary&&Mn&&(Mn.multi=!0)});Gt.domElement.addEventListener("pointerup",n=>{if(Mn&&n.isPrimary&&!Mn.multi&&Mn.fromShow&&Pi){let a=Math.hypot(n.clientX-Mn.x,n.clientY-Mn.y);if(Mn=null,a>10)return;let l=Zx(n.clientX,n.clientY),c=l?W.parts[l.object.userData.partIndex]:null;Dn(c?c.unit||c:null);return}if(!Mn||!n.isPrimary||Mn.multi||Mn.fromShow)return;let e=Math.hypot(n.clientX-Mn.x,n.clientY-Mn.y),t=performance.now()-Mn.t;if(Mn=null,e>10||t>400)return;let i=performance.now(),s=Zx(n.clientX,n.clientY);if(W.measuring){s&&cR(s.point);return}if(i-qp<320){if(qp=0,s){let a=W.parts[s.object.userData.partIndex];Qs(ea(Ii(a.unit||a)))}else Qs(Hh());return}if(qp=i,!s){Dn(null);return}let r=W.parts[s.object.userData.partIndex],o=r.unit||r;Dn(W.selected===o&&o!==r?r:o)});var Pn=null;function kr(n){if(Pn===n){Nn();return}Nn(),Pn=n,F(`#sheet-${n}`).hidden=!1,F("#sheet-backdrop").hidden=!1,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.toggle("on",e.dataset.sheet===n)),requestAnimationFrame(Kh)}function Kh(){let n=Pn?F(`#sheet-${Pn}`):null,e=window.innerWidth,t=window.innerHeight,i=n?n.offsetHeight:0,s=70;if(n&&e>=900&&document.body.classList.contains("web")){let o=n.offsetWidth+24;for(let a of[Lt,it])a.setViewOffset(e,t,-o/2,0,e,t),a.updateProjectionMatrix();At();return}let r=Math.max(t-i-s,t*.25);for(let o of[Lt,it]){if(i>0){let a=Math.min(1,Math.max(r/Math.min(e,t)*.95,.3)),l=e*a,c=t*a,u=s+r/2;o.setViewOffset(l,c,(l-e)/2,c/2-u,e,t)}else o.clearViewOffset();o.updateProjectionMatrix()}At()}function Nn(){let n=Pn;Pn=null,n&&requestAnimationFrame(Kh),document.querySelectorAll(".sheet").forEach(e=>e.hidden=!0),F("#sheet-backdrop").hidden=!0,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.remove("on"))}F("#sheet-backdrop").addEventListener("click",Nn);document.querySelectorAll(".sheet").forEach(n=>{let e=null;n.addEventListener("touchstart",t=>{e=n.scrollTop<=0?t.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",t=>{if(e===null)return;let i=t.touches[0].clientY-e;i>0&&(n.style.transform=`translateY(${i}px)`)},{passive:!0}),n.addEventListener("touchend",t=>{if(e===null)return;let i=t.changedTouches[0].clientY-e;n.style.transform="",i>80&&Nn(),e=null})});document.querySelectorAll("#bottombar button").forEach(n=>n.addEventListener("click",()=>{if(n.dataset.sheet){if(n.dataset.sheet!=="parts"&&n.dataset.sheet!=="view"&&!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}if(n.dataset.sheet==="video"&&Fy(),kr(n.dataset.sheet),Pn==="compiler"||Pn==="print")for(let e of W.parts)xm(e,Pn==="compiler"?"ruleMarks":"formMarks");n.dataset.sheet==="compiler"&&Pn==="compiler"&&FR(),n.dataset.sheet==="print"&&Pn==="print"&&Ur()}else if(n.dataset.action==="open"){if(Pn==="open"){Nn();return}Fl(),kr("open")}else if(n.dataset.action==="measure"){if(Nn(),!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}am(!W.measuring)}}));function My(){F("#file-input").value="",F("#file-input").click()}F("#btn-open-empty").onclick=My;F("#btn-open-file").onclick=()=>{Nn(),My()};F("#btn-open-examples").onclick=()=>kr("examples");F("#file-input").addEventListener("change",async n=>{let e=n.target.files[0];if(!e)return;Li(`Lese ${e.name} \u2026`);let t=await e.arrayBuffer();qh(e.name,t)});document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>im(n.dataset.view));F("#tg-edges").onchange=n=>{W.edges=n.target.checked,W.edges?Yh():Dl()};F("#tg-xray").onchange=n=>{W.xray=n.target.checked,Dl()};F("#tg-ortho").onchange=n=>sm(n.target.checked);F("#tg-grid").onchange=n=>{wt&&(wt.visible=n.target.checked),Ll(),At()};F("#tg-section").onchange=n=>{W.section.on=n.target.checked,ta()};document.querySelectorAll("#section-axis button").forEach(n=>n.onclick=()=>{document.querySelectorAll("#section-axis button").forEach(e=>e.classList.toggle("on",e===n)),W.section.axis=n.dataset.axis,W.section.on||(W.section.on=!0,F("#tg-section").checked=!0),ta()});F("#sl-section").oninput=n=>{W.section.t=+n.target.value/1e3,W.section.on||(W.section.on=!0,F("#tg-section").checked=!0),ta()};F("#tg-section-flip").onchange=n=>{W.section.flip=n.target.checked,ta()};F("#sel-close").onclick=()=>Dn(null);F("#sel-hide").onclick=()=>{let n=Ii(W.selected);n.length&&(Dn(null),n.forEach(e=>{e.visible=!1,Ci(e)}),ni(),bs(),At())};F("#sel-isolate").onclick=()=>{let n=Ii(W.selected);if(!n.length)return;let e=new Set(n);W.parts.forEach(t=>{t.visible=e.has(t),Ci(t)}),ni(),bs(),Qs(ea(n))};F("#sel-move").onclick=()=>{let n=dy(W.selected);if(!n.length)return;let e=!n.every(t=>t.animate&&t.explodeMode!=="fixed");for(let t of n)t.animate=e,t.paused=!1,e&&t.explodeMode==="fixed"&&(t.explodeMode="auto");Vr(),Gr(),Zh(),e&&!Pi&&st("Bewegung l\xE4uft in der Drehansicht")};F("#sel-transp").onclick=()=>{let n=Ii(W.selected);if(!n.length)return;let e=!n.every(t=>t.transparent);n.forEach(t=>{t.transparent=e,Ci(t)}),ni(),At()};F("#sel-color").onclick=()=>{let n=W.selected;if(!n)return;JA(n).forEach(t=>t.open=!0),ni(),Pn!=="parts"&&kr("parts");let e=document.querySelector(`#parts-list [data-key="${n.id}"]`);e&&e.scrollIntoView({block:"center"})};F("#parts-show-all").onclick=()=>{W.parts.forEach(n=>{n.visible=!0,Ci(n)}),ni(),bs(),At()};var uR=F("#examples-list");for(let n of ry){let e=document.createElement("li");e.innerHTML='<span class="pname"></span><span class="meta"></span>',e.querySelector(".pname").textContent=n.title,e.querySelector(".meta").textContent=n.file.split(".").pop().toUpperCase(),e.onclick=()=>Jh("examples/"+encodeURIComponent(n.file),n.file,!0),uR.appendChild(e)}F("#btn-examples-empty").onclick=()=>kr("examples");ry.length||(F("#btn-examples-empty").hidden=!0,F("#btn-open-examples").hidden=!0);async function Jh(n,e,t){Nn(),Li(`Lade ${e} \u2026`);try{let i=await fetch(n);if(!i.ok)throw new Error("HTTP "+i.status);await qh(e,await i.arrayBuffer(),t?{url:n}:null)}catch(i){ws(),st("Konnte Datei nicht laden: "+i.message,4e3)}}function Li(n){F("#loading").hidden=!1,jh(n)}function jh(n){F("#loading-text").textContent=n}function ws(){F("#loading").hidden=!0}var Kx=0;function st(n,e=2200){let t=F("#toast");t.textContent=n,t.hidden=!1,clearTimeout(Kx),Kx=setTimeout(()=>t.hidden=!0,e)}window.openIntentFile=n=>Jh("/__intent?ts="+Date.now(),n||"Datei");window.handleBack=()=>Pn?(Nn(),!0):W.measuring?(am(!1),!0):W.selected?(Dn(null),!0):!1;if(window.AndroidBridge&&window.AndroidBridge.pendingFileName){let n=window.AndroidBridge.pendingFileName();n&&window.openIntentFile(n)}var by=!!window.AndroidBridge;document.body.classList.toggle("web",!by);by||(window.addEventListener("dragover",n=>{n.preventDefault(),document.body.classList.add("drop")}),window.addEventListener("dragleave",n=>{n.relatedTarget||document.body.classList.remove("drop")}),window.addEventListener("drop",async n=>{n.preventDefault(),document.body.classList.remove("drop");let e=n.dataTransfer.files&&n.dataTransfer.files[0];e&&(Nn(),Li(`Lese ${e.name} \u2026`),qh(e.name,await e.arrayBuffer()))}),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.target.closest("input,select,textarea")&&window.handleBack()}),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude|claudeusercontent/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__cad={state:W,loadUrl:Jh,setView:im};var zn="",ys=null;function wy(n){return"colors:"+n}function hR(n){try{let e=JSON.parse(localStorage.getItem(wy(n))||"null");if(!e)return;for(let t of W.parts)e[t.name]&&lm(t,e[t.name]);ni()}catch{}}function fR(){if(!zn)return;let n={};for(let e of W.parts)e.color.equals(e.origColor)||(n[e.name]="#"+e.color.getHexString());try{localStorage.setItem(wy(zn),JSON.stringify(n))}catch{}}function lm(n,e){n.color.set(e);for(let t of fy(n))t.color.set(e);At()}var dR=new Map,rt={material:"pla",printer:"a1",infill:15,showOverhang:!1,ruleProfile:"loose",ruleValues:null,showRules:!0};try{Object.assign(rt,JSON.parse(localStorage.getItem("printSettings")||"{}"))}catch{}function pR(){let n=F("#pr-material"),e=F("#pr-printer"),t=F("#pr-infill");n.innerHTML=ml.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),e.innerHTML=gl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),t.innerHTML=sx.map(s=>`<option value="${s}">${s} %${s===100?" (massiv)":""}</option>`).join(""),n.value=rt.material,e.value=rt.printer,t.value=String(rt.infill),F("#tg-overhang").checked=!!rt.showOverhang;let i=()=>{rt.material=n.value,rt.printer=e.value,rt.infill=+t.value;let s=ml.find(o=>o.id===rt.material),r=gl.find(o=>o.id===rt.printer);if(s.tech!==r.tech){let o=gl.find(a=>a.tech===s.tech);rt.printer=o.id,e.value=o.id,st(`Drucker auf ${o.name} umgestellt (passend zu ${s.name})`)}F("#pr-infill-row").hidden=s.tech==="sla";try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}Ur()};n.onchange=e.onchange=t.onchange=i,F("#tg-overhang").onchange=s=>{rt.showOverhang=s.target.checked;try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}cm()},F("#pr-infill-row").hidden=ml.find(s=>s.id===rt.material).tech==="sla",Jp()}function $h(){return{...Ir[rt.ruleProfile]||Ir.loose,...rt.ruleValues||{}}}function Oh(){try{localStorage.setItem("printSettings",JSON.stringify(rt))}catch{}}function Jp(){let n=F("#pr-rules");n.innerHTML=Object.entries(Ir).map(([t,i])=>`<option value="${t}">${i.name}</option>`).join(""),n.value=rt.ruleProfile in Ir?rt.ruleProfile:"loose",F("#tg-rules").checked=rt.showRules!==!1;let e=$h();F("#pr-rule-fields").innerHTML=fx.map(([t,i,s,r])=>`<div class="toggle-row"><span>${i}</span><span><input type="number" min="0" step="${r}" data-k="${t}" value="${e[t]}"> ${s}</span></div>`).join(""),F("#pr-rule-fields").querySelectorAll("input").forEach(t=>t.onchange=()=>{let i=parseFloat(t.value.replace(",","."));if(!isFinite(i)||i<0){t.value=$h()[t.dataset.k];return}rt.ruleValues={...rt.ruleValues||{},[t.dataset.k]:i},Oh(),Ur()}),n.onchange=()=>{rt.ruleProfile=n.value,rt.ruleValues=null,Oh(),Jp(),Ur()},F("#pr-rules-reset").onclick=()=>{rt.ruleValues=null,Oh(),Jp(),Ur()},F("#tg-rules").onchange=t=>{rt.showRules=t.target.checked,Oh(),cm()}}pR();var Yp=0;function Ur(){if(!W.parts.length)return;let n=++Yp,e=ml.find(l=>l.id===rt.material),t=gl.find(l=>l.id===rt.printer),i=e.id+"|"+t.id,s=Es(),r=[];F("#pr-parts").innerHTML='<li class="pr-wait">Analysiere Teile \u2026</li>',F("#pr-total").innerHTML="";let o=0,a=()=>{if(n!==Yp)return;let l=performance.now();for(;o<s.length&&performance.now()-l<40;){let h=s[o++],d=h.print&&h.print.key===i?h.print:null;if(!d){try{d=rx(h.mesh.geometry,e,t)}catch(m){console.error(m),d=null}d&&(d.key=i,h.print=d)}d&&r.push({p:h,r:d})}if(F("#pr-parts").firstChild&&(F("#pr-parts").firstChild.textContent=`Analysiere Teile \u2026 ${o}/${s.length}`),o<s.length){setTimeout(a,0);return}let c=$h(),u=JSON.stringify(c),f=Fh(r);for(let{p:h,r:d}of r){if(e.tech!=="fdm"||f.get(h)!=="printed"){d.rules=null,d.rulesKey=null;continue}if(d.rulesKey!==u){try{d.rules=dx(h.mesh.geometry,h.brepFaces,d.thickness,c)}catch(m){console.error(m),d.rules=null}d.rulesKey=u}}Ln={results:r,mat:e,printer:t,interference:null,shown:s,prof:c},mR(r,e,t),cm(),setTimeout(()=>{n===Yp&&gR(r)},0)};setTimeout(a,30)}var Jx={ok:{cls:"ok",text:"Gut druckbar"},warn:{cls:"warn",text:"Druckbar mit Einschr\xE4nkungen"},bad:{cls:"bad",text:"Problematisch"}};function mR(n,e,t){let s=nm().getSize(new D),r=0,o=0,a=0;for(let{r:m}of n){r+=m.facts.volume;let x=_l(m.facts,e,rt.infill);o+=x.grams,a+=x.solid}let l=m=>{let x=[m.level,m.rules?m.rules.level:"ok"];return x.includes("bad")?"bad":x.includes("warn")?"warn":"ok"},c=n.some(m=>l(m.r)==="bad")?"bad":n.some(m=>l(m.r)==="warn")?"warn":"ok",u=n.reduce((m,x)=>m+(x.r.rules?x.r.rules.findings.filter(g=>g.level!=="ok").length:0),0),f=n.reduce((m,x)=>m+(x.r.rules?x.r.rules.findings.filter(g=>g.level==="ok"&&!g.more).length:0),0),h=e.tech==="sla"?"massiv (Resin)":`${rt.infill} % Infill, 3 W\xE4nde`;F("#pr-total").innerHTML=`
    <div class="pr-badge ${Jx[c].cls}">${Jx[c].text}</div>
    <div class="pr-grid">
      <div><span>Au\xDFenma\xDFe</span><b>${qe(s.x)} \xD7 ${qe(s.y)} \xD7 ${qe(s.z)} mm</b></div>
      <div><span>Gewicht ca.</span><b>${qe(o,o<10?1:0)} g</b><small>${e.name}, ${h}</small></div>
      <div><span>Volumen</span><b>${qe(r/1e3,2)} cm\xB3</b><small>massiv w\xE4ren es ${qe(a,a<10?1:0)} g</small></div>
      <div><span>Teile</span><b>${n.length}</b><small>${t.name}</small></div>
    </div>
    <p class="hint">${e.note}</p>${e.tech==="fdm"?`<p class="hint">Regelwerk (${$h().name}): ${u?`${u} Stelle(n) zu \xE4ndern`:"keine Pflicht\xE4nderungen"}${f?`, ${f} Hinweis(e) auf scharfe Innenecken`:""}.</p>`:'<p class="hint">Regelwerk gilt nur f\xFCr FDM-Druck.</p>'}${zy()}`;let d=F("#pr-parts");d.innerHTML="";for(let{p:m,r:x}of n){let g=_l(x.facts,e,rt.infill),p=document.createElement("li");p.innerHTML=`
      <div class="pr-head"><span class="swatch" style="background:#${m.color.getHexString()}"></span><span class="pname"></span><span class="pr-dot ${l(x)}"></span></div>
      <div class="pr-facts">${qe(x.size.x)} \xD7 ${qe(x.size.y)} \xD7 ${qe(x.size.z)} mm \xB7 ${qe(g.grams,g.grams<10?1:0)} g \xB7 Wand min. ${qe(x.thickness.p05,1)} mm</div>
      <ul class="pr-issues"></ul>`,p.querySelector(".pname").textContent=m.name;let _=p.querySelector(".pr-issues"),M=x.issues.length?x.issues:[{level:"ok",text:"Keine Probleme gefunden."}];for(let y of M.concat(x.rules?x.rules.findings.map(b=>({...b,rule:!0})):[])){let b=document.createElement("li");b.className=y.level+(y.rule?" rule":""),b.textContent=y.text,_.appendChild(b)}p.querySelector(".pr-head").onclick=()=>{Dn(m)},d.appendChild(p)}}function cm(){for(let n of W.parts){xm(n,"ruleMarks");let e=n.print&&n.print.rules;rt.showRules!==!1&&e&&e.seg.length&&n.visible&&(n.ruleMarks=Hy(n,e.seg,16749824))}for(let n of W.parts){if(n.overhang&&(n.mesh.remove(n.overhang),n.overhang.geometry.dispose(),n.overhang.material.dispose(),n.overhang=null),!rt.showOverhang||!n.print||!n.visible)continue;let e=n.print.overhangMask,t=n.mesh.geometry,i=t.index.array,s=[];for(let a=0;a<e.length;a++)e[a]&&s.push(i[a*3],i[a*3+1],i[a*3+2]);if(!s.length)continue;let r=new Ct;r.setAttribute("position",t.attributes.position),r.setIndex(s);let o=new ur({color:16726832,side:fn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,clippingPlanes:W.section.on?[Il]:[]});n.overhang=new Vn(r,o),n.overhang.raycast=()=>{},n.mesh.add(n.overhang)}At()}function gR(n){let e=F("#pr-geo");if(n.length<2){e.innerHTML="";return}let t=n.slice(0,40),i=[],s=0;for(let l=0;l<t.length;l++)for(let c=0;c<t.length;c++){if(l===c)continue;let u=t[l],f=t[c];if(!u.r.facts.box.intersectsBox(f.r.facts.box)||(c>l&&s++,f.r.facts.openEdges>0))continue;let h=ox(u.p.mesh.geometry,u.r.facts,f.p.mesh.geometry,300);h.share>.01&&i.push({a:u.p,b:f.p,share:h.share})}let r=new Map;for(let l of i){let c=[W.parts.indexOf(l.a),W.parts.indexOf(l.b)].sort((u,f)=>u-f).join("-");(!r.has(c)||r.get(c).share<l.share)&&r.set(c,l)}let o=[...r.values()];if(Ln&&(Ln.interference={pairsChecked:s,overlaps:o.map(l=>({a:l.a.name,b:l.b.name,surfaceShare:+l.share.toFixed(3)}))}),!o.length){e.innerHTML=`<div class="pr-geo-box ok">\u2713 Keine \xDCberschneidungen zwischen den Teilen (${s} Paare gepr\xFCft).</div>`;return}e.innerHTML='<div class="pr-geo-box warn"><b>Teile \xFCberschneiden sich:</b><ul></ul><small>Bei Steck-/Pressverbindungen evtl. gewollt, sonst Toleranz einplanen.</small></div>';let a=e.querySelector("ul");for(let l of o){let c=document.createElement("li");c.textContent=`${l.a.name} \u2194 ${l.b.name} (ca. ${Math.max(1,Math.round(l.share*100))} % der Oberfl\xE4che)`,c.onclick=()=>{Dn(l.a)},a.appendChild(c)}}var Ey="0.9.7",Ln=null;function um(){let{results:n,mat:e,printer:t,interference:i}=Ln,s=new Map;for(let{p:r}of n){if(!r.compilerCheck)try{r.compilerCheck=xs(r.mesh.geometry,{tol:.01})}catch(o){console.error(o)}r.compilerCheck&&s.set(r,r.compilerCheck)}return Rx({results:n,mat:e,printer:t,ruleProfile:Ln.prof,infill:rt.infill,interference:i,appVersion:Ey,sourceFile:zn+(nf()?di==="rep"?" (repariert, Compiler)":" (Original)":""),designBox:nm(),compilerResults:s})}var Ys=null;async function _R(){let n=Ln&&(Ln.shown.length!==Es().length||Ln.shown.some(t=>!t.visible));if(!Ln||n){n&&Ur(),st("Auswertung l\xE4uft noch \u2026");return}Li("Erstelle Auswertung \u2026"),await new Promise(t=>setTimeout(t,30));let e;try{e=um()}finally{ws()}Ys={data:e,md:Cx(e),json:JSON.stringify(e,null,2)},F("#export-preview").textContent=Ys.md.slice(0,1500)+(Ys.md.length>1500?`
\u2026`:""),kr("export")}var Ss=()=>window.AndroidBridge;function Wr(){return(zn||"modell").replace(/\.[^.]+$/,"")}F("#btn-export").onclick=_R;F("#ex-share").onclick=async()=>{let n=Ys.md;if(Ss()&&Ss().shareText){Ss().shareText(`Druck-Auswertung ${zn}`,n);return}if(navigator.share){try{await navigator.share({title:`Druck-Auswertung ${zn}`,text:n})}catch{}return}Ty(n)};function Ty(n){if(Ss()&&Ss().copyText){Ss().copyText(n),st("In die Zwischenablage kopiert");return}navigator.clipboard.writeText(n).then(()=>st("In die Zwischenablage kopiert"),()=>st("Kopieren nicht m\xF6glich"))}F("#ex-copy").onclick=()=>Ty(Ys.md);function hm(n,e,t){if(Ss()&&Ss().saveFile){Ss().saveFile(n,e,t);return}Ay(n,new Blob([t],{type:e}))}var Bh;async function Ay(n,e){try{if(Bh===void 0&&(Bh=window.claude&&window.claude.use?await window.claude.use("downloads"):null),Bh){await Bh.save({filename:n,data:e}),st("Gespeichert: "+n);return}}catch(i){console.warn("downloads",i)}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}F("#ex-save-md").onclick=()=>hm(`${Wr()}_druck-auswertung.md`,"text/markdown",Ys.md);F("#ex-save-json").onclick=()=>hm(`${Wr()}_druck-auswertung.json`,"application/json",Ys.json);window.onNativeToast=n=>st(n);window.__cad.buildReportData=()=>um();var jx=[["#1b1f26","Dunkel (Standard)"],["#000000","Schwarz"],["#2b3240","Schiefer"],["#5a6372","Mittelgrau"],["#c9ced6","Hellgrau"],["#ffffff","Wei\xDF"],["#1d2b44","Nachtblau"],["#e8f0fa","Hellblau"]];function kh(n){wn.background=new Be(n),Gt.domElement.style.background=n;let e=wn.background.getHSL({h:0,s:0,l:0}).l>.5;wt&&(wt.material.color=new Be(e?13883615:2764858)),document.body.classList.toggle("light-bg",e);try{localStorage.setItem("background",n)}catch{}zr(),At()}var fm="#1b1f26",Zo=fm;function Ry(n){wn.background=new Be(n),Gt.domElement.style.background=n;let e=wn.background.getHSL({h:0,s:0,l:0}).l>.5;document.body.classList.toggle("light-bg",e),zr(),At()}function Qx(n,e,t){let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=(o,a)=>o>>a&255;return"#"+[16,8,0].map(o=>Math.round(r(i,o)*(1-t)+r(s,o)*t).toString(16).padStart(2,"0")).join("")}function zr(){let n=window.AndroidBridge;if(!n||!n.setBars)return;if(!W.parts.length){n.setBars("","");return}let e="#"+wn.background.getHexString(),t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-alpha"))||.62,i=document.body.classList.contains("show-mode"),s=i?e:Qx(e,"#14171c",Math.min(1,t+.1)),r=i?e:Qx(e,"#1e232b",Math.min(1,t+.15));n.setBars(s,r)}(()=>{let n=F("#sel-bg"),e="#1b1f26";try{e=localStorage.getItem("background")||e}catch{}let t=()=>{let i=jx.some(([s])=>s===e);n.innerHTML=jx.map(([s,r])=>`<option value="${s}">${r}</option>`).join("")+(i?"":`<option value="${e}">Eigene (${e})</option>`)+'<option value="custom">Eigene Farbe \u2026</option>',n.value=e};t(),Zo=e,Ry(fm),n.onchange=()=>{if(n.value==="custom"){F("#bg-pick").value=e,F("#bg-pick").click(),n.value=e;return}e=n.value,Zo=e,kh(e)},F("#bg-pick").onchange=i=>{e=i.target.value,Zo=e,t(),kh(e)},window.__applyChosenBg=()=>{wn.background.getHexString()!==Zo.slice(1)?kh(Zo):zr()}})();function Qh(){let n=ht===it;F("#fab-ortho").innerHTML=n?yR:xR,F("#fab-ortho").setAttribute("aria-label",n?"Orthografisch (tippen f\xFCr Perspektive)":"Perspektive (tippen f\xFCr orthografisch)"),F("#tg-ortho").checked=n}var xR='<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10"/></svg><small>3D</small>',yR='<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z M5 12h14 M12 5v14"/></svg><small>2D</small>';function Cy(){W.parts.length&&(Vh=new D(.61,-.61,.5).normalize(),Qs(Hh(),Vh))}F("#fab-center").onclick=Cy;F("#spin-center").onclick=()=>{Cy(),dm()};F("#fab-ortho").onclick=()=>{sm(ht!==it),Qh()};F("#tg-ortho").addEventListener("change",Qh);Qh();var Pi=!1;function Ul(n){Pi=n,document.body.classList.toggle("show-mode",n),Nn(),Dn(null);let e=window.AndroidBridge;Dt.autoRotate=n,Dt.autoRotateSpeed=Ri,n?(dm(),Iy(),Al=0,qs=0,ef()):(W.units||[]).forEach(t=>{t.paused=!1}),Br(),zr(),!n&&document.body.classList.contains("clean")&&pm(!1),At()}F("#fab-spin").onclick=()=>{W.parts.length&&Ul(!0)};var Ri=2;try{Ri=+(localStorage.getItem("spinSpeed")||2)}catch{}F("#sl-spin").value=Ri;function ef(){F("#v-spin").textContent=`${qe(60/Ri,1)} s`,F("#v-osc").textContent=`${qe(60/Ji,1)} s`,F("#v-hold").textContent=`${qe(bn,1)} s`,F("#v-zoom").textContent=`${Math.round(Py())} %`}F("#sl-spin").oninput=n=>{Ri=+n.target.value,Dt.autoRotateSpeed=Ri;try{localStorage.setItem("spinSpeed",String(Ri))}catch{}ef()};F("#sl-osc").value=Ji;F("#sl-hold").value=bn;function tf(n,e){let t=Cl(),i=(qs%t+t)%t,s=i<bn,r=s?bn?i/bn:0:(i-bn)/Wh();Ji=n,bn=e,qs=s?r*bn:bn+r*Wh();try{localStorage.setItem("oscSpeed",String(Ji)),localStorage.setItem("oscHold",String(bn))}catch{}ef(),Br()}F("#sl-osc").oninput=n=>tf(+n.target.value,bn);F("#sl-hold").oninput=n=>tf(Ji,+n.target.value);F("#spin-exit").onclick=()=>Ul(!1);function vR(n){let e=Math.round(n/100*.92*255);return"#"+[e,e,e].map(t=>t.toString(16).padStart(2,"0")).join("")}F("#sl-grey2").oninput=n=>{F("#sl-grey").value=n.target.value,F("#sl-grey").oninput({target:F("#sl-grey")})};F("#sl-grey").oninput=n=>{F("#sl-grey2").value=n.target.value;let e=vR(+n.target.value);Zo=e,kh(e);let t=F("#sel-bg");[...t.options].some(i=>i.value===e)||t.insertAdjacentHTML("afterbegin",`<option value="${e}">Grau (${e})</option>`),t.value=e};function Iy(){let n=wn.background.getHSL({h:0,s:0,l:0}).l;F("#sl-grey").value=F("#sl-grey2").value=Math.round(Math.min(1,n/.92)*100)}Iy();var Zs=null;function dm(){Zs={dist:Lt.position.distanceTo(Dt.target),zoom:it.zoom},F("#sl-zoom").value=0}function Py(){return Zs?ht===it?it.zoom/Zs.zoom*100:Zs.dist/ht.position.distanceTo(Dt.target)*100:100}F("#sl-zoom").oninput=n=>{Zs||dm();let e=Math.pow(4,+n.target.value/100);if(ht===it)it.zoom=Zs.zoom*e,it.updateProjectionMatrix();else{let t=ht.position.clone().sub(Dt.target).normalize();ht.position.copy(Dt.target).addScaledVector(t,Zs.dist/e)}Dt.update(),At(),ef()};var ey=!0;function pm(n){document.body.classList.toggle("clean",n),zr(),wt&&(n?(ey=wt.visible,wt.visible=!1):wt.visible=ey&&F("#tg-grid").checked,Ll()),At()}F("#spin-clean").onclick=()=>pm(!0);Gt.domElement.addEventListener("pointerdown",()=>{document.body.classList.contains("clean")&&pm(!1)},!0);var SR=window.handleBack;window.handleBack=()=>Pi?(Ul(!1),!0):SR();function ty(n){document.documentElement.style.setProperty("--ui-alpha",(n/100).toFixed(2)),typeof zr=="function"&&zr();try{localStorage.setItem("uiAlpha",String(n))}catch{}}(()=>{let n=62;try{n=+(localStorage.getItem("uiAlpha")||62)}catch{}F("#sl-ui-alpha").value=n,ty(n),F("#sl-ui-alpha").oninput=e=>ty(+e.target.value)})();function Xh(n){return"view:"+n}function MR(){let n=e=>({id:e.id,name:e.name});return{camera:{ortho:ht===it,pos:ht.position.toArray(),target:Dt.target.toArray(),zoom:it.zoom,orthoHalf:Or},parts:W.parts.map(e=>({name:e.name,visible:e.visible,transparent:e.transparent,color:"#"+e.color.getHexString()})),explode:W.explode,explodeModes:(W.units||[]).map(e=>[e.name,e.explodeMode||"auto",!!e.animate]),splits:my().filter(e=>e.split).map(e=>e.name),section:{...W.section},edges:W.edges,xray:W.xray,grid:F("#tg-grid").checked}}function bR(n){if(!n)return;n.camera.ortho!==(ht===it)&&(sm(n.camera.ortho),Qh()),Or=n.camera.orthoHalf||Or,Nl(),ht.position.fromArray(n.camera.pos),Dt.target.fromArray(n.camera.target),it.zoom=n.camera.zoom||1,it.updateProjectionMatrix(),ht.lookAt(Dt.target),Dt.update();let e=new Map(n.parts.map(s=>[s.name,s]));for(let s of W.parts){let r=e.get(s.name);r&&(s.visible=r.visible,s.transparent=r.transparent,lm(s,r.color))}let t=new Set(n.splits||[]);for(let s of my())s.isUnit&&(s.split=t.has(s.name));tm();let i=new Map((n.explodeModes||[]).map(s=>[s[0],s]));for(let s of W.units||[])i.has(s.name)&&(s.explodeMode=i.get(s.name)[1],s.animate=!!i.get(s.name)[2]);W.explode=n.explode||0,F("#sl-explode2").value=W.explode,Object.assign(W.section,n.section||{}),F("#tg-section").checked=W.section.on,F("#sl-section").value=Math.round(W.section.t*1e3),F("#tg-section-flip").checked=W.section.flip,document.querySelectorAll("#section-axis button").forEach(s=>s.classList.toggle("on",s.dataset.axis===W.section.axis)),W.edges=n.edges!==!1,F("#tg-edges").checked=W.edges,W.edges&&Yh(),W.xray=!!n.xray,F("#tg-xray").checked=W.xray,F("#tg-grid").checked=n.grid!==!1,wt&&(wt.visible=F("#tg-grid").checked),Ll(),Vr(),ta(),Dl(),ni(),Gr(),bs()}function Ly(){try{return!!localStorage.getItem(Xh(zn))}catch{return!1}}function mm(){let n=!!zn&&Ly();F("#fab-lock").classList.toggle("on",n),F("#fab-lock").innerHTML=n?ER:wR}var wR='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',ER='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';F("#fab-lock").onclick=()=>{if(W.parts.length){try{Ly()?(localStorage.removeItem(Xh(zn)),st("Ansicht entsperrt")):(localStorage.setItem(Xh(zn),JSON.stringify(MR())),st("Ansicht gespeichert \u2013 wird beim n\xE4chsten \xD6ffnen dieser Datei wiederhergestellt",3e3))}catch{st("Speichern nicht m\xF6glich")}mm()}};function TR(){mm();try{let n=JSON.parse(localStorage.getItem(Xh(zn))||"null");n&&(bR(n),st("Gesperrte Ansicht geladen"))}catch{}}mm();var AR=12,RR=200*1024*1024;function CR(){return new Promise((n,e)=>{let t=indexedDB.open("jannis-cad",1);t.onupgradeneeded=()=>t.result.createObjectStore("recent",{keyPath:"name"}),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function Pl(n,e){let t=await CR();return new Promise((i,s)=>{let r=t.transaction("recent",n),o=e(r.objectStore("recent"));r.oncomplete=()=>i(o&&o.result!==void 0?o.result:o),r.onerror=()=>s(r.error)})}async function Dy(){try{return(await Pl("readonly",e=>e.getAll())||[]).sort((e,t)=>t.time-e.time)}catch{return[]}}async function IR(n,e,t){try{await Pl("readwrite",o=>o.put({name:n,time:Date.now(),size:e?e.byteLength:0,data:e,url:t}));let i=await Dy(),s=0,r=[];i.forEach((o,a)=>{s+=o.size,(a>=AR||a>0&&s>RR)&&r.push(o.name)}),r.length&&await Pl("readwrite",o=>r.forEach(a=>o.delete(a)))}catch(i){console.warn("recent",i)}Fl()}async function PR(n){Li(`Lade ${n} \u2026`);try{let e=await Pl("readonly",t=>t.get(n));if(!e)throw new Error("nicht mehr gespeichert");if(e.url){await Jh(e.url,n,!0);return}await qh(n,e.data.slice(0),null)}catch(e){ws(),st("Konnte Datei nicht laden: "+e.message,4e3)}}function LR(n){let e=Math.round((Date.now()-n)/6e4);if(e<1)return"gerade eben";if(e<60)return`vor ${e} min`;let t=Math.round(e/60);return t<24?`vor ${t} h`:new Date(n).toLocaleDateString("de-DE")}function DR(n){return n?n>1048576?qe(n/1048576,1)+" MB":Math.max(1,Math.round(n/1024))+" KB":"Beispiel"}async function Fl(){let n=await Dy();for(let e of[F("#recent-start"),F("#recent-open")]){e.innerHTML="";for(let t of n){let i=document.createElement("li");i.innerHTML=`<svg viewBox="0 0 24 24" class="ficon"><path d="M6 2h8l4 4v16H6z M14 2v4h4"/></svg>
        <div class="rmeta"><span class="rname"></span><small>${LR(t.time)} \xB7 ${DR(t.size)}</small></div>
        <button class="rdel" aria-label="Aus Liste entfernen">\u2715</button>`,i.querySelector(".rname").textContent=t.name,i.onclick=()=>{Nn(),PR(t.name)},i.querySelector(".rdel").onclick=async s=>{s.stopPropagation(),await Pl("readwrite",r=>r.delete(t.name)),Fl()},e.appendChild(i)}e.previousElementSibling.hidden=!n.length}}document.body.classList.add("no-model");Fl();var er=!1,jp=!1,jt=null,ny={gif:[[360,"Klein (360 px)"],[480,"Mittel (480 px)"],[640,"Gro\xDF (640 px)"]],mp4:[[720,"720 px"],[1080,"1080 px"]]},Ks="mp4",Jo="loop",Hr=10;try{Jo=localStorage.getItem("recMode")||"loop",Hr=+(localStorage.getItem("recSeconds")||10)}catch{}function Ny(){let n=Ks==="gif"?15:60,e=Ks==="gif"?40:120,t=F("#rec-rotate").checked,i=60/Ri,s=yy();if(Jo==="free"){let f=Math.min(Hr,e),h=Math.round(f*n);return{mode:"free",period:i,fps:n,frames:h,seconds:h/n,turns:t?f/i:0,swings:s?f/Cl():0,scale:1,anim:s,rotate:t,capped:Hr>e}}let r=1,o=0,a=1,l=i;if(!t)l=s?Cl():2,r=0,o=s?1:0;else if(s){let f=Cl(),h=null;for(let d=1;d<=6&&d*i<=e+1e-6;d++){let m=Math.max(1,Math.round(d*i/f)),x=d*i/(m*f);if(Math.abs(x-1)<=.04){h={k:d,n:m,sc:x};break}(!h||Math.abs(x-1)<Math.abs(h.sc-1))&&(h={k:d,n:m,sc:x,approx:!0})}if(h.approx){let d=Math.max(1,Math.round(i/f));h={k:1,n:d,sc:i/(d*f)}}r=h.k,o=h.n,a=h.sc}let c=t?r*i:l,u=Math.min(Math.round(c*n),Math.round(e*n));return{mode:"loop",period:i,fps:n,frames:u,seconds:u/n,turns:r,swings:o,scale:a,anim:s,rotate:t,capped:u<Math.round(c*n)}}function Uy(){F("#rec-size").innerHTML=ny[Ks].map(([n,e])=>`<option value="${n}">${e}</option>`).join(""),F("#rec-size").value=String(ny[Ks][Ks==="gif"?1:0][0]),tr()}function tr(){let n=Ny();F("#rec-len-row").hidden=Jo!=="free",F("#rec-seconds").max=Ks==="gif"?40:120,F("#v-seconds").textContent=`${Math.min(Hr,+F("#rec-seconds").max)} s`,document.querySelectorAll("#rec-mode button").forEach(t=>t.classList.toggle("on",t.dataset.m===Jo));let e;n.mode==="free"?(e=`${qe(n.seconds,0)} s, ${n.fps} fps, ${n.frames} Bilder.`,n.rotate&&(e+=` Kamera: ${qe(n.turns,2)} Umdrehungen.`),n.anim&&(e+=` ${qe(n.swings,1)} Bewegungen.`),n.capped&&(e+=" GIF h\xF6chstens 40 s.")):(e=n.rotate?`${n.turns===1?"Eine Umdrehung":n.turns+" Umdrehungen"} = ${qe(n.seconds,1)} s, ${n.fps} fps, ${n.frames} Bilder.`:`Ohne Drehung: ${qe(n.seconds,1)} s, ${n.fps} fps.`,n.anim&&n.rotate&&(e+=` ${n.swings} Bewegung${n.swings===1?"":"en"} im Loop`,e+=Math.abs(n.scale-1)>.002?` (Bewegung f\xFCr nahtlosen Loop um ${qe(Math.abs(n.scale-1)*100,1)} % ${n.scale>1?"verlangsamt":"beschleunigt"}).`:"."),!n.anim&&!n.rotate&&(e+=" Nichts bewegt sich \u2013 Kamera drehen oder Bewegung einschalten."),n.capped&&(e+=" Auf Maximall\xE4nge gek\xFCrzt, Loop dadurch nicht nahtlos.")),F("#rec-meta").textContent=e,F("#v-spin2").textContent=`${qe(60/Ri,1)} s`,F("#v-osc2").textContent=`${qe(60/Ji,1)} s`,F("#v-hold2").textContent=`${qe(bn,1)} s`}document.querySelectorAll("#rec-format button").forEach(n=>n.onclick=()=>{Ks=n.dataset.f,document.querySelectorAll("#rec-format button").forEach(e=>e.classList.toggle("on",e===n)),Uy()});document.querySelectorAll("#rec-mode button").forEach(n=>n.onclick=()=>{Jo=n.dataset.m;try{localStorage.setItem("recMode",Jo)}catch{}tr()});F("#rec-seconds").value=Hr;F("#rec-seconds").oninput=n=>{Hr=+n.target.value;try{localStorage.setItem("recSeconds",String(Hr))}catch{}tr()};F("#rec-rotate").onchange=tr;F("#sl-spin2").oninput=n=>{F("#sl-spin").value=n.target.value,F("#sl-spin").oninput({target:F("#sl-spin")}),tr()};F("#sl-osc2").oninput=n=>{F("#sl-osc").value=n.target.value,tf(+n.target.value,bn),tr()};F("#sl-hold2").oninput=n=>{F("#sl-hold").value=n.target.value,tf(Ji,+n.target.value),tr()};function Fy(){er||(F("#rec-progress").hidden=!0,F("#rec-start").hidden=!1),jt||(F("#rec-done").hidden=!0),F("#rec-size").options.length||Uy(),F("#sl-spin2").value=Ri,F("#sl-osc2").value=Ji,F("#sl-hold2").value=bn,F("#rec-grid").checked=(()=>{try{let n=localStorage.getItem("recGrid");if(n!==null)return n==="1"}catch{}return!!wt&&F("#tg-grid").checked})(),tr(),F("#rec-preview").textContent=Pi?"Schlie\xDFen":"Vorschau"}F("#spin-rec").onclick=()=>{Fy(),kr("video")};F("#rec-preview").onclick=()=>{if(Pi){Nn();return}W.parts.length&&Ul(!0)};F("#rec-grid").onchange=n=>{try{localStorage.setItem("recGrid",n.target.checked?"1":"0")}catch{}};F("#rec-cancel").onclick=()=>{er&&(jp=!0)};F("#rec-start").onclick=()=>{jt=null,F("#rec-done").hidden=!0,By(Ks,+F("#rec-size").value).catch(n=>{console.error(n),st("Rendern fehlgeschlagen: "+n.message,5e3),Oy()})};function Oy(){er=!1,F("#rec-start").hidden=!1,F("#rec-progress").hidden=!0}var iy=()=>new Promise(n=>setTimeout(n,0));async function By(n,e){if(n==="mp4"&&typeof VideoEncoder>"u")throw new Error("MP4-Export wird von diesem Ger\xE4t nicht unterst\xFCtzt \u2013 bitte GIF w\xE4hlen");let t=Ny(),i=Gt.domElement.getBoundingClientRect(),s=Math.round(e/2)*2,r=Math.round(s*i.height/i.width/2)*2,o=null;if(n==="mp4"){for(let R of["avc1.640033","avc1.4d0033","avc1.42003e","avc1.42001f"])try{if((await VideoEncoder.isConfigSupported({codec:R,width:s,height:r,bitrate:8e6,framerate:t.fps})).supported){o=R;break}}catch{}if(!o)throw new Error("kein passender H.264-Encoder gefunden \u2013 bitte GIF oder kleinere Gr\xF6\xDFe w\xE4hlen")}er=!0,jp=!1,F("#rec-start").hidden=!0,F("#rec-done").hidden=!0,F("#rec-progress").hidden=!1;let a=F("#rec-bar"),l=F("#rec-label"),c=Gt.getPixelRatio(),u=Gt.getSize(new Re),f=Dt.target.clone(),h=ht.position.clone(),d=Al,m=qs,x=h.clone().sub(f),g=wt?wt.visible:!1;wt&&(wt.visible=F("#rec-grid").checked),Rl=t.scale;let p=0;Gt.setPixelRatio(1),Gt.setSize(s,r,!1);for(let R of[Lt,it])R.clearViewOffset();Lt.aspect=s/r,Lt.updateProjectionMatrix();let _=s/r,M=Or;it.left=-M*_,it.right=M*_,it.top=M,it.bottom=-M,it.updateProjectionMatrix();let y=document.createElement("canvas");y.width=s,y.height=r;let b=y.getContext("2d",{willReadFrequently:!0}),A=null,v=null,S=null,T=null,w=null;n==="gif"?A=(0,Qo.GIFEncoder)():(T=new f_({target:new sp,video:{codec:"avc",width:s,height:r,frameRate:t.fps},fastStart:"in-memory"}),S=new VideoEncoder({output:(R,L)=>T.addVideoChunk(R,L),error:R=>{w=R}}),S.configure({codec:o,width:s,height:r,bitrate:s>=1e3?16e6:8e6,framerate:t.fps}));let E=new D(0,0,1);try{for(let L=0;L<t.frames;L++){if(jp)throw new Error("abgebrochen");if(w)throw w;let C=L/t.fps,U=t.rotate?t.mode==="loop"?2*Math.PI*t.turns*L/t.frames:2*Math.PI*C/t.period:0;if(ht.position.copy(f).add(x.clone().applyAxisAngle(E,-U)),ht.lookAt(f),Al=d+U,qs=p+C,Br(),Gt.render(wn,ht),n==="gif"){b.drawImage(Gt.domElement,0,0);let O=b.getImageData(0,0,s,r).data;v||(v=(0,Qo.quantize)(O,256,{format:"rgb565"}));let k=(0,Qo.applyPalette)(O,v,"rgb565");A.writeFrame(k,s,r,{palette:L===0?v:void 0,delay:Math.round(1e3/t.fps),repeat:0})}else{let O=new VideoFrame(Gt.domElement,{timestamp:Math.round(L*1e6/t.fps),duration:Math.round(1e6/t.fps)});for(S.encode(O,{keyFrame:L%(t.fps*2)===0}),O.close();S.encodeQueueSize>6;)await new Promise(k=>setTimeout(k,5))}L%3===0&&(a.style.width=`${Math.round(L/t.frames*100)}%`,l.textContent=`Rendere Bild ${L+1} von ${t.frames} \u2026`,await iy())}l.textContent="Speichere \u2026",await iy();let R;n==="gif"?(A.finish(),R=new Blob([A.bytes()],{type:"image/gif"})):(await S.flush(),T.finalize(),R=new Blob([T.target.buffer],{type:"video/mp4"})),jt={blob:R,name:`${Wr()}_${t.mode==="loop"?"loop":Math.round(t.seconds)+"s"}.${n}`,mime:R.type},F("#rec-done-meta").textContent=`${n.toUpperCase()}, ${s} \xD7 ${r} px, ${qe(t.seconds,1)} s, ${qe(R.size/1048576,1)} MB`,F("#rec-done").hidden=!1}catch(R){if(R.message!=="abgebrochen")throw R;st("Rendern abgebrochen")}finally{if(S&&S.state!=="closed")try{S.close()}catch{}Gt.setPixelRatio(c),Gt.setSize(u.x,u.y),Lt.aspect=u.x/u.y,Lt.updateProjectionMatrix(),Nl(),Kh(),ht.position.copy(h),ht.lookAt(f),Dt.update(),Al=d,Rl=1,qs=m,wt&&(wt.visible=g),Br(),Oy(),ay.getDelta()}}async function ky(n,e,t,i){n.fileBegin(e,t);let s=3*256*1024;for(let r=0;r<i.size;r+=s){let o=await new Promise((a,l)=>{let c=new FileReader;c.onload=()=>a(c.result),c.onerror=l,c.readAsDataURL(i.slice(r,r+s))});n.fileChunk(o.slice(o.indexOf(",")+1))}}async function Ol(n,e,t){let i=window.AndroidBridge;if(i&&i.fileBegin){await ky(i,n,e,t),i.fileEnd();return}Ay(n,t)}F("#rec-save").onclick=()=>{jt&&Ol(jt.name,jt.mime,jt.blob)};F("#rec-share").onclick=()=>{let n=window.AndroidBridge;if(jt){if(n&&n.fileShareLast){ky(n,jt.name,jt.mime,jt.blob).then(()=>n.fileShareLast());return}navigator.canShare&&navigator.canShare({files:[new File([jt.blob],jt.name,{type:jt.mime})]})?navigator.share({files:[new File([jt.blob],jt.name,{type:jt.mime})]}).catch(()=>{}):st("Teilen nicht verf\xFCgbar \u2013 bitte speichern")}};window.__cad.renderLoop=By;window.__cad.getRec=()=>jt;function gm(){Nn(),F("#welcome").hidden=!1,F("#welcome .welcome-card").scrollTop=0,F("#welcome-ok").focus({preventScroll:!0})}function _m(){F("#welcome").hidden=!0;try{localStorage.setItem("welcomeSeen","1")}catch{}}F("#welcome-ok").onclick=_m;F("#welcome").addEventListener("click",n=>{n.target.id==="welcome"&&_m()});F("#btn-help-empty").onclick=gm;F("#btn-help-view").onclick=gm;{let n=window.handleBack;window.handleBack=()=>F("#welcome").hidden?n():(_m(),!0);let e=!1;try{e=localStorage.getItem("welcomeSeen")==="1"}catch{}e||gm()}var Ko=Object.fromEntries(Nh.map(([n])=>[n,!0]));try{Object.assign(Ko,JSON.parse(localStorage.getItem("cpSteps")||"{}"))}catch{}var sy=0,vs=[],NR={ok:["ok","In Ordnung"],warn:["warn","Fehler gefunden"],bad:["bad","Nicht druckfertig"]};function UR(){F("#cp-steps").innerHTML=Nh.map(([n,e,t],i)=>`<li><label><input type="checkbox" data-k="${n}" ${Ko[n]?"checked":""}><span><b>${i+1}. ${e}</b><small>${t}</small></span></label></li>`).join(""),F("#cp-steps").querySelectorAll("input").forEach(n=>n.onchange=()=>{Ko[n.dataset.k]=n.checked;try{localStorage.setItem("cpSteps",JSON.stringify(Ko))}catch{}})}UR();var Js=()=>+F("#cp-tol").value;function Es(){return W.parts.filter(n=>n.visible)}function zy(){let n=W.parts.length-Es().length;return n?`<p class="hint">${n} ausgeblendete${n===1?"s Teil wird":" Teile werden"} ignoriert.</p>`:""}function FR(){W.parts.length&&(Es().some(n=>!n.compilerCheck)?Bl():Ms())}function Bl(n){let e=++sy,t=Es();n&&t.forEach(r=>{r.compilerCheck=null});let i=0,s=()=>{if(e!==sy)return;let r=performance.now();for(;i<t.length&&performance.now()-r<60;){let o=t[i++];if(!o.compilerCheck)try{o.compilerCheck=xs(o.mesh.geometry,{tol:Js(),selfIntersect:F("#cp-self").checked,collectEdges:!0})}catch(a){console.error(a)}jo(o)}if(F("#cp-summary").innerHTML=`<p class="hint">Pr\xFCfe Teile \u2026 ${i}/${t.length}</p>`,i<t.length){setTimeout(s,0);return}Ms()};setTimeout(s,20)}var js=()=>F("#cp-form").checked;function jo(n){if(!js())return null;let e=n.mesh.geometry;if(!e.userData.formCheck)try{e.userData.formCheck=mx(e,n.brepFaces)}catch(t){console.error(t),e.userData.formCheck=null}return e.userData.formCheck}function Qp(){for(let n of W.parts){xm(n,"formMarks");let e=js()&&n.visible?jo(n):null;F("#cp-marks").checked&&e&&e.seg.length&&(n.formMarks=Hy(n,e.seg,16749824))}for(let n of W.parts){n.cpMarks&&(n.mesh.remove(n.cpMarks),n.cpMarks.geometry.dispose(),n.cpMarks=null);let e=n.compilerCheck;if(!F("#cp-marks").checked||!e||!e.markSegments||!e.markSegments.length)continue;let t=new Ct;t.setAttribute("position",new ot(e.markSegments,3)),n.cpMarks=new Ns(t,new Oi({color:16726843,depthTest:!1,transparent:!0})),n.cpMarks.renderOrder=5,n.cpMarks.raycast=()=>{},n.mesh.add(n.cpMarks)}At()}function xm(n,e){n[e]&&(n.mesh.remove(n[e]),n[e].geometry.dispose(),n[e].material.dispose(),n[e]=null,At())}function Hy(n,e,t){let i=new Ct;i.setAttribute("position",new ot(e,3));let s=new Ns(i,new Oi({color:t,depthTest:!1,transparent:!0}));return s.renderOrder=5,s.raycast=()=>{},n.mesh.add(s),s}function Ms(){let n=Es(),e=n.filter(o=>o.compilerCheck&&o.compilerCheck.level!=="ok"),t=n.filter(o=>o.repaired).length;if(!n.length){F("#cp-summary").innerHTML='<p class="hint">Alle Teile sind ausgeblendet.</p>',F("#cp-list").innerHTML="",Qp();return}let i=js()?n.reduce((o,a)=>{let l=jo(a);return o+(l?l.findings.filter(c=>!c.more).length:0)},0):0,s=js()?n.filter(o=>{let a=jo(o);return a&&!a.brep}).length:0;F("#cp-summary").innerHTML=`${js()?`<p class="hint">Formfehler: ${i?`${i} Stelle(n) gefunden, orange markiert`:"keine gefunden"}${s?`, ${s} Teil(e) ohne B-rep-Fl\xE4chen nicht pr\xFCfbar`:""}. Nur erkannt, nichts ge\xE4ndert.</p>`:""}<div class="pr-badge ${e.length?"warn":"ok"}">${e.length?`${e.length} von ${n.length} Teilen mit Fehlern`:`Alle ${n.length} Teile in Ordnung`}</div>${zy()}${t?`<p class="hint">${t} Teil(e) repariert \u2013 Anzeige und Export nutzen das reparierte Netz.</p>`:""}`;let r=F("#cp-list");r.innerHTML="";for(let o of n){let a=o.compilerCheck,l=document.createElement("li"),c=a?NR[a.level]:["","\u2026"];l.innerHTML=`<div class="prow"><span class="swatch" style="background:#${o.color.getHexString()}"></span><span class="pname"></span><span class="pr-badge mini-badge ${c[0]}">${o.repaired?"Repariert \xB7 ":""}${c[1]}</span></div>
      <ul class="cp-issues">${a?a.issues.map(h=>`<li class="${h.level}">${h.text}</li>`).join(""):""}${BR(o)}</ul>
      <div class="cp-meta">${a?`${a.tris.toLocaleString("de-DE")} Dreiecke \xB7 ${a.shells} K\xF6rper \xB7 ${qe(a.volume/1e3,2)} cm\xB3`:""}</div>
      <div class="cp-btns"><button class="mini show">Zeigen</button>${a&&a.level!=="ok"?'<button class="mini fix">Reparieren</button>':""}${o.repaired?'<button class="mini undo">Original</button>':""}</div>`,l.querySelector(".pname").textContent=o.name,l.querySelector(".show").onclick=()=>{Dn(o),Qs(ea([o]))};let u=l.querySelector(".fix");u&&(u.onclick=()=>{vm(o),Ms()});let f=l.querySelector(".undo");f&&(f.onclick=()=>{Sm(o),Ms()}),r.appendChild(l)}F("#cp-log").textContent=vs.length?vs.join(`
`):"Noch nichts repariert.",Qp()}function OR(n,e,t){n.edges&&(n.mesh.remove(n.edges),n.edges.geometry.dispose(),n.edges.material.dispose(),n.edges=null),n.mesh.geometry=e,t&&(n.mesh.material=t),n.print=null,Ci(n),W.edges&&Yh(),At()}var di="rep",nf=()=>W.parts.some(n=>n.repGeometry);function sf(n){if(!n.repGeometry)return;let e=di==="rep",t=Array.isArray(n.origMaterial)?n.origMaterial[0]:n.origMaterial;OR(n,e?n.repGeometry:n.origGeometry,e?t:n.origMaterial),n.brepFaces=e?n.repBrepFaces:n.origBrepFaces,n.compilerCheck=e?n.checkRep:n.checkOrig,n.repaired=e?n.repInfo:null}function ym(n){di=n,W.parts.forEach(sf),na(),Pn==="compiler"&&Ms(),Pn==="print"?Ur():Ln=null,bs()}function na(){let n=nf();document.querySelectorAll(".variant-seg").forEach(e=>{e.hidden=!n,e.querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===di))})}document.querySelectorAll(".variant-seg button").forEach(n=>n.onclick=()=>ym(n.dataset.v));function vm(n){let e=n.origGeometry||n.mesh.geometry,t=n.checkOrig||n.compilerCheck||xs(e,{tol:Js()}),i;try{i=Ml(e,Ko,{tol:Js(),brepFaces:n.origBrepFaces||n.brepFaces})}catch(o){console.error(o),st("Reparatur fehlgeschlagen: "+o.message,5e3);return}n.origGeometry||(n.origGeometry=n.mesh.geometry,n.origMaterial=n.mesh.material,n.origBrepFaces=n.brepFaces,n.checkOrig=t),n.repGeometry&&n.repGeometry.dispose(),n.repGeometry=i.geometry,n.repBrepFaces=null,n.checkRep=xs(i.geometry,{tol:Js(),selfIntersect:F("#cp-self").checked,collectEdges:!0}),n.repInfo={log:i.log},di="rep",sf(n),vs.push(`# ${n.name}`);for(let o of i.log)vs.push(`${o.cmd.padEnd(42)} \u2192 ${o.res}`);let s=t,r=n.checkRep;vs.push(`check()${" ".repeat(35)} \u2192 offene Kanten ${s.openEdges}\u2192${r.openEdges}, nicht-mannigfaltig ${s.nonManifold}\u2192${r.nonManifold}, umgedreht ${s.flippedEdges}\u2192${r.flippedEdges}, Splitter ${s.slivers}\u2192${r.slivers}`),vs.push(""),na()}function Sm(n){if(!n.repGeometry)return;let e=n.repGeometry;di="orig",sf(n),di="rep",e.dispose(),n.repGeometry=null,n.repBrepFaces=null,n.checkRep=null,n.repInfo=null,n.repaired=null,n.compilerCheck=n.checkOrig,n.origGeometry=null,n.origMaterial=null,n.checkOrig=null,vs.push(`# ${n.name}
restore_original()${" ".repeat(25)} \u2192 Reparatur verworfen
`),na()}F("#cp-check").onclick=()=>Bl(!0);F("#cp-tol").onchange=()=>Bl(!0);F("#cp-self").onchange=()=>Bl(!0);F("#cp-marks").onchange=Qp;try{F("#cp-form").checked=localStorage.getItem("cpForm")==="1"}catch{}F("#cp-form").onchange=()=>{try{localStorage.setItem("cpForm",js()?"1":"0")}catch{}Ms()};function BR(n){let e=jo(n);return e?e.brep?e.findings.map(t=>`<li class="form">${t.text.replace(/[&<>]/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[i])}</li>`).join(""):'<li class="form">Formfehler: nur mit B-rep-Fl\xE4chen pr\xFCfbar (Original-STEP, nicht das Compiler-Netz).</li>':""}F("#cp-fix-all").onclick=async()=>{di==="orig"&&nf()&&ym("rep");let n=Es().filter(t=>{let i=t.checkOrig||t.compilerCheck;return i&&i.level!=="ok"});if(!n.length){st("Keine Fehler zu reparieren");return}Li("Repariere \u2026");for(let t=0;t<n.length;t++)jh(`Repariere ${t+1}/${n.length}: ${n[t].name}`),await new Promise(i=>setTimeout(i,0)),vm(n[t]);ws(),Ms();let e=n.filter(t=>t.compilerCheck.level!=="ok").length;st(e?`${n.length-e} von ${n.length} Teilen fehlerfrei, Rest siehe Liste`:`${n.length} Teile repariert`,4e3)};F("#cp-restore-all").onclick=()=>{W.parts.filter(n=>n.repaired).forEach(Sm),Ms()};function rf(){let n=new Map;return W.parts.filter(e=>e.visible).map(e=>{let t=(n.get(e.name)||0)+1;return n.set(e.name,t),{part:e,name:t>1?`${e.name} (${t})`:e.name,geometry:e.mesh.geometry,color:e.color.getHexString(),closed:!e.compilerCheck||e.compilerCheck.openEdges===0}})}function of(){return`${Wr().replace(/_repariert$/,"")}${W.parts.some(n=>n.repaired)?"_repariert":""}`}async function Vy(){let n=rf();if(!n.length)return null;Li("Schreibe STEP \u2026"),await new Promise(e=>setTimeout(e,30));try{let e={weld:!0,degenerate:!0,duplicates:!0};for(let t of n)t.part.repGeometry&&di==="rep"||(t.geometry=Ml(t.geometry,e,{tol:Js()}).geometry);return Vp(n,of())}finally{ws()}}F("#cp-step").onclick=async()=>{let n=await Vy();n&&Ol(`${of()}.step`,"model/step",new Blob([n],{type:"model/step"}))};F("#cp-reload").onclick=async()=>{di==="orig"&&nf()&&ym("rep");let n=rf();if(!n.length)return;let e=await Vy();if(e){Li("OpenCascade liest die reparierte STEP-Datei \u2026");try{let t=await cy("step",new TextEncoder().encode(e).buffer,F("#sel-quality").value),i=new Map;for(let a of uy(t))i.has(a.name)||i.set(a.name,[]),i.get(a.name).push(a);let s=n.map(a=>{let l=i.get(a.name);if(!l)throw new Error(`Teil \u201E${a.name}\u201C fehlt in der STEP-Datei`);let c=l.length===1?l[0].geometry:zd(l.map(u=>(u.geometry.clearGroups(),u.geometry)));return{p:a.part,geometry:c,brepFaces:l.length===1?l[0].brepFaces:null}}),r=s.filter(a=>!(a.geometry.index?a.geometry.index.count:a.geometry.attributes.position.count));if(r.length)throw new Error(`OpenCascade konnte ${r.length} K\xF6rper nicht vernetzen (Datei zu gro\xDF). Die Ansicht bleibt beim Compiler-Netz.`);let o=0;s.forEach(a=>{let l=a.p;{let c=Hp(a.geometry,a.brepFaces);a.geometry.dispose(),a.geometry=c}l.origGeometry||(l.origGeometry=l.mesh.geometry,l.origMaterial=l.mesh.material,l.origBrepFaces=l.brepFaces,l.checkOrig=l.checkOrig||l.compilerCheck),l.repGeometry&&l.repGeometry!==a.geometry&&l.repGeometry.dispose(),l.repGeometry=a.geometry,l.repBrepFaces=a.brepFaces||null,l.checkRep=xs(a.geometry,{tol:Js(),collectEdges:!0}),l.repInfo=Object.assign({},l.repInfo||{log:[]},{fromStep:!0}),o++}),di="rep",W.parts.forEach(sf),vs.push(`# alle sichtbaren Teile
export_step() + read_step(OpenCascade)${" ".repeat(4)} \u2192 ${o} K\xF6rper neu eingelesen, Ansicht zeigt jetzt die STEP-Fassung
`),na(),Ms(),bs(),st(`${o} Teile aus der reparierten STEP-Datei eingelesen`,3500)}catch(t){console.error(t),st("Neu einlesen fehlgeschlagen: "+t.message,5e3)}finally{ws()}}};async function kR(){if(!Ln||!Ln.results.length)return null;let n=Fh(Ln.results),e=Ln.results.filter(({p:t})=>n.get(t)!=="reference");if(!e.length)return null;Li("Schreibe STEP in Drucklage \u2026"),await new Promise(t=>setTimeout(t,30));try{let t=new Map,i={weld:!0,degenerate:!0,duplicates:!0},s=[],r=null;if(ys){if(ys.brep===void 0){jh("Lese CAD-Fl\xE4chen der STEP-Datei \u2026"),await new Promise(l=>setTimeout(l,0));try{ys.brep=Lx(ys.text)}catch(l){console.warn("B-rep",l),ys.brep=null}}r=ys.brep}let o=new Set,a=0;for(let{p:l,r:c}of e){let u=Ml(l.mesh.geometry,i,{tol:Js()}).geometry;u.computeBoundingBox();let f=l.origGeometry||l.mesh.geometry;f.boundingBox||f.computeBoundingBox();let h=r?Fx(r,l.name,f.boundingBox,o):null,d=new Le,m=c.bestOrientation,x=m.turn?Uh[m.up.join(",")]:null;x&&d.copy(x.axis==="X"?new Le().makeRotationX(Wn.degToRad(x.deg)):new Le().makeRotationY(Wn.degToRad(x.deg))),u.applyMatrix4(d),u.computeBoundingBox();let g=u.boundingBox,p=new Le().makeTranslation(a-g.min.x,-(g.min.y+g.max.y)/2,-g.min.z);u.applyMatrix4(p),d.premultiply(p),a+=g.max.x-g.min.x+6;let _=(t.get(l.name)||0)+1;t.set(l.name,_),s.push({part:l,name:_>1?`${l.name} (${_})`:l.name,geometry:u,color:l.color.getHexString(),closed:c.facts.openEdges===0,turned:!!x,brep:h?Ox(r,h,d):null})}return{text:Vp(s,`${Wr()} Druckteile in Drucklage`),items:s,width:a-6,exact:s.filter(l=>l.brep).length}}finally{ws()}}F("#btn-step-print").onclick=async()=>{if(!Ln){st("Auswertung l\xE4uft noch \u2026");return}let n;try{n=await kR()}catch(i){console.error(i),st("Export fehlgeschlagen: "+i.message,5e3);return}if(!n){st("Keine Druckteile sichtbar");return}Ol(`${Wr()}_Drucklage.step`,"model/step",new Blob([n.text],{type:"model/step"}));let e=n.items.filter(i=>i.turned).length,t=n.exact===n.items.length?"CAD-Fl\xE4chen":n.exact?`${n.exact} mit CAD-Fl\xE4chen, Rest als Netz`:"als Dreiecksnetz";st(`${n.items.length} Teile, ${e} gedreht \xB7 Platte ca. ${qe(n.width,0)} mm breit \xB7 ${t}`,4500)};F("#cp-3mf").onclick=()=>{let n=rf();n.length&&Ol(`${of()}.3mf`,"model/3mf",bx(n))};F("#cp-stl").onclick=()=>{let n=rf();n.length&&Ol(`${of()}.stl`,"model/stl",Mx(n))};function Gy(){W.parts.length&&(Pi&&Ul(!1),Nn(),W.measuring&&am(!1),hy(),zn="",ys=null,Ln=null,Ys=null,jt=null,F("#file-name").textContent="Keine Datei ge\xF6ffnet",bs(),F("#empty-state").hidden=!1,document.body.classList.add("no-model"),na(),Ry(fm),Fl(),At(),st("Ansicht geleert"))}F("#btn-close-file").onclick=Gy;F("#btn-close-top").onclick=Gy;function Wy(){let n=Js(),e=o=>{if(!o)return null;let{markSegments:a,issues:l,...c}=o;return{...c,issues:(l||[]).map(u=>({level:u.level,code:u.code,text:u.text}))}},t=Es().map(o=>{let a=o.origGeometry||o.mesh.geometry,l=o.checkOrig||(o.repGeometry?null:o.compilerCheck)||xs(a,{tol:n}),c={name:o.name,step_path:(o.path||[]).join(" / "),visible:o.visible!==!1,original:{check:e(l),defects:l.level==="ok"?null:Gp(a,{tol:n})}};if(o.repGeometry){let f=o.checkRep||xs(o.repGeometry,{tol:n});c.repaired={from_step_reload:!!(o.repInfo&&o.repInfo.fromStep),log:(o.repInfo&&o.repInfo.log||[]).map(h=>`${h.cmd} \u2192 ${h.res}`),check:e(f),defects:f.level==="ok"?null:Gp(o.repGeometry,{tol:n})}}c.status=c.repaired?c.repaired.check.level:c.original.check.level;let u=jo(o);return u&&(c.form_defects=u.brep?gx(u):"nicht pr\xFCfbar (keine B-rep-Fl\xE4chen)"),c}),i={schema:"jannis-cad/compiler-analysis@1",app_version:Ey,created:new Date().toISOString(),source_file:zn||null,units:"mm (Koordinaten wie in der STEP-Datei)",settings:{form_check:js()?{enabled:!0,...Fp,note:"Nur erkannt und markiert, nichts ge\xE4ndert. Beulen an Rundung/Aussparung werden noch nicht gepr\xFCft."}:{enabled:!1},weld_tolerance_mm:n,repair_steps:Object.fromEntries(Nh.map(([o,a])=>[o,{enabled:!!Ko[o],name:a}])),self_intersection_check:F("#cp-self").checked},summary:{parts:t.length,hidden_parts_ignored:W.parts.length-t.length,with_errors_original:t.filter(o=>o.original.check.level!=="ok").length,repaired:t.filter(o=>o.repaired).length,with_errors_now:t.filter(o=>o.status!=="ok").length},legend:{open_edge_loops:"R\xE4nder von L\xF6chern im Netz (Kante geh\xF6rt nur zu 1 Fl\xE4che). center_mm/size_mm = Lage und Ausdehnung des Lochs.",non_manifold_clusters:"Kanten mit mehr als 2 Fl\xE4chen (z. B. zwei K\xF6rper ber\xFChren sich an einer Kante, innere W\xE4nde), in 1-mm-Zellen gruppiert.",slivers:"Winzige lose Teilk\xF6rper (Bruchst\xFCcke) im Teil.",inverted_bodies:"Geschlossene K\xF6rper, deren Normalen nach innen zeigen.",issues:"level bad = verhindert sauberes Slicen, warn = pr\xFCfen, info = harmlos.",form_defects:"Formfehler (nur wenn eingeschaltet): THIN_RIDGE = d\xFCnner Grat (sliver_face = schmaler Fl\xE4chenstreifen, knife_edge = spitze konvexe Kante), MINI_STEP = parallele ebene Fl\xE4chen mit kleinem Versatz (offset_seam < 0,01 mm, mini_step bis 0,3 mm). brep_face_index wie TopExp_Explorer / CadQuery shape.Faces()."},parts:t},s=t.filter(o=>o.status!=="ok"||Array.isArray(o.form_defects)&&o.form_defects.length),r=[];r.push(`# Compiler-Auswertung: ${zn||"Modell"}`,""),r.push("## Auftrag an Claude",""),r.push("Du bekommst die Netzpr\xFCfung meines Jannis-CAD-Compilers f\xFCr ein 3D-Druck-Modell (Bambu Lab A1, PLA, 0,4-mm-D\xFCse). Die Original-STEP-Datei h\xE4nge ich an."),r.push("1. Erkl\xE4re f\xFCr jedes Teil mit Status `bad` oder `warn`, was der Fehler konstruktiv bedeutet und ob er den Druck st\xF6rt."),r.push("2. Korrigiere die Ursachen direkt in der STEP-Geometrie (B-Rep, z. B. mit OCP/CadQuery), nicht nur im Dreiecksnetz. Nutze die Orte in `defects` (mm, Koordinaten der STEP-Datei)."),r.push("3. \xC4ndere keine Ma\xDFe, Radien oder Lochkanten, die nicht betroffen sind. Teile mit Status `ok` bleiben unver\xE4ndert."),r.push("4. Liefere eine neue STEP-Datei mit gleicher Baugruppenstruktur und Namen, plus eine kurze Liste, was du wo ge\xE4ndert hast. Pr\xFCfe vorher: 0 offene Kanten, 0 nicht-mannigfaltige Kanten pro Druckteil."),js()&&r.push("5. Formfehler (`form_defects`): schmale Fl\xE4chenstreifen und spitze Grate entfernen bzw. verschmelzen, versetzte Fl\xE4chen b\xFCndig machen (z. B. ShapeUpgrade_UnifySameDomain, Toleranz 1e-4). Pr\xFCfe je Stelle, ob sie gewollt ist (Fase, Absatz), und frag nach, bevor du gewollte Formen \xE4nderst."),r.push(""),r.push("## \xDCbersicht",""),r.push(`Teile: ${i.summary.parts} \xB7 mit Fehlern (Original): ${i.summary.with_errors_original} \xB7 repariert: ${i.summary.repaired} \xB7 mit Fehlern jetzt: ${i.summary.with_errors_now} \xB7 Verschwei\xDF-Toleranz ${n} mm`,""),s.length||r.push("Alle Teile sind wasserdicht und mannigfaltig.","");for(let o of s){let a=o.repaired||o.original;r.push(`### ${o.name} \u2013 ${o.status}${o.repaired?" (nach Reparatur)":""}`),o.step_path&&r.push(`STEP-Pfad: ${o.step_path}`);for(let c of a.check.issues)c.level!=="ok"&&r.push(`- [${c.level}] ${c.text}`);let l=a.defects;if(l){for(let c of l.open_edge_loops.items.slice(0,5))r.push(`  - Loch bei (${c.center_mm.join(", ")}) mm, Gr\xF6\xDFe ${c.size_mm.join(" \xD7 ")} mm, ${c.edges} Kanten`);for(let c of l.non_manifold_clusters.items.slice(0,5))r.push(`  - Nicht-mannigfaltig bei (${c.center_mm.join(", ")}) mm, ${c.edges} Kanten, bis ${c.faces_at_edge} Fl\xE4chen je Kante`);for(let c of l.slivers.items.slice(0,3))r.push(`  - Splitter bei (${c.center_mm.join(", ")}) mm, ${c.triangles} Dreiecke`);for(let c of l.inverted_bodies.items.slice(0,3))r.push(`  - Umgedrehter K\xF6rper bei (${c.center_mm.join(", ")}) mm`)}if(Array.isArray(o.form_defects))for(let c of o.form_defects)r.push(`- [Form] ${c.text}${c.center_mm?` bei (${c.center_mm.join(", ")}) mm`:""}${c.brep_face_index!==null&&c.brep_face_index!==void 0?`, Fl\xE4che ${[].concat(c.brep_face_index).join("/")}`:""}`);if(o.repaired&&o.repaired.log.length){r.push("  Reparaturprotokoll:");for(let c of o.repaired.log)r.push(`    ${c}`)}r.push("")}return r.push("## Daten (JSON)","","```json",JSON.stringify(i,null,1),"```",""),r.join(`
`)}F("#cp-claude").onclick=()=>{if(!W.parts.length){st("Keine Datei ge\xF6ffnet");return}if(!Es().length){st("Alle Teile sind ausgeblendet");return}Li("Erstelle Compiler-Auswertung \u2026"),setTimeout(()=>{try{hm(`${Wr()}_compiler-auswertung.md`,"text/markdown",Wy())}catch(n){console.error(n),st("Export fehlgeschlagen: "+n.message,5e3)}finally{ws()}},30)};window.__cad.compilerExport=Wy;window.__cad.compiler={inspectGeometry:xs,repairGeometry:Ml,repairPart:vm,restorePart:Sm,runCompilerCheck:Bl,buildReportData:()=>um()};function af(){let n=!Xs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));for(let e of[F("#fab-explode"),F("#spin-explode")])e.classList.toggle("on",n),e.setAttribute("aria-label",n?"Explosion ausschalten":"Explosion einschalten")}function $y(){if(!W.parts.length)return;let n=!Xs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));n?(W.explode>0&&(Kp=W.explode),Xs=!0,W.explode=0):(Xs=!1,W.explode=Kp||50),F("#sl-explode2").value=W.explode,Vr(),af(),st(n?"Explosion aus":"Explosion an",1200)}F("#fab-explode").onclick=$y;F("#spin-explode").onclick=$y;for(let n of["#sl-explode2"])F(n).addEventListener("input",()=>{Xs=!1,af()});window.__cad.getRec=()=>jt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
