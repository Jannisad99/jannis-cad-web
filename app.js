(()=>{var Fy=Object.create;var Am=Object.defineProperty;var Oy=Object.getOwnPropertyDescriptor;var By=Object.getOwnPropertyNames;var ky=Object.getPrototypeOf,zy=Object.prototype.hasOwnProperty;var Hy=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Vy=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of By(e))!zy.call(n,s)&&s!==t&&Am(n,s,{get:()=>e[s],enumerable:!(i=Oy(e,s))||i.enumerable});return n};var Gy=(n,e,t)=>(t=n!=null?Fy(ky(n)):{},Vy(e||!n||!n.__esModule?Am(t,"default",{value:n,enumerable:!0}):t,n));var G0=Hy(Bd=>{var N0=Object.defineProperty,$E=n=>N0(n,"__esModule",{value:!0}),XE=(n,e)=>{for(var t in e)N0(n,t,{get:e[t],enumerable:!0})};$E(Bd);XE(Bd,{GIFEncoder:()=>H0,applyPalette:()=>tT,default:()=>uT,nearestColor:()=>rT,nearestColorIndex:()=>k0,nearestColorIndexWithDistance:()=>z0,prequantize:()=>eT,quantize:()=>jE,snapColorsToPalette:()=>sT});var qE={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function U0(n=256){let e=0,t=new Uint8Array(n);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(s){i(e+1),t[e]=s,e++},writeBytes(s,r=0,o=s.length){i(e+o);for(let a=0;a<o;a++)t[e++]=s[a+r]},writeBytesView(s,r=0,o=s.byteLength){i(e+o),t.set(s.subarray(r,r+o),e),e+=o}};function i(s){var r=t.length;if(r>=s)return;var o=1024*1024;s=Math.max(s,r*(r<o?2:1.125)>>>0),r!=0&&(s=Math.max(s,256));let a=t;t=new Uint8Array(s),e>0&&t.set(a.subarray(0,e),0)}}var Ud=12,I0=5003,YE=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function ZE(n,e,t,i,s=U0(512),r=new Uint8Array(256),o=new Int32Array(I0),a=new Int32Array(I0)){let l=o.length,c=Math.max(2,i);r.fill(0),a.fill(0),o.fill(-1);let h=0,u=0,f=c+1,d=f,m=!1,x=d,g=(1<<x)-1,p=1<<f-1,_=p+1,S=p+2,v=0,b=t[0],T=0;for(let A=l;A<65536;A*=2)++T;T=8-T,s.writeByte(c),M(p);let y=t.length;for(let A=1;A<y;A++)e:{let E=t[A],w=(E<<Ud)+b,C=E<<T^b;if(o[C]===w){b=a[C];break e}let L=C===0?1:l-C;for(;o[C]>=0;)if(C-=L,C<0&&(C+=l),o[C]===w){b=a[C];break e}M(b),b=E,S<1<<Ud?(a[C]=S++,o[C]=w):(o.fill(-1),S=p+2,m=!0,M(p))}return M(b),M(_),s.writeByte(0),s.bytesView();function M(A){for(h&=YE[u],u>0?h|=A<<u:h=A,u+=x;u>=8;)r[v++]=h&255,v>=254&&(s.writeByte(v),s.writeBytesView(r,0,v),v=0),h>>=8,u-=8;if((S>g||m)&&(m?(x=d,g=(1<<x)-1,m=!1):(++x,g=x===Ud?1<<x:(1<<x)-1)),A==_){for(;u>0;)r[v++]=h&255,v>=254&&(s.writeByte(v),s.writeBytesView(r,0,v),v=0),h>>=8,u-=8;v>0&&(s.writeByte(v),s.writeBytesView(r,0,v),v=0)}}}var KE=ZE;function F0(n,e,t){return n<<8&63488|e<<2&992|t>>3}function O0(n,e,t,i){return n>>4|e&240|(t&240)<<4|(i&240)<<8}function B0(n,e,t){return n>>4<<8|e&240|t>>4}function Bh(n,e,t){return n<e?e:n>t?t:n}function $a(n){return n*n}function L0(n,e,t){var i=0,s=1e100;let r=n[e],o=r.cnt,a=r.ac,l=r.rc,c=r.gc,h=r.bc;for(var u=r.fw;u!=0;u=n[u].fw){let d=n[u],m=d.cnt,x=o*m/(o+m);if(!(x>=s)){var f=0;t&&(f+=x*$a(d.ac-a),f>=s)||(f+=x*$a(d.rc-l),!(f>=s)&&(f+=x*$a(d.gc-c),!(f>=s)&&(f+=x*$a(d.bc-h),!(f>=s)&&(s=f,i=u))))}}r.err=s,r.nn=i}function Fd(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function JE(n,e){let t=e==="rgb444"?4096:65536,i=new Array(t),s=n.length;if(e==="rgba4444")for(let r=0;r<s;++r){let o=n[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255,u=O0(h,c,l,a),f=u in i?i[u]:i[u]=Fd();f.rc+=h,f.gc+=c,f.bc+=l,f.ac+=a,f.cnt++}else if(e==="rgb444")for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=B0(c,l,a),u=h in i?i[h]:i[h]=Fd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}else for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=F0(c,l,a),u=h in i?i[h]:i[h]=Fd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}return i}function jE(n,e,t={}){let{format:i="rgb565",clearAlpha:s=!0,clearAlphaColor:r=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=t;if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(n.buffer),c=t.useSqrt!==!1,h=i==="rgba4444",u=JE(l,i),f=u.length,d=f-1,m=new Uint32Array(f+1);for(var x=0,p=0;p<f;++p){let F=u[p];if(F!=null){var g=1/F.cnt;h&&(F.ac*=g),F.rc*=g,F.gc*=g,F.bc*=g,u[x++]=F}}$a(e)/x<.022&&(c=!1);for(var p=0;p<x-1;++p)u[p].fw=p+1,u[p+1].bk=p,c&&(u[p].cnt=Math.sqrt(u[p].cnt));c&&(u[p].cnt=Math.sqrt(u[p].cnt));var _,S,v;for(p=0;p<x;++p){L0(u,p,!1);var b=u[p].err;for(S=++m[0];S>1&&(v=S>>1,!(u[_=m[v]].err<=b));S=v)m[S]=_;m[S]=p}var T=x-e;for(p=0;p<T;){for(var y;;){var M=m[1];if(y=u[M],y.tm>=y.mtm&&u[y.nn].mtm<=y.tm)break;y.mtm==d?M=m[1]=m[m[0]--]:(L0(u,M,!1),y.tm=p);var b=u[M].err;for(S=1;(v=S+S)<=m[0]&&(v<m[0]&&u[m[v]].err>u[m[v+1]].err&&v++,!(b<=u[_=m[v]].err));S=v)m[S]=_;m[S]=M}var A=u[y.nn],E=y.cnt,w=A.cnt,g=1/(E+w);h&&(y.ac=g*(E*y.ac+w*A.ac)),y.rc=g*(E*y.rc+w*A.rc),y.gc=g*(E*y.gc+w*A.gc),y.bc=g*(E*y.bc+w*A.bc),y.cnt+=A.cnt,y.mtm=++p,u[A.bk].fw=A.fw,u[A.fw].bk=A.bk,A.mtm=d}let C=[];var L=0;for(p=0;;++L){let R=Bh(Math.round(u[p].rc),0,255),F=Bh(Math.round(u[p].gc),0,255),B=Bh(Math.round(u[p].bc),0,255),z=255;h&&(z=Bh(Math.round(u[p].ac),0,255),a&&(z=z<=(typeof a=="number"?a:127)?0:255),s&&z<=o&&(R=F=B=r,z=0));let J=h?[R,F,B,z]:[R,F,B];if(QE(C,J)||C.push(J),(p=u[p].fw)==0)break}return C}function QE(n,e){for(let t=0;t<n.length;t++){let i=n[t],s=i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2],r=i.length>=4&&e.length>=4?i[3]===e[3]:!0;if(s&&r)return!0}return!1}function zh(n,e){var t=0,i;for(i=0;i<n.length;i++){let s=n[i]-e[i];t+=s*s}return t}function kh(n,e){return e>1?Math.round(n/e)*e:n}function eT(n,{roundRGB:e=5,roundAlpha:t=10,oneBitAlpha:i=null}={}){let s=new Uint32Array(n.buffer);for(let r=0;r<s.length;r++){let o=s[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255;a=kh(a,t),i&&(a=a<=(typeof i=="number"?i:127)?0:255),h=kh(h,e),c=kh(c,e),l=kh(l,e),s[r]=a<<24|l<<16|c<<8|h<<0}}function tT(n,e,t="rgb565"){if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let i=new Uint32Array(n.buffer),s=i.length,r=t==="rgb444"?4096:65536,o=new Uint8Array(s),a=new Array(r),l=t==="rgba4444";if(t==="rgba4444")for(let c=0;c<s;c++){let h=i[c],u=h>>24&255,f=h>>16&255,d=h>>8&255,m=h&255,x=O0(m,d,f,u),g=x in a?a[x]:a[x]=nT(m,d,f,u,e);o[c]=g}else{let c=t==="rgb444"?B0:F0;for(let h=0;h<s;h++){let u=i[h],f=u>>16&255,d=u>>8&255,m=u&255,x=c(m,d,f),g=x in a?a[x]:a[x]=iT(m,d,f,e);o[h]=g}}return o}function nT(n,e,t,i,s){let r=0,o=1e100;for(let a=0;a<s.length;a++){let l=s[a],c=l[3],h=mr(c-i);if(h>o)continue;let u=l[0];if(h+=mr(u-n),h>o)continue;let f=l[1];if(h+=mr(f-e),h>o)continue;let d=l[2];h+=mr(d-t),!(h>o)&&(o=h,r=a)}return r}function iT(n,e,t,i){let s=0,r=1e100;for(let o=0;o<i.length;o++){let a=i[o],l=a[0],c=mr(l-n);if(c>r)continue;let h=a[1];if(c+=mr(h-e),c>r)continue;let u=a[2];c+=mr(u-t),!(c>r)&&(r=c,s=o)}return s}function sT(n,e,t=5){if(!n.length||!e.length)return;let i=n.map(o=>o.slice(0,3)),s=t*t,r=n[0].length;for(let o=0;o<e.length;o++){let a=e[o];a.length<r?a=[a[0],a[1],a[2],255]:a.length>r?a=a.slice(0,3):a=a.slice();let l=z0(i,a.slice(0,3),zh),c=l[0],h=l[1];h>0&&h<=s&&(n[c]=a)}}function mr(n){return n*n}function k0(n,e,t=zh){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return s}function z0(n,e,t=zh){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return[s,i]}function rT(n,e,t=zh){return n[k0(n,e,t)]}function H0(n={}){let{initialCapacity:e=4096,auto:t=!0}=n,i=U0(e),s=5003,r=new Uint8Array(256),o=new Int32Array(s),a=new Int32Array(s),l=!1;return{reset(){i.reset(),l=!1},finish(){i.writeByte(qE.trailer)},bytes(){return i.bytes()},bytesView(){return i.bytesView()},get buffer(){return i.buffer},get stream(){return i},writeHeader:c,writeFrame(h,u,f,d={}){let{transparent:m=!1,transparentIndex:x=0,delay:g=0,palette:p=null,repeat:_=0,colorDepth:S=8,dispose:v=-1}=d,b=!1;if(t?l||(b=!0,c(),l=!0):b=!!d.first,u=Math.max(0,Math.floor(u)),f=Math.max(0,Math.floor(f)),b){if(!p)throw new Error("First frame must include a { palette } option");aT(i,u,f,p,S),D0(i,p),_>=0&&lT(i,_)}let T=Math.round(g/10);oT(i,v,T,m,x);let y=!!p&&!b;cT(i,u,f,y?p:null),y&&D0(i,p),hT(i,h,u,f,S,r,o,a)}};function c(){V0(i,"GIF89a")}}function oT(n,e,t,i,s){n.writeByte(33),n.writeByte(249),n.writeByte(4),s<0&&(s=0,i=!1);var r,o;i?(r=1,o=2):(r=0,o=0),e>=0&&(o=e&7),o<<=2,n.writeByte(0|o|0|r),Os(n,t),n.writeByte(s||0),n.writeByte(0)}function aT(n,e,t,i,s=8){let a=Od(i.length)-1,l=128|s-1<<4|0|a,c=0,h=0;Os(n,e),Os(n,t),n.writeBytes([l,c,h])}function lT(n,e){n.writeByte(33),n.writeByte(255),n.writeByte(11),V0(n,"NETSCAPE2.0"),n.writeByte(3),n.writeByte(1),Os(n,e),n.writeByte(0)}function D0(n,e){let t=1<<Od(e.length);for(let i=0;i<t;i++){let s=[0,0,0];i<e.length&&(s=e[i]),n.writeByte(s[0]),n.writeByte(s[1]),n.writeByte(s[2])}}function cT(n,e,t,i){if(n.writeByte(44),Os(n,0),Os(n,0),Os(n,e),Os(n,t),i){let o=Od(i.length)-1;n.writeByte(128|o)}else n.writeByte(0)}function hT(n,e,t,i,s=8,r,o,a){KE(t,i,e,s,n,r,o,a)}function Os(n,e){n.writeByte(e&255),n.writeByte(e>>8&255)}function V0(n,e){for(var t=0;t<e.length;t++)n.writeByte(e.charCodeAt(t))}function Od(n){return Math.max(Math.ceil(Math.log2(n)),1)}var uT=H0});var Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},og=0,Of=1,ag=2;var Da=1,lg=2,_o=3,xi=0,_n=1,hn=2,hr=0,xo=1,Bf=2,kf=3,zf=4,cg=5;var ur=100,hg=101,ug=102,fg=103,dg=104,pg=200,mg=201,gg=202,_g=203,Hf=204,Vf=205,xg=206,yg=207,vg=208,Sg=209,Mg=210,bg=211,wg=212,Eg=213,Tg=214,cc=0,hc=1,uc=2,ro=3,fc=4,dc=5,pc=6,mc=7,Gf=0,Ag=1,Cg=2,Oi=0,Wf=1,$f=2,Xf=3,qf=4,Yf=5,Zf=6,Kf=7;var Jf=300,fr=301,yo=302,Hc=303,Vc=304,gc=1e3,Di=1001,_c=1002,cn=1003,Rg=1004;var Na=1005;var Fn=1006,Gc=1007;var as=1008;var Hn=1009,jf=1010,Qf=1011,vo=1012,Wc=1013,yi=1014,vi=1015,Si=1016,$c=1017,Xc=1018,dr=1020,ed=35902,td=35899,nd=1021,id=1022,Mi=1023,is=1026,ls=1027,sd=1028,qc=1029,Fs=1030,Yc=1031;var Zc=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Kc=35840,Jc=35841,jc=35842,Qc=35843,eh=36196,th=37492,nh=37496,ih=37488,sh=37489,ka=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,_h=37819,xh=37820,yh=37821,vh=36492,Sh=36494,Mh=36495,bh=36283,wh=36284,za=36285,Eh=36286;var la=2300,xc=2301,ac=2302,Af=2303,Cf=2400,Rf=2401,Pf=2402;var Pg=3200;var Th=0,Ig=1,cs="",Nn="srgb",ca="srgb-linear",ha="linear",xt="srgb";var lc=7680;var Lg=519,Dg=512,Ng=513,Ug=514,rd=515,Fg=516,Og=517,od=518,ad=519,Bg=35044;var ld="300 es",oi=2e3,oo=2001;function Wy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kg(){let n=ua("canvas");return n.style.display="block",n}var Cm={},ao=null;function cd(...n){let e="THREE."+n.shift();ao?ao("log",e,...n):console.log(e,...n)}function zg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=zg(n);let e="THREE."+n.shift();if(ao)ao("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=zg(n);let e="THREE."+n.shift();if(ao)ao("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oa(...n){let e=n.join(" ");e in Cm||(Cm[e]=!0,Ue(...n))}function Hg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vg={[cc]:cc,[uc]:pc,[fc]:fc,[ro]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:ro},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rm=1234567,io=Math.PI/180,lo=180/Math.PI;function So(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function hd(n,e){return(n%e+e)%e}function Xy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qy(n,e,t){return n!==e?(t-n)/(e-n):0}function aa(n,e,t){return(1-t)*n+t*e}function Yy(n,e,t,i){return aa(n,e,1-Math.exp(-t*i))}function Zy(n,e=1){return e-Math.abs(hd(n,e*2)-e)}function Ky(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Jy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qy(n,e){return n+Math.random()*(e-n)}function ev(n){return n*(.5-Math.random())}function tv(n){n!==void 0&&(Rm=n);let e=Rm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nv(n){return n*io}function iv(n){return n*lo}function sv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ud(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ov(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gg(n,e){if(e.constructor===Float32Array)return n;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wg(n,e){if(e.constructor===Float32Array)return n;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Vn={DEG2RAD:io,RAD2DEG:lo,generateUUID:So,clamp:We,euclideanModulo:hd,mapLinear:Xy,inverseLerp:qy,lerp:aa,damp:Yy,pingpong:Zy,smoothstep:Ky,smootherstep:Jy,randInt:jy,randFloat:Qy,randFloatSpread:ev,seededRandom:tv,degToRad:nv,radToDeg:iv,isPowerOfTwo:sv,ceilPowerOfTwo:rv,floorPowerOfTwo:ud,setQuaternionFromProperEuler:ov,normalize:Wg,denormalize:Gg},_d=class _d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;var Ce=_d,Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);p=Math.sin(p*_)/S,a=Math.sin(a*_)/S,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+x*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xd=class xd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xd.prototype.isVector3=!0;var D=xd,sf=new D,Pm=new Xn,yd=class yd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],S=s[4],v=s[7],b=s[2],T=s[5],y=s[8];return r[0]=o*x+a*_+l*b,r[3]=o*g+a*S+l*T,r[6]=o*p+a*v+l*y,r[1]=c*x+h*_+u*b,r[4]=c*g+h*S+u*T,r[7]=c*p+h*v+u*y,r[2]=f*x+d*_+m*b,r[5]=f*g+d*S+m*T,r[8]=f*p+d*v+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;var He=yd,rf=new He,Im=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function av(){let n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ca]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var et=av();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=ua("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lv=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(of(s[o].image)):r.push(of(s[o]))}else r=of(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var cv=0,af=new D,kn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,s=Di,r=Fn,o=as,a=Mi,l=Hn,c=n.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=So(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gc:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case _c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gc:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case _c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Jf;kn.DEFAULT_ANISOTROPY=1;var vd=class vd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,b=(p+1)/2,T=(h+f)/4,y=(u+x)/4,M=(m+g)/4;return S>v&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=y/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=y/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vd.prototype.isVector4=!0;var zt=vd,vc=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new co(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fa=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zc=class zc{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hv,e,uv)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Es.crossVectors(i,Wn),Es.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Es.crossVectors(i,Wn)),Es.normalize(),Ul.crossVectors(Wn,Es),s[0]=Es.x,s[4]=Ul.x,s[8]=Wn.x,s[1]=Es.y,s[5]=Ul.y,s[9]=Wn.y,s[2]=Es.z,s[6]=Ul.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],S=i[7],v=i[11],b=i[15],T=s[0],y=s[4],M=s[8],A=s[12],E=s[1],w=s[5],C=s[9],L=s[13],R=s[2],F=s[6],B=s[10],z=s[14],J=s[3],G=s[7],Y=s[11],ne=s[15];return r[0]=o*T+a*E+l*R+c*J,r[4]=o*y+a*w+l*F+c*G,r[8]=o*M+a*C+l*B+c*Y,r[12]=o*A+a*L+l*z+c*ne,r[1]=h*T+u*E+f*R+d*J,r[5]=h*y+u*w+f*F+d*G,r[9]=h*M+u*C+f*B+d*Y,r[13]=h*A+u*L+f*z+d*ne,r[2]=m*T+x*E+g*R+p*J,r[6]=m*y+x*w+g*F+p*G,r[10]=m*M+x*C+g*B+p*Y,r[14]=m*A+x*L+g*z+p*ne,r[3]=_*T+S*E+v*R+b*J,r[7]=_*y+S*w+v*F+b*G,r[11]=_*M+S*C+v*B+b*Y,r[15]=_*A+S*L+v*z+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=l*d-c*f,S=a*d-c*u,v=a*f-l*u,b=o*d-c*h,T=o*f-l*h,y=o*u-a*h;return t*(x*_-g*S+p*v)-i*(m*_-g*b+p*T)+s*(m*S-x*b+p*y)-r*(m*v-x*T+g*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*a-i*o,S=t*l-s*o,v=t*c-r*o,b=i*l-s*a,T=i*c-r*a,y=s*c-r*l,M=h*x-u*m,A=h*g-f*m,E=h*p-d*m,w=u*g-f*x,C=u*p-d*x,L=f*p-d*g,R=_*L-S*C+v*w+b*E-T*A+y*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=(a*L-l*C+c*w)*F,e[1]=(s*C-i*L-r*w)*F,e[2]=(x*y-g*T+p*b)*F,e[3]=(f*T-u*y-d*b)*F,e[4]=(l*E-o*L-c*A)*F,e[5]=(t*L-s*E+r*A)*F,e[6]=(g*v-m*y-p*S)*F,e[7]=(h*y-f*v+d*S)*F,e[8]=(o*C-a*E+c*M)*F,e[9]=(i*E-t*C-r*M)*F,e[10]=(m*T-x*v+p*_)*F,e[11]=(u*v-h*T-d*_)*F,e[12]=(a*A-o*w-l*M)*F,e[13]=(t*w-i*A+s*M)*F,e[14]=(x*S-m*b-g*_)*F,e[15]=(h*b-u*S+f*_)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=l*c,S=l*h,v=l*u,b=i.x,T=i.y,y=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+v)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+S)*y,s[9]=(g-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Gr.set(s[0],s[1],s[2]).length(),a=Gr.set(s[4],s[5],s[6]).length(),l=Gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===oi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===oo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};zc.prototype.isMatrix4=!0;var ke=zc,Gr=new D,di=new ke,hv=new D(0,0,0),uv=new D(1,1,1),Es=new D,Ul=new D,Wn=new D,Dm=new ke,Nm=new Xn,ss=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fv=0,Um=new D,Wr=new Xn,Ki=new ke,Fl=new D,ta=new D,dv=new D,pv=new Xn,Fm=new D(1,0,0),Om=new D(0,1,0),Bm=new D(0,0,1),km={type:"added"},mv={type:"removed"},$r={type:"childadded",child:null},lf={type:"childremoved",child:null},Qt=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ss,i=new Xn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new He}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Fm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(Bm,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(Bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ta,Fl,this.up):Ki.lookAt(Fl,ta,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),$r.child=e,this.dispatchEvent($r),$r.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mv),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,dv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,pv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new D(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gv={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function cf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=hd(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=cf(o,r,e+1/3),this.g=cf(o,r,e),this.b=cf(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=$g[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return et.workingToColorSpace(Tn.copy(this),e),Math.round(We(Tn.r*255,0,255))*65536+Math.round(We(Tn.g*255,0,255))*256+Math.round(We(Tn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Nn){et.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Ol);let i=aa(Ts.h,Ol.h,t),s=aa(Ts.s,Ol.s,t),r=aa(Ts.l,Ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Oe;Oe.NAMES=$g;var da=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new D,Ji=new D,hf=new D,ji=new D,Xr=new D,qr=new D,zm=new D,uf=new D,ff=new D,df=new D,pf=new zt,mf=new zt,gf=new zt,mn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Ji.subVectors(i,t),hf.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Ji),l=pi.dot(hf),c=Ji.dot(Ji),h=Ji.dot(hf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,i),gf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pf,r.x),o.addScaledVector(mf,r.y),o.addScaledVector(gf,r.z),o}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Ji.subVectors(e,t),pi.cross(Ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),pi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),qr.subVectors(r,i),uf.subVectors(e,i);let l=Xr.dot(uf),c=qr.dot(uf);if(l<=0&&c<=0)return t.copy(i);ff.subVectors(e,s);let h=Xr.dot(ff),u=qr.dot(ff);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Xr,o);df.subVectors(e,r);let d=Xr.dot(df),m=qr.dot(df);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(qr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return zm.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(zm,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),kl.subVectors(this.max,na),Yr.subVectors(e.a,na),Zr.subVectors(e.b,na),Kr.subVectors(e.c,na),As.subVectors(Zr,Yr),Cs.subVectors(Kr,Zr),nr.subVectors(Yr,Kr);let t=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-nr.z,nr.y,As.z,0,-As.x,Cs.z,0,-Cs.x,nr.z,0,-nr.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-nr.y,nr.x,0];return!_f(t,Yr,Zr,Kr,kl)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,Yr,Zr,Kr,kl))?!1:(zl.crossVectors(As,Cs),t=[zl.x,zl.y,zl.z],_f(t,Yr,Zr,Kr,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,Bl=new Mt,Yr=new D,Zr=new D,Kr=new D,As=new D,Cs=new D,nr=new D,na=new D,kl=new D,zl=new D,ir=new D;function _f(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ir.fromArray(n,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yt=new D,Hl=new Ce,_v=0,at=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bg,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wg(e,this.array)}};var pa=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var kt=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},xv=new Mt,ia=new D,xf=new D,or=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(xf)),this.expandByPoint(ia.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yv=0,ri=new ke,yf=new Qt,Jr=new D,$n=new Mt,sa=new Mt,ln=new D,Ct=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wy(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors($n.min,sa.min),$n.expandByPoint(ln),ln.addVectors($n.max,sa.max),$n.expandByPoint(ln)):($n.expandByPoint(sa.min),$n.expandByPoint(sa.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),ln.add(Jr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;let h=new D,u=new D,f=new D,d=new Ce,m=new Ce,x=new Ce,g=new D,p=new D;function _(A,E,w){c[A]=c[E]=c[w]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,w),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),a[A].add(g),a[E].add(g),a[w].add(g),l[A].add(p),l[E].add(p),l[w].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,E=S.length;A<E;++A){let w=S[A],C=w.start,L=w.count;for(let R=C,F=C+L;R<F;R+=3)_(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new D,b=new D,T=new D,y=new D;function M(A){T.fromBufferAttribute(s,A),y.copy(T);let E=a[A];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),b.crossVectors(y,E);let C=b.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,E=i.count;A<E;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new at(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vf=new D,vv=new D,Sv=new He,jt=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vf.subVectors(i,t).cross(vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sv.getNormalMatrix(e),s=this.coplanarPoint(vf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mv=0,rs=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=So(),this.name="",this.type="Material",this.blending=xo,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hf,this.blendDst=Vf,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jt().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var es=new D,Sf=new D,Vl=new D,Gl=new D,Yn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sf.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Gl.copy(this.origin).sub(Sf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),a=Gl.dot(this.direction),l=-Gl.dot(Vl),c=Gl.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sf).addScaledVector(Vl,f),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,p=i.x-o.x,_=i.y-o.y,S=i.z-o.z,v=Math.abs(l),b=Math.abs(c),T=Math.abs(h),y,M,A,E,w,C,L,R,F,B,z,J;if(v>=b&&v>=T?(A=l,C=u,F=m,J=p,l>=0?(y=c,M=h,E=f,w=d,L=x,R=g,B=_,z=S):(y=h,M=c,E=d,w=f,L=g,R=x,B=S,z=_)):b>=T?(A=c,C=f,F=x,J=_,c>=0?(y=h,M=l,E=d,w=u,L=g,R=m,B=S,z=p):(y=l,M=h,E=u,w=d,L=m,R=g,B=p,z=S)):(A=h,C=d,F=g,J=S,h>=0?(y=l,M=c,E=u,w=f,L=m,R=x,B=p,z=_):(y=c,M=l,E=f,w=u,L=x,R=m,B=_,z=p)),A===0)return null;let G=y/A,Y=M/A,ne=1/A,ye=E-G*C,we=w-Y*C,K=L-G*F,se=R-Y*F,re=B-G*J,xe=z-Y*J,le=re*se-xe*K,De=ye*xe-we*re,ft=K*we-se*ye;if(s){if(le<0||De<0||ft<0)return null}else if((le<0||De<0||ft<0)&&(le>0||De>0||ft>0))return null;let Re=le+De+ft;if(Re===0)return null;let $e=ne*(le*C+De*F+ft*J);return(Re>0?$e<0:$e>0)?null:this.at($e/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ar=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hm=new ke,sr=new Yn,Wl=new or,Vm=new D,$l=new D,Xl=new D,ql=new D,Mf=new D,Yl=new D,Gm=new D,Zl=new D,zn=class extends Qt{constructor(e=new Ct,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Mf.fromBufferAttribute(u,e),o?Yl.addScaledVector(Mf,h):Yl.addScaledVector(Mf.sub(t),h))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Wl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Wl,Vm)===null||sr.origin.distanceToSquared(Vm)>(e.far-e.near)**2))&&(Hm.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Hm),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,b=S;v<b;v+=3){let T=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);s=Kl(this,p,e,i,c,h,u,T,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Kl(this,o,e,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,b=S;v<b;v+=3){let T=v,y=v+1,M=v+2;s=Kl(this,p,e,i,c,h,u,T,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,S=g+1,v=g+2;s=Kl(this,o,e,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function bv(n,e,t,i,s,r,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zl);return c<t.near||c>t.far?null:{distance:c,point:Zl.clone(),object:n}}function Kl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,$l),n.getVertexPosition(l,Xl),n.getVertexPosition(c,ql);let h=bv(n,e,t,i,$l,Xl,ql,Gm);if(h){let u=new D;mn.getBarycoord(Gm,$l,Xl,ql,u),s&&(h.uv=mn.getInterpolatedAttribute(s,a,l,c,u,new Ce)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new Ce)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};mn.getNormal($l,Xl,ql,f.normal),h.face=f,h.barycoord=u}return h}var Mc=class extends kn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=cn,h=cn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=new or,wv=new Ce(.5,.5),Jl=new D,Ps=class{constructor(e=new jt,t=new jt,i=new jt,s=new jt,r=new jt,o=new jt){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-m,b-_).normalize(),s[1].setComponents(c+o,d+h,p+m,b+_).normalize(),s[2].setComponents(c+a,d+u,p+x,b+S).normalize(),s[3].setComponents(c-a,d-u,p-x,b-S).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,b-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,b-v).normalize(),t===oi)s[5].setComponents(c+l,d+f,p+g,b+v).normalize();else if(t===oo)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=wv.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jl.x=s.normal.x>0?e.max.x:e.min.x,Jl.y=s.normal.y>0?e.max.y:e.min.y,Jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wm=new ke,bc=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Wm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ui=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new D,Ec=new D,$m=new ke,ra=new Yn,jl=new or,bf=new D,Xm=new D,fo=class extends Qt{constructor(e=new Ct,t=new Ui){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)wc.fromBufferAttribute(t,s-1),Ec.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=wc.distanceTo(Ec);e.setAttribute("lineDistance",new kt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,e.ray.intersectsSphere(jl)===!1)return;$m.copy(s).invert(),ra.copy(e.ray).applyMatrix4($m);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),_=h.getX(x+1),S=Ql(this,e,ra,l,p,_,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ql(this,e,ra,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Ql(this,e,ra,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ql(this,e,ra,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ql(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(wc.fromBufferAttribute(a,s),Ec.fromBufferAttribute(a,r),t.distanceSqToSegment(wc,Ec,bf,Xm)>i)return;bf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bf);if(!(c<e.near||c>e.far))return{distance:c,point:Xm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var qm=new D,Ym=new D,Is=class extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qm.fromBufferAttribute(t,s),Ym.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qm.distanceTo(Ym);e.setAttribute("lineDistance",new kt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ga=class extends kn{constructor(e=[],t=fr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var os=class extends kn{constructor(e,t,i=yi,s,r,o,a=cn,l=cn,c,h=is,u=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends os{constructor(e,t=yi,i=fr,s,r,o=cn,a=cn,l,c=is){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(x,g,p,_,S,v,b,T,y,M,A){let E=v/y,w=b/M,C=v/2,L=b/2,R=T/2,F=y+1,B=M+1,z=0,J=0,G=new D;for(let Y=0;Y<B;Y++){let ne=Y*w-L;for(let ye=0;ye<F;ye++){let we=ye*E-C;G[x]=we*_,G[g]=ne*S,G[p]=R,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(ye/y),u.push(1-Y/M),z+=1}}for(let Y=0;Y<M;Y++)for(let ne=0;ne<y;ne++){let ye=f+ne+F*Y,we=f+ne+F*(Y+1),K=f+(ne+1)+F*(Y+1),se=f+(ne+1)+F*Y;l.push(ye,we,se),l.push(we,K,se),J+=6}a.addGroup(d,J,A),d+=J,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ec=new D,tc=new D,wf=new D,nc=new mn,ya=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(io*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=nc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),nc.getNormal(wf),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let S=(_+1)%3,v=u[_],b=u[S],T=nc[h[_]],y=nc[h[S]],M=`${v}_${b}`,A=`${b}_${v}`,E=f.get(A);E?(wf.dot(E.normal)<=r&&(d.push(T.x,T.y,T.z),d.push(y.x,y.y,y.z)),f.set(A,null)):f.has(M)||f.set(M,{index0:c[_],index1:c[S],normal:wf.clone()})}}for(let m of f.values())if(m){let{index0:x,index1:g}=m;ec.fromBufferAttribute(a,x),tc.fromBufferAttribute(a,g),d.push(ec.x,ec.y,ec.z),d.push(tc.x,tc.y,tc.z)}this.setAttribute("position",new kt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var va=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let S=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),T=_+1+c*p;d.push(S,v,T),d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sa=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],S=p/i,v=o+S*a,b=e*Math.cos(v),T=Math.sqrt(e*e-b*b),y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let A=M/t,E=s+A*r;u.x=-T*Math.cos(E),u.y=b,u.z=T*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(A+y,1-S),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let S=h[p][_+1],v=h[p][_],b=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(S,v,T),(p!==i-1||l<Math.PI)&&d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Zm(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Zm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ev(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Xg={clone:pr,merge:An},Tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tc=class extends Fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ma=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ac=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,a=2*t-i;break;case Pf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:o=e,l=2*i-t;break;case Pf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[c+b]+S*o[l+b]+v*o[u+b];return r}},Pc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ic=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lc=class extends Ls{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],p=d*f+m*2,_=u[p],S=u[p+1],v=e*f+m*2,b=h[v],T=h[v+1],y=Rv(i,t,_,b,s);r[m]=qg(y,x,S,T,g)}return r}};function qg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Cv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Rv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=qg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Cv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ic(e.settings)&&(i.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case Af:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return Af}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ic(this.settings)&&(Km(this.settings.inTangents,e),Km(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ic(this.settings)&&(Jm(this.settings.inTangents,e),Jm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Be("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$y(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Km(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Jm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=xc;var Ds=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=la;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="color";var Nc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="number";var Uc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ba=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=la;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};Fc.prototype.ValueTypeName="vector";var If={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(jm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!jm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function jm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yg=new Oc,lr=class{constructor(e){this.manager=e!==void 0?e:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},Lf=class extends Error{constructor(e,t){super(e),this.response=t}},wa=class extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=If.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:i,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ts[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,y=h.length;T<y;T++){let M=h[T];M.onProgress&&M.onProgress(b)}p.enqueue(v),_()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Lf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{If.add(`file:${e}`,c);let h=ts[e];delete ts[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ea=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ta=class extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new ke,Qm=new D,eg=new D,Bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qm),eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=new D,rc=new Xn,Li=new D,Aa=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,rc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(sc,rc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new D,tg=new Ce,ng=new Ce,Un=class extends Aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,tg,ng),t.subVectors(ng,tg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cr=class extends Aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=class extends Bc{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qr=-90,eo=1,mo=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Qr,eo,e,t);s.layers=this.layers,this.add(s);let r=new Un(Qr,eo,e,t);r.layers=this.layers,this.add(r);let o=new Un(Qr,eo,e,t);o.layers=this.layers,this.add(o);let a=new Un(Qr,eo,e,t);a.layers=this.layers,this.add(a);let l=new Un(Qr,eo,e,t);l.layers=this.layers,this.add(l);let c=new Un(Qr,eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},kc=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pd="\\[\\]\\.:\\/",Pv=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",Iv="[^"+pd.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",md),Dv=/(WCOD+)?/.source.replace("WCOD",Iv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),Uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),Fv=new RegExp("^"+Lv+Dv+Nv+Uv+"$"),Ov=["material","materials","bones","map"],Nf=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pv,"")}static parseTrackName(e){let t=Fv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Nf;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vC=new Float32Array(1);var ig=new ke,Ra=class{constructor(e,t,i=0,s=1/0){this.ray=new Yn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,t=!0,i=[]){return Uf(e,this,i,t),i.sort(sg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Uf(e[s],this,i,t);return i.sort(sg),i}};function sg(n,e){return n.distance-e.distance}function Uf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Uf(r[o],e,t,!0)}}var Pa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},go=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sd=class Sd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Sd.prototype.isMatrix2=!0;var Ff=Sd;var rg=new D,oc=new D,to=new D,no=new D,Tf=new D,Bv=new D,kv=new D,gn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){rg.subVectors(e,this.start),oc.subVectors(this.end,this.start);let i=oc.dot(oc);if(i===0)return 0;let r=oc.dot(rg)/i;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Bv,i=kv){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;to.subVectors(c,a),no.subVectors(h,l),Tf.subVectors(a,l);let u=to.dot(to),f=no.dot(no),d=no.dot(Tf);if(u<=s&&f<=s)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(u<=s)r=0,o=d/f,o=We(o,0,1);else{let m=to.dot(Tf);if(f<=s)o=0,r=We(-m/u,0,1);else{let x=to.dot(no),g=u*f-x*x;g!==0?r=We((x*d-m*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=We(-m/u,0,1)):o>1&&(o=1,r=We((x-m)/u,0,1))}}return t.copy(a).addScaledVector(to,r),i.copy(l).addScaledVector(no,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ia=class extends Is{constructor(e=10,t=10,i=4473924,s=8947848){i=new Oe(i),s=new Oe(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===r?i:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Ct;h.setAttribute("position",new kt(l,3)),h.setAttribute("color",new kt(c,3));let u=new Ui({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var La=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gd(n,e,t,i){let s=zv(i);switch(t){case nd:return n*e;case sd:return n*e/s.components*s.byteLength;case qc:return n*e/s.components*s.byteLength;case Fs:return n*e*2/s.components*s.byteLength;case Yc:return n*e*2/s.components*s.byteLength;case id:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case Zc:return n*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:case Qc:return Math.max(n,16)*Math.max(e,8)/4;case Kc:case jc:return Math.max(n,8)*Math.max(e,8)/2;case eh:case th:case ih:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nh:case ka:case rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vh:case Sh:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bh:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zv(n){switch(n){case Hn:case jf:return{byteLength:1,components:1};case vo:case Qf:case Si:return{byteLength:2,components:1};case $c:case Xc:return{byteLength:2,components:4};case yi:case Wc:case vi:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function g0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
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
#endif`,Kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eS=`#ifdef USE_AOMAP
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
#endif`,tS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nS=`#ifdef USE_BATCHING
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
#endif`,iS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aS=`#ifdef USE_IRIDESCENCE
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
#endif`,lS=`#ifdef USE_BUMPMAP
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
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_S=`#define PI 3.141592653589793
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
} // validated`,xS=`vec3 transformedNormal = objectNormal;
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
#endif`,yS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bS="gl_FragColor = linearToOutputTexel( gl_FragColor );",wS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ES=`#ifdef USE_ENVMAP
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
#endif`,TS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,PS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NS=`#ifdef USE_GRADIENTMAP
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
}`,US=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kS=`#ifdef USE_ENVMAP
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
#endif`,zS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WS=`PhysicalMaterial material;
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
#endif`,$S=`uniform sampler2D dfgLUT;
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
}`,XS=`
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
#endif`,qS=`#if defined( RE_IndirectDiffuse )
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
#endif`,YS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iM=`#if defined( USE_POINTS_UV )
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
#endif`,sM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aM=`#if defined( USE_MORPHCOLORS )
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
#endif`,lM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`#ifdef USE_MORPHTARGETS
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
#endif`,hM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gM=`#ifdef USE_NORMALMAP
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
#endif`,_M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LM=`float getShadowMask() {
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
}`,DM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,UM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,OM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#ifdef USE_TRANSMISSION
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YM=`uniform sampler2D t2D;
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
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform float backgroundBlurriness;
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QM=`#include <common>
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
}`,eb=`#if DEPTH_PACKING == 3200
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
}`,tb=`#define DISTANCE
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
}`,nb=`#define DISTANCE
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
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`uniform float scale;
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
}`,ob=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#define LAMBERT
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
}`,hb=`#define LAMBERT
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
}`,ub=`#define MATCAP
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
}`,fb=`#define MATCAP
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
}`,db=`#define NORMAL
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
}`,pb=`#define NORMAL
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
}`,mb=`#define PHONG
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
}`,gb=`#define PHONG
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
}`,_b=`#define STANDARD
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
}`,xb=`#define STANDARD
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
}`,yb=`#define TOON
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
}`,vb=`#define TOON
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
}`,Sb=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,bb=`#include <common>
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
}`,wb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Yv,alphahash_pars_fragment:Zv,alphamap_fragment:Kv,alphamap_pars_fragment:Jv,alphatest_fragment:jv,alphatest_pars_fragment:Qv,aomap_fragment:eS,aomap_pars_fragment:tS,batching_pars_vertex:nS,batching_vertex:iS,begin_vertex:sS,beginnormal_vertex:rS,bsdfs:oS,iridescence_fragment:aS,bumpmap_pars_fragment:lS,clipping_planes_fragment:cS,clipping_planes_pars_fragment:hS,clipping_planes_pars_vertex:uS,clipping_planes_vertex:fS,color_fragment:dS,color_pars_fragment:pS,color_pars_vertex:mS,color_vertex:gS,common:_S,defaultnormal_vertex:xS,displacementmap_pars_vertex:yS,displacementmap_vertex:vS,emissivemap_fragment:SS,emissivemap_pars_fragment:MS,colorspace_fragment:bS,colorspace_pars_fragment:wS,envmap_fragment:ES,envmap_common_pars_fragment:TS,envmap_pars_fragment:AS,envmap_pars_vertex:CS,envmap_physical_pars_fragment:kS,envmap_vertex:RS,fog_vertex:PS,fog_pars_vertex:IS,fog_fragment:LS,fog_pars_fragment:DS,gradientmap_pars_fragment:NS,lightmap_pars_fragment:US,lights_lambert_fragment:FS,lights_lambert_pars_fragment:OS,lights_pars_begin:BS,lights_toon_fragment:zS,lights_toon_pars_fragment:HS,lights_phong_fragment:VS,lights_phong_pars_fragment:GS,lights_physical_fragment:WS,lights_physical_pars_fragment:$S,lights_fragment_begin:XS,lights_fragment_maps:qS,lights_fragment_end:YS,lightprobes_pars_fragment:ZS,logdepthbuf_fragment:KS,logdepthbuf_pars_fragment:JS,logdepthbuf_pars_vertex:jS,logdepthbuf_vertex:QS,map_fragment:eM,map_pars_fragment:tM,map_particle_fragment:nM,map_particle_pars_fragment:iM,metalnessmap_fragment:sM,metalnessmap_pars_fragment:rM,morphinstance_vertex:oM,morphcolor_vertex:aM,morphnormal_vertex:lM,morphtarget_pars_vertex:cM,morphtarget_vertex:hM,normal_fragment_begin:uM,normal_fragment_maps:fM,normal_pars_fragment:dM,normal_pars_vertex:pM,normal_vertex:mM,normalmap_pars_fragment:gM,clearcoat_normal_fragment_begin:_M,clearcoat_normal_fragment_maps:xM,clearcoat_pars_fragment:yM,iridescence_pars_fragment:vM,opaque_fragment:SM,packing:MM,premultiplied_alpha_fragment:bM,project_vertex:wM,dithering_fragment:EM,dithering_pars_fragment:TM,roughnessmap_fragment:AM,roughnessmap_pars_fragment:CM,shadowmap_pars_fragment:RM,shadowmap_pars_vertex:PM,shadowmap_vertex:IM,shadowmask_pars_fragment:LM,skinbase_vertex:DM,skinning_pars_vertex:NM,skinning_vertex:UM,skinnormal_vertex:FM,specularmap_fragment:OM,specularmap_pars_fragment:BM,tonemapping_fragment:kM,tonemapping_pars_fragment:zM,transmission_fragment:HM,transmission_pars_fragment:VM,uv_pars_fragment:GM,uv_pars_vertex:WM,uv_vertex:$M,worldpos_vertex:XM,background_vert:qM,background_frag:YM,backgroundCube_vert:ZM,backgroundCube_frag:KM,cube_vert:JM,cube_frag:jM,depth_vert:QM,depth_frag:eb,distance_vert:tb,distance_frag:nb,equirect_vert:ib,equirect_frag:sb,linedashed_vert:rb,linedashed_frag:ob,meshbasic_vert:ab,meshbasic_frag:lb,meshlambert_vert:cb,meshlambert_frag:hb,meshmatcap_vert:ub,meshmatcap_frag:fb,meshnormal_vert:db,meshnormal_frag:pb,meshphong_vert:mb,meshphong_frag:gb,meshphysical_vert:_b,meshphysical_frag:xb,meshtoon_vert:yb,meshtoon_frag:vb,points_vert:Sb,points_frag:Mb,shadow_vert:bb,shadow_frag:wb,sprite_vert:Eb,sprite_frag:Tb},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ki={basic:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:An([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:An([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:An([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:An([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:An([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:An([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:An([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:An([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ki.physical={uniforms:An([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ah={r:0,b:0,g:0},Ab=new ke,_0=new He;_0.set(-1,0,0,0,1,0,0,0,1);function Cb(n,e,t,i,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let v=_.backgroundBlurriness>0;S=e.get(S,v)}return S}function m(_){let S=!1,v=d(_);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,S){let v=d(S);v&&v.isCubeTexture?(c===void 0&&(c=new zn(new po(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:pr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=et.getTransfer(v.colorSpace)!==xt,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new zn(new va(2,2),new Fi({name:"BackgroundMaterial",uniforms:pr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=et.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,S){_.getRGB(Ah,dd(n)),t.buffers.color.setClear(Ah.r,Ah.g,Ah.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:x,dispose:p}}function Rb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,C,L,R,F){let B=!1,z=u(w,R,L,C);r!==z&&(r=z,c(r.object)),B=d(w,R,L,F),B&&m(w,R,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(w,C,L,R),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,C,L,R){let F=R.wireframe===!0,B=i[C.id];B===void 0&&(B={},i[C.id]=B);let z=w.isInstancedMesh===!0?w.id:0,J=B[z];J===void 0&&(J={},B[z]=J);let G=J[L.id];G===void 0&&(G={},J[L.id]=G);let Y=G[F];return Y===void 0&&(Y=f(l()),G[F]=Y),Y}function f(w){let C=[],L=[],R=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:R,object:w,attributes:{},index:null}}function d(w,C,L,R){let F=r.attributes,B=C.attributes,z=0,J=L.getAttributes();for(let G in J)if(J[G].location>=0){let ne=F[G],ye=B[G];if(ye===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor)),ne===void 0||ne.attribute!==ye||ye&&ne.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function m(w,C,L,R){let F={},B=C.attributes,z=0,J=L.getAttributes();for(let G in J)if(J[G].location>=0){let ne=B[G];ne===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor));let ye={};ye.attribute=ne,ne&&ne.data&&(ye.data=ne.data),F[G]=ye,z++}r.attributes=F,r.attributesNum=z,r.index=R}function x(){let w=r.newAttributes;for(let C=0,L=w.length;C<L;C++)w[C]=0}function g(w){p(w,0)}function p(w,C){let L=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;L[w]=1,R[w]===0&&(n.enableVertexAttribArray(w),R[w]=1),F[w]!==C&&(n.vertexAttribDivisor(w,C),F[w]=C)}function _(){let w=r.newAttributes,C=r.enabledAttributes;for(let L=0,R=C.length;L<R;L++)C[L]!==w[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function S(w,C,L,R,F,B,z){z===!0?n.vertexAttribIPointer(w,C,L,F,B):n.vertexAttribPointer(w,C,L,R,F,B)}function v(w,C,L,R){x();let F=R.attributes,B=L.getAttributes(),z=C.defaultAttributeValues;for(let J in B){let G=B[J];if(G.location>=0){let Y=F[J];if(Y===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),Y!==void 0){let ne=Y.normalized,ye=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let K=we.buffer,se=we.type,re=we.bytesPerElement,xe=se===n.INT||se===n.UNSIGNED_INT||Y.gpuType===Wc;if(Y.isInterleavedBufferAttribute){let le=Y.data,De=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ft=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Re=0;Re<G.locationSize;Re++)p(G.location+Re,le.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<G.locationSize;Re++)g(G.location+Re);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Re=0;Re<G.locationSize;Re++)S(G.location+Re,ye/G.locationSize,se,ne,De*re,(ft+ye/G.locationSize*Re)*re,xe)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)p(G.location+le,Y.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<G.locationSize;le++)g(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let le=0;le<G.locationSize;le++)S(G.location+le,ye/G.locationSize,se,ne,ye*re,ye/G.locationSize*le*re,xe)}}else if(z!==void 0){let ne=z[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(G.location,ne);break;case 3:n.vertexAttrib3fv(G.location,ne);break;case 4:n.vertexAttrib4fv(G.location,ne);break;default:n.vertexAttrib1fv(G.location,ne)}}}}_()}function b(){A();for(let w in i){let C=i[w];for(let L in C){let R=C[L];for(let F in R){let B=R[F];for(let z in B)h(B[z].object),delete B[z];delete R[F]}}delete i[w]}}function T(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let L in C){let R=C[L];for(let F in R){let B=R[F];for(let z in B)h(B[z].object),delete B[z];delete R[F]}}delete i[w.id]}function y(w){for(let C in i){let L=i[C];for(let R in L){let F=L[R];if(F[w.id]===void 0)continue;let B=F[w.id];for(let z in B)h(B[z].object),delete B[z];delete F[w.id]}}}function M(w){for(let C in i){let L=i[C],R=w.isInstancedMesh===!0?w.id:0,F=L[R];if(F!==void 0){for(let B in F){let z=F[B];for(let J in z)h(z[J].object),delete z[J];delete F[B]}delete L[R],Object.keys(L).length===0&&delete i[C]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Pb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ib(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Mi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==vi&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:T}}function Lb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new jt,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,v=p.clippingState||null;l.value=v,v=h(m,f,S,d);for(let b=0;b!==S;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ga=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new po(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:hr});r.uniforms.tEquirect.value=t;let o=new zn(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=Fn),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zg=256,Db=3,Nb=20,x0=256,y0=16,Ub=3,Fb=new D,Ob=new Oe,Rh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new zn(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Ob));let g=new mo(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zg,ud(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===yo?this._setSize(e.image.length===0?Zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kg(e,!1,!1),i=Math.log2(e)-Db;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=jg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bb(),this._integrationMaterial=kb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/y0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ub)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(x0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Kg(n,e,t){return new Ga(n,{minFilter:as,generateMipmaps:e,type:Si,colorSpace:ca,depthBuffer:t})}function Wa(n,e,t){return new Fi({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:_n,blending:hr,depthTest:!1,depthWrite:!1})}function Bb(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x0}u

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
	`)}function kb(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function zb(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nb}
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
	`)}function Jg(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jg(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Hc||d===Vc)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Ga(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Hc||d===Vc,x=d===fr||d===yo;if(m||x){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Rh(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Rh(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Hc?f.mapping=fr:d===Vc&&(f.mapping=yo),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Vb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oa("WebGLRenderer: "+i+" extension not supported."),s}}}function Gb(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?ma:pa,v=new S(Math.ceil(_/3)*6,1),b=v.array;if(x!==null){let y=x.array;p=x.version;for(let M=0,A=0;M<_;M+=3){let E=y[M+0],w=y[M+1],C=y[M+2];b[A++]=E,b[A++]=w,b[A++]=w,b[A++]=C,b[A++]=C,b[A++]=E}}else{p=g.version;for(let y=0,M=0;y<_;y+=3){let A=y+0,E=y+1,w=y+2;b[M++]=A,b[M++]=E,b[M++]=E,b[M++]=w,b[M++]=w,b[M++]=A}}v.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,v)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Wb(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $b(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xb(n,e,t){let i=new WeakMap,s=new zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*b*4*u),y=new fa(T,v,b,u);y.type=vi,y.needsUpdate=!0;let M=S*4;for(let E=0;E<u;E++){let w=g[E],C=p[E],L=_[E],R=v*b*4*E;for(let F=0;F<w.count;F++){let B=F*M;d===!0&&(s.fromBufferAttribute(w,F),T[R+B+0]=s.x,T[R+B+1]=s.y,T[R+B+2]=s.z,T[R+B+3]=0),m===!0&&(s.fromBufferAttribute(C,F),T[R+B+4]=s.x,T[R+B+5]=s.y,T[R+B+6]=s.z,T[R+B+7]=0),x===!0&&(s.fromBufferAttribute(L,F),T[R+B+8]=s.x,T[R+B+9]=s.y,T[R+B+10]=s.z,T[R+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Ce(v,b)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qb(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Yb={[Wf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[Zf]:"AGX_TONE_MAPPING",[Kf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function Zb(n,e,t,i,s,r){let o=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zn(h,u),d=new cr(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,S=[],v=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let y=0;y<S.length;y++){let M=S[y];M.setSize&&M.setSize(b,T)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let T=o.width,y=o.height;S.length>0&&a===null&&(a=new qn(T,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new qn(T,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new os(T,y),r===!0&&(c.format=ls,c.type=dr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<S.length;A++){let E=S[A];E.setSize&&E.setSize(T,y),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,T){if(g||b.toneMapping===Oi&&S.length===0)return!1;if(_=T,T!==null){let y=T.width,M=T.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return v===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=p,g=!0;let y=o,M=a;for(let A=0;A<S.length;A++){let E=S[A];E.enabled!==!1&&(E.render(b,M,y,T),E.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},et.getTransfer(m)===xt&&(u.defines.SRGB_TRANSFER="");let A=Yb[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(_),b.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var v0=new kn,S0=new os(1,1),M0=new _a(1),b0=new fa,w0=new Sc,E0=new ga,Qg=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qg[s];if(r===void 0&&(r=new Float32Array(s),Qg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lh(n,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function Qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;i0.set(i),n.uniformMatrix2fv(this.addr,!1,i0),tn(t,i)}}function tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;n0.set(i),n.uniformMatrix3fv(this.addr,!1,n0),tn(t,i)}}function nw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),tn(t,i)}}function iw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function aw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Dh(n){return n.version===0&&(n.compareFunction=ad,n.needsUpdate=!0),n}function uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dh(S0):r=v0,t.setTexture2D(e||r,s)}function fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||w0,s)}function dw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dh(M0):r=E0,t.setTextureCube(e||r,s)}function pw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||b0,s)}function mw(n){switch(n){case 5126:return Kb;case 35664:return Jb;case 35665:return jb;case 35666:return Qb;case 35674:return ew;case 35675:return tw;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return sw;case 35668:case 35672:return rw;case 35669:case 35673:return ow;case 5125:return aw;case 36294:return lw;case 36295:return cw;case 36296:return hw;case 35678:case 36198:case 36298:case 36306:case 35682:return uw;case 35679:case 36299:case 36307:return fw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return pw}}function gw(n,e){n.uniform1fv(this.addr,e)}function _w(n,e){let t=bo(e,this.size,2);n.uniform2fv(this.addr,t)}function xw(n,e){let t=bo(e,this.size,3);n.uniform3fv(this.addr,t)}function yw(n,e){let t=bo(e,this.size,4);n.uniform4fv(this.addr,t)}function vw(n,e){let t=bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sw(n,e){let t=bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mw(n,e){let t=bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bw(n,e){n.uniform1iv(this.addr,e)}function ww(n,e){n.uniform2iv(this.addr,e)}function Ew(n,e){n.uniform3iv(this.addr,e)}function Tw(n,e){n.uniform4iv(this.addr,e)}function Aw(n,e){n.uniform1uiv(this.addr,e)}function Cw(n,e){n.uniform2uiv(this.addr,e)}function Rw(n,e){n.uniform3uiv(this.addr,e)}function Pw(n,e){n.uniform4uiv(this.addr,e)}function Iw(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dh(S0):o=v0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lw(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||w0,r[o])}function Dw(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Dh(M0):o=E0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Nw(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||b0,r[o])}function Uw(n){switch(n){case 5126:return gw;case 35664:return _w;case 35665:return xw;case 35666:return yw;case 35674:return vw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return bw;case 35667:case 35671:return ww;case 35668:case 35672:return Ew;case 35669:case 35673:return Tw;case 5125:return Aw;case 36294:return Cw;case 36295:return Rw;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return Lw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Nw}}var wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mw(t.type)}},Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uw(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Md=/(\w+)(\])?(\[|\.)?/g;function s0(n,e){n.seq.push(e),n.map[e.id]=e}function Fw(n,e,t){let i=n.name,s=i.length;for(Md.lastIndex=0;;){let r=Md.exec(i),o=Md.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){s0(t,c===void 0?new wd(a,n,e):new Ed(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Td(a),s0(t,u)),t=u}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Fw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function r0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ow=37297,Bw=0;function kw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var o0=new He;function zw(n){et._getMatrix(o0,et.workingColorSpace,n);let e=`mat3( ${o0.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function a0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kw(n.getShaderSource(e),a)}else return r}function Hw(n,e){let t=zw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vw={[Wf]:"Linear",[$f]:"Reinhard",[Xf]:"Cineon",[qf]:"ACESFilmic",[Zf]:"AgX",[Kf]:"Neutral",[Yf]:"Custom"};function Gw(n,e){let t=Vw[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ch=new D;function Ww(){et.getLuminanceCoefficients(Ch);let n=Ch.x.toFixed(4),e=Ch.y.toFixed(4),t=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $w(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Xw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Va(n){return n!==""}function l0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(n){return n.replace(Yw,Zw)}function Zw(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ad(t)}var Kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(n){return n.replace(Kw,Jw)}function Jw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function u0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var jw={[Da]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function Qw(n){return jw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eE={[yo]:"ENVMAP_MODE_REFRACTION"};function tE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":eE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nE={[Gf]:"ENVMAP_BLENDING_MULTIPLY",[Ag]:"ENVMAP_BLENDING_MIX",[Cg]:"ENVMAP_BLENDING_ADD"};function iE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nE[n.combine]||"ENVMAP_BLENDING_NONE"}function sE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tE(t),u=iE(t),f=$w(t),d=Xw(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(x=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Gw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Hw("linearToOutputTexel",t.outputColorSpace),Ww(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=Ad(o),o=l0(o,t),o=c0(o,t),a=Ad(a),a=l0(a,t),a=c0(a,t),o=h0(o),a=h0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+o,S=p+g+a,v=r0(s,s.VERTEX_SHADER,_),b=r0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,v),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(E){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(b)||"",R=w.trim(),F=C.trim(),B=L.trim(),z=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,b);else{let G=a0(s,v,"vertex"),Y=a0(s,b,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+G+`
`+Y)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(F===""||B==="")&&(J=!1);J&&(E.diagnostics={runnable:z,programLog:R,vertexShader:{log:F,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(v),s.deleteShader(b),y=new Mo(s,m),M=qw(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Ow)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var rE=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rd(e),t.set(e,i)),i}},Rd=class{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}};function oE(n){return n===Fs||n===ka||n===za}function aE(n,e,t,i,s,r){let o=new ho,a=new Cd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,A,E,w,C){let L=E.fog,R=w.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||F,B),J=f[y.type],G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ne=Y!==void 0?Y.length:0,ye=0;R.morphAttributes.position!==void 0&&(ye=1),R.morphAttributes.normal!==void 0&&(ye=2),R.morphAttributes.color!==void 0&&(ye=3);let we,K,se,re;if(J){let ve=ki[J];we=ve.vertexShader,K=ve.fragmentShader}else{we=y.vertexShader,K=y.fragmentShader;let ve=a.getVertexShaderStage(y),St=a.getFragmentShaderStage(y);a.update(y,ve,St),se=ve.id,re=St.id}let xe=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),De=w.isInstancedMesh===!0,ft=w.isBatchedMesh===!0,Re=!!y.map,$e=!!y.matcap,rt=!!z,Xe=rt&&z.isPMREMTexture===!0,Wt=!!y.aoMap,Ft=!!y.lightMap,dn=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,Ii=!!y.displacementMap,rn=!!y.emissiveMap,ti=!!y.metalnessMap,ni=!!y.roughnessMap,ii=y.anisotropy>0,V=y.clearcoat>0,si=y.diffuseRoughness>0,Ot=y.dispersion>0,Bt=y.retroreflectivity>0,_e=y.iridescence>0,Jt=y.sheen>0,Fe=y.transmission>0,Ve=ii&&!!y.anisotropyMap,N=V&&!!y.clearcoatMap,P=V&&!!y.clearcoatNormalMap,X=V&&!!y.clearcoatRoughnessMap,oe=si&&!!y.diffuseRoughnessMap,ie=_e&&!!y.iridescenceMap,he=_e&&!!y.iridescenceThicknessMap,me=Jt&&!!y.sheenColorMap,Q=Jt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,fe=!!y.specularColorMap,O=!!y.specularIntensityMap,te=Fe&&!!y.transmissionMap,j=Fe&&!!y.thicknessMap,de=!!y.gradientMap,ce=!!y.alphaMap,ue=y.alphaTest>0,Ie=!!y.alphaHash,Ye=!!y.extensions,ae=Oi;y.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ne=Xe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:we,fragmentShader:K,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:ft,batchingColor:ft&&w._colorsTexture!==null,instancing:De,instancingColor:De&&w.instanceColor!==null,instancingMorph:De&&w.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Re,matcap:$e,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ne.length-1:null,envMapSize:Xe?Ne[0].width:null,aoMap:Wt,lightMap:Ft,bumpMap:dn,normalMap:wt,displacementMap:Ii,emissiveMap:rn,normalMapObjectSpace:wt&&y.normalMapType===Ig,normalMapTangentSpace:wt&&y.normalMapType===Th,packedNormalMap:wt&&y.normalMapType===Th&&oE(y.normalMap.format),metalnessMap:ti,roughnessMap:ni,anisotropy:ii,anisotropyMap:Ve,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:P,clearcoatRoughnessMap:X,diffuseRoughness:si,diffuseRoughnessMap:oe,dispersion:Ot,retroreflection:Bt,iridescence:_e,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Jt,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:O,transmission:Fe,transmissionMap:te,thicknessMap:j,gradientMap:de,opaque:y.transparent===!1&&y.blending===xo&&y.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Ie,combine:y.combine,mapUv:Re&&d(y.map.channel),aoMapUv:Wt&&d(y.aoMap.channel),lightMapUv:Ft&&d(y.lightMap.channel),bumpMapUv:dn&&d(y.bumpMap.channel),normalMapUv:wt&&d(y.normalMap.channel),displacementMapUv:Ii&&d(y.displacementMap.channel),emissiveMapUv:rn&&d(y.emissiveMap.channel),metalnessMapUv:ti&&d(y.metalnessMap.channel),roughnessMapUv:ni&&d(y.roughnessMap.channel),anisotropyMapUv:Ve&&d(y.anisotropyMap.channel),clearcoatMapUv:N&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(y.sheenRoughnessMap.channel),specularMapUv:ee&&d(y.specularMap.channel),specularColorMapUv:fe&&d(y.specularColorMap.channel),specularIntensityMapUv:O&&d(y.specularIntensityMap.channel),transmissionMapUv:te&&d(y.transmissionMap.channel),thicknessMapUv:j&&d(y.thicknessMap.channel),alphaMapUv:ce&&d(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(wt||ii),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!R.attributes.uv&&(Re||ce),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Re&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:rn&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(g(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let M=f[y.type],A;if(M){let E=ki[M];A=Xg.clone(E.uniforms)}else A=y.uniforms;return A}function S(y,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new sE(n,M,y,s),c.push(A),h.set(M,A)),A}function v(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:T}}function lE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function cE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function d0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,g,p){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=p),e++,_}function l(f,d,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let S=a(f,d,m,x,g,p);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(f,d,m,x,g,p){let _=a(f,d,m,x,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||cE),i.length>1&&i.sort(d||f0),s.length>1&&s.sort(d||f0)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new d0,n.set(i,[o])):s>=r.length?(o=new d0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function fE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dE=0;function pE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mE(n){let e=new uE,t=fE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ke,o=new ke;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,S=0,v=0,b=0,T=0,y=0,M=0,A=0,E=0;c.sort(pE);for(let C=0,L=c.length;C<L;C++){let R=c[C],F=R.color,B=R.intensity,z=R.distance,J=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fs?J=R.shadow.map.texture:J=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],B);E++}else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ne=t.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=J;let ye=Y.getViewportCount();for(let we=0;we<ye;we++)i.sunShadowMatrix[x+we]=Y.getMatrix(we),i.sunShadowCascade[x+we]=Y._cascadeData[we];x+=ye,m++}i.sun[d]=G,d++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ne=t.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=R.shadow.matrix,b++}i.directional[g]=G,g++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(F).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[_]=G;let Y=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,Y.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=Y.matrix,R.castShadow){let ne=t.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=J,y++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(F).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[S]=G,S++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let Y=R.shadow,ne=t.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=R.shadow.matrix,T++}i.point[p]=G,p++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[v]=G,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==S||w.hemiLength!==v||w.numSunShadows!==m||w.numDirectionalShadows!==b||w.numPointShadows!==T||w.numSpotShadows!==y||w.numSpotMaps!==M||w.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,w.sunLength=d,w.directionalLength=g,w.pointLength=p,w.spotLength=_,w.rectAreaLength=S,w.hemiLength=v,w.numSunShadows=m,w.numDirectionalShadows=b,w.numPointShadows=T,w.numSpotShadows=y,w.numSpotMaps=M,w.numLightProbes=E,i.version=dE++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function p0(n){let e=new mE(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new p0(n),e.set(s,[a])):r>=o.length?(a=new p0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var _E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xE=`uniform sampler2D shadow_pass;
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
}`,yE=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],vE=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],m0=new ke,Ha=new D,bd=new D;function SE(n,e,t){let i=new Ps,s=new Ce,r=new Ce,o=new zt,a=new Ac,l=new Cc,c={},h=t.maxTextureSize,u={[xi]:_n,[_n]:xi,[hn]:hn},f=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:_E,fragmentShader:xE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zn(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let p=this.type;this.render=function(T,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===lg&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(hr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==this.type;L&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=T.length;R<F;R++){let B=T[R],z=B.shadow;if(z===void 0){Ue("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_o){if(B.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qn(s.x,s.y,{format:Fs,type:Si,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new os(s.x,s.y,vi),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=is,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn}else B.isPointLight?(z.map=new Ga(s.x),z.map.depthTexture=new _a(s.x,yi)):(z.map=new qn(s.x,s.y),z.map.depthTexture=new os(s.x,s.y,yi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=is,this.type===Da?(z.map.depthTexture.compareFunction=G?od:rd,z.map.depthTexture.minFilter=Fn,z.map.depthTexture.magFilter=Fn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,M);let ne=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ye=0;ye<Y;ye++){let we=z.getCamera(ye);if(B.isPointLight){let K=z.camera,se=z.matrix,re=B.distance||K.far;re!==K.far&&(K.far=re,K.updateProjectionMatrix()),Ha.setFromMatrixPosition(B.matrixWorld),K.position.copy(Ha),bd.copy(K.position),bd.add(yE[ye]),K.up.copy(vE[ye]),K.lookAt(bd),K.updateMatrixWorld(),se.makeTranslation(-Ha.x,-Ha.y,-Ha.z),m0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(m0,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(z.map),n.clear());let K=z.getViewport(ye);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o)}i=z.getFrustum(ye),v(y,M,we,B,ne,this.type)}z.isPointLightShadow!==!0&&this.type===_o&&_(z,M),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(A,E,w)};function _(T,y){let M=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new qn(s.x,s.y,{format:Fs,type:Si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,M,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,M,d,x,null)}function S(T,y,M,A){let E=null,w=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)E=w;else if(E=M.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=E.uuid,L=y.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let F=R[L];F===void 0&&(F=E.clone(),R[L]=F,y.addEventListener("dispose",b)),E=F}if(E.visible=y.visible,E.wireframe=y.wireframe,A===_o?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=n.properties.get(E);C.light=M}return E}function v(T,y,M,A,E,w){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===_o)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let R=e.update(T),F=T.material;if(Array.isArray(F)){let B=R.groups;for(let z=0,J=B.length;z<J;z++){let G=B[z],Y=F[G.materialIndex];if(Y&&Y.visible){let ne=S(T,Y,A,w);T.onBeforeShadow(n,T,y,M,R,ne,G),n.renderBufferDirect(M,null,R,ne,T,G),T.onAfterShadow(n,T,y,M,R,ne,G)}}}else if(F.visible){let B=S(T,F,A,w);T.onBeforeShadow(n,T,y,M,R,B,null),n.renderBufferDirect(M,null,R,B,T,null),T.onAfterShadow(n,T,y,M,R,B,null)}}let L=T.children;for(let R=0,F=L.length;R<F;R++)v(L[R],y,M,A,E,w)}function b(T){T.target.removeEventListener("dispose",b);for(let M in c){let A=c[M],E=T.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function ME(n,e){function t(){let O=!1,te=new zt,j=null,de=new zt(0,0,0,0);return{setMask:function(ce){j!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),j=ce)},setLocked:function(ce){O=ce},setClear:function(ce,ue,Ie,Ye,ae){ae===!0&&(ce*=Ye,ue*=Ye,Ie*=Ye),te.set(ce,ue,Ie,Ye),de.equals(te)===!1&&(n.clearColor(ce,ue,Ie,Ye),de.copy(te))},reset:function(){O=!1,j=null,de.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,j=null,de=null,ce=null;return{setReversed:function(ue){if(te!==ue){let Ie=e.get("EXT_clip_control");ue?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),te=ue;let Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return te},setTest:function(ue){ue?le(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ue){j!==ue&&!O&&(n.depthMask(ue),j=ue)},setFunc:function(ue){if(te&&(ue=Vg[ue]),de!==ue){switch(ue){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=ue}},setLocked:function(ue){O=ue},setClear:function(ue){ce!==ue&&(ce=ue,te&&(ue=1-ue),n.clearDepth(ue))},reset:function(){O=!1,j=null,de=null,ce=null,te=!1}}}function s(){let O=!1,te=null,j=null,de=null,ce=null,ue=null,Ie=null,Ye=null,ae=null;return{setTest:function(Ne){O||(Ne?le(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!O&&(n.stencilMask(Ne),te=Ne)},setFunc:function(Ne,qe,ve){(j!==Ne||de!==qe||ce!==ve)&&(n.stencilFunc(Ne,qe,ve),j=Ne,de=qe,ce=ve)},setOp:function(Ne,qe,ve){(ue!==Ne||Ie!==qe||Ye!==ve)&&(n.stencilOp(Ne,qe,ve),ue=Ne,Ie=qe,Ye=ve)},setLocked:function(Ne){O=Ne},setClear:function(Ne){ae!==Ne&&(n.clearStencil(Ne),ae=Ne)},reset:function(){O=!1,te=null,j=null,de=null,ce=null,ue=null,Ie=null,Ye=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,_=null,S=null,v=null,b=null,T=null,y=null,M=new Oe(0,0,0),A=0,E=!1,w=null,C=null,L=null,R=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=J>=2);let Y=null,ne={},ye=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),K=new zt().fromArray(ye),se=new zt().fromArray(we);function re(O,te,j,de){let ce=new Uint8Array(4),ue=n.createTexture();n.bindTexture(O,ue),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<j;Ie++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(te+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ue}let xe={};xe[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(ro),dn(!1),wt(Of),le(n.CULL_FACE),Wt(hr);function le(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function De(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ft(O,te){return f[O]!==te?(n.bindFramebuffer(O,te),f[O]=te,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Re(O,te){let j=m,de=!1;if(O){j=d.get(te),j===void 0&&(j=[],d.set(te,j));let ce=O.textures;if(j.length!==ce.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ie=ce.length;ue<Ie;ue++)j[ue]=n.COLOR_ATTACHMENT0+ue;j.length=ce.length,de=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,de=!0);de&&n.drawBuffers(j)}function $e(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let rt={[ur]:n.FUNC_ADD,[hg]:n.FUNC_SUBTRACT,[ug]:n.FUNC_REVERSE_SUBTRACT};rt[fg]=n.MIN,rt[dg]=n.MAX;let Xe={[pg]:n.ZERO,[mg]:n.ONE,[gg]:n.SRC_COLOR,[Hf]:n.SRC_ALPHA,[Mg]:n.SRC_ALPHA_SATURATE,[vg]:n.DST_COLOR,[xg]:n.DST_ALPHA,[_g]:n.ONE_MINUS_SRC_COLOR,[Vf]:n.ONE_MINUS_SRC_ALPHA,[Sg]:n.ONE_MINUS_DST_COLOR,[yg]:n.ONE_MINUS_DST_ALPHA,[bg]:n.CONSTANT_COLOR,[wg]:n.ONE_MINUS_CONSTANT_COLOR,[Eg]:n.CONSTANT_ALPHA,[Tg]:n.ONE_MINUS_CONSTANT_ALPHA};function Wt(O,te,j,de,ce,ue,Ie,Ye,ae,Ne){if(O===hr){g===!0&&(De(n.BLEND),g=!1);return}if(g===!1&&(le(n.BLEND),g=!0),O!==cg){if(O!==p||Ne!==E){if((_!==ur||b!==ur)&&(n.blendEquation(n.FUNC_ADD),_=ur,b=ur),Ne)switch(O){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bf:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",O);break}else switch(O){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kf:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",O);break}S=null,v=null,T=null,y=null,M.set(0,0,0),A=0,p=O,E=Ne}return}ce=ce||te,ue=ue||j,Ie=Ie||de,(te!==_||ce!==b)&&(n.blendEquationSeparate(rt[te],rt[ce]),_=te,b=ce),(j!==S||de!==v||ue!==T||Ie!==y)&&(n.blendFuncSeparate(Xe[j],Xe[de],Xe[ue],Xe[Ie]),S=j,v=de,T=ue,y=Ie),(Ye.equals(M)===!1||ae!==A)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ae),M.copy(Ye),A=ae),p=O,E=!1}function Ft(O,te){O.side===hn?De(n.CULL_FACE):le(n.CULL_FACE);let j=O.side===_n;te&&(j=!j),dn(j),O.blending===xo&&O.transparent===!1?Wt(hr):Wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;a.setTest(de),de&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function dn(O){w!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),w=O)}function wt(O){O!==og?(le(n.CULL_FACE),O!==C&&(O===Of?n.cullFace(n.BACK):O===ag?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),C=O}function Ii(O){O!==L&&(z&&n.lineWidth(O),L=O)}function rn(O,te,j){O?(le(n.POLYGON_OFFSET_FILL),(R!==te||F!==j)&&(R=te,F=j,o.getReversed()&&(te=-te,j=-j),n.polygonOffset(te,j))):De(n.POLYGON_OFFSET_FILL)}function ti(O){O?le(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function ni(O){O===void 0&&(O=n.TEXTURE0+B-1),Y!==O&&(n.activeTexture(O),Y=O)}function ii(O,te,j){j===void 0&&(Y===null?j=n.TEXTURE0+B-1:j=Y);let de=ne[j];de===void 0&&(de={type:void 0,texture:void 0},ne[j]=de),(de.type!==O||de.texture!==te)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(O,te||xe[O]),de.type=O,de.texture=te)}function V(){let O=ne[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function si(){try{n.compressedTexImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ot(){try{n.compressedTexImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Bt(){try{n.texSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function _e(){try{n.texSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ve(){try{n.texStorage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function N(){try{n.texStorage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function P(){try{n.texImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function X(){try{n.texImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function oe(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ie(O,te){u[O]!==te&&(n.pixelStorei(O,te),u[O]=te)}function he(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function me(O){se.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function Q(O,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let de=j.get(O);de===void 0&&(de=n.getUniformBlockIndex(te,O.name),n.uniformBlockBinding(te,de,de),j.set(O,de))}function ee(O,te,j){let ce=c.get(te).get(O);l[ce]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,j),l[ce]=j)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,ne={},f={},l={},d=new WeakMap,m=[],x=null,g=!1,p=null,_=null,S=null,v=null,b=null,T=null,y=null,M=new Oe(0,0,0),A=0,E=!1,w=null,C=null,L=null,R=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:De,bindFramebuffer:ft,drawBuffers:Re,useProgram:$e,setBlending:Wt,setMaterial:Ft,setFlipSided:dn,setCullFace:wt,setLineWidth:Ii,setPolygonOffset:rn,setScissorTest:ti,activeTexture:ni,bindTexture:ii,unbindTexture:V,compressedTexImage2D:si,compressedTexImage3D:Ot,texImage2D:P,texImage3D:X,pixelStorei:ie,getParameter:oe,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:N,texSubImage2D:Bt,texSubImage3D:_e,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Fe,scissor:he,viewport:me,reset:fe}}function bE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,P){return g?new OffscreenCanvas(N,P):ua("canvas")}function _(N,P,X){let oe=1,ie=Ve(N);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let he=Math.floor(oe*ie.width),me=Math.floor(oe*ie.height);f===void 0&&(f=p(he,me));let Q=P?p(he,me):f;return Q.width=he,Q.height=me,Q.getContext("2d").drawImage(N,0,0,he,me),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+me+")."),Q}else return"data"in N&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function S(N){return N.generateMipmaps}function v(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,P,X,oe,ie,he=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=P;if(P===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8),X===n.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),X===n.SHORT&&me&&(Q=me.R16_SNORM_EXT)),P===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),P===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8),X===n.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),X===n.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),P===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),P===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),P===n.RGB&&(X===n.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),X===n.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),P===n.RGBA){let ee=he?ha:et.getTransfer(ie);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=ee===xt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),X===n.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(N,P){let X;return N?P===null||P===yi||P===dr?X=n.DEPTH24_STENCIL8:P===vi?X=n.DEPTH32F_STENCIL8:P===vo&&(X=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===yi||P===dr?X=n.DEPTH_COMPONENT24:P===vi?X=n.DEPTH_COMPONENT32F:P===vo&&(X=n.DEPTH_COMPONENT16),X}function M(N,P){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==cn&&N.minFilter!==Fn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function A(N){let P=new WeakRef(N);i.get(N).__ref=P,m.add(P),x.register(N,P,P)}function E(N){let P=i.get(N).__ref;P!==void 0&&(m.delete(P),x.unregister(P))}function w(N){L(N.target)}function C(N){R(N.target)}function L(N){N.removeEventListener("dispose",w),E(N),B(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function R(N){N.removeEventListener("dispose",C),E(N),J(N)}function F(){for(let N of m){let P=N.deref();P!==void 0&&(P.isRenderTarget===!0?R(P):L(P))}m.clear(),u.clear()}function B(N){let P=i.get(N);if(P.__webglInit===void 0)return;let X=N.source,oe=d.get(X);if(oe){let ie=oe[P.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(N),Object.keys(oe).length===0&&d.delete(X)}i.remove(N)}function z(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let X=N.source,oe=d.get(X);delete oe[P.__cacheKey],o.memory.textures--}function J(N){let P=i.get(N);P.__depthDisposeCallback&&P.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&L(X),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(P.__webglFramebuffer[ie]))for(let he=0;he<P.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(P.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(P.__webglFramebuffer[ie]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ie])}else{if(Array.isArray(P.__webglFramebuffer))for(let ie=0;ie<P.__webglFramebuffer.length;ie++)n.deleteFramebuffer(P.__webglFramebuffer[ie]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ie=0;ie<P.__webglColorRenderbuffer.length;ie++)P.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ie]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let oe=N.textures;for(let ie=0,he=oe.length;ie<he;ie++){let me=i.get(oe[ie]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(oe[ie])}i.remove(N)}let G=0;function Y(){G=0}function ne(){return G}function ye(N){G=N}function we(){let N=G;return N>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function K(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.mipmapsAutoUpdate),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function se(N,P){let X=i.get(N);if(N.isVideoTexture&&Jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let oe=N.image;if(oe===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(X,N,P);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+P)}function re(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Ft(X,N,P);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+P)}function xe(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Ft(X,N,P);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+P)}function le(N,P){let X=i.get(N);if(N.version>0&&X.__version!==N.version){dn(X,N,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+P)}let De={[gc]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},ft={[cn]:n.NEAREST,[Rg]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Gc]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Re={[Dg]:n.NEVER,[ad]:n.ALWAYS,[Ng]:n.LESS,[rd]:n.LEQUAL,[Ug]:n.EQUAL,[od]:n.GEQUAL,[Fg]:n.GREATER,[Og]:n.NOTEQUAL};function $e(N,P){if(P.type===vi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Fn||P.magFilter===Gc||P.magFilter===Na||P.magFilter===as||P.minFilter===Fn||P.minFilter===Gc||P.minFilter===Na||P.minFilter===as)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,De[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,De[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,De[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ft[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ft[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Re[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===cn||P.minFilter!==Na&&P.minFilter!==as||P.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function rt(N,P){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",w),A(P));let oe=P.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let he=K(P);if(he!==N.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[he].usedTimes++;let me=ie[N.__cacheKey];me!==void 0&&(ie[N.__cacheKey].usedTimes--,me.usedTimes===0&&z(P)),N.__cacheKey=he,N.__webglTexture=ie[he].texture}return X}function Xe(N,P,X){return Math.floor(Math.floor(N/X)/P)}function Wt(N,P,X,oe){let he=N.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,X,oe,P.data);else{he.sort((O,te)=>O.start-te.start);let me=0;for(let O=1;O<he.length;O++){let te=he[me],j=he[O],de=te.start+te.count,ce=Xe(j.start,P.width,4),ue=Xe(te.start,P.width,4);j.start<=de+1&&ce===ue&&Xe(j.start+j.count-1,P.width,4)===ce?te.count=Math.max(te.count,j.start+j.count-te.start):(++me,he[me]=j)}he.length=me+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let O=0,te=he.length;O<te;O++){let j=he[O],de=Math.floor(j.start/4),ce=Math.ceil(j.count/4),ue=de%P.width,Ie=Math.floor(de/P.width),Ye=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ie,Ye,ae,X,oe,P.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Ft(N,P,X){let oe=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(oe=n.TEXTURE_3D);let ie=rt(N,P),he=P.source;t.bindTexture(oe,N.__webglTexture,n.TEXTURE0+X);let me=i.get(he);if(he.version!==me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ae=et.getPrimaries(et.workingColorSpace),Ne=P.colorSpace===cs?null:et.getPrimaries(P.colorSpace),qe=P.colorSpace===cs||ae===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ee=_(P.image,!1,s.maxTextureSize);ee=Fe(P,ee);let fe=r.convert(P.format,P.colorSpace),O=r.convert(P.type),te=T(P.internalFormat,fe,O,P.normalized,P.colorSpace,P.isVideoTexture);$e(oe,P);let j,de=P.mipmaps,ce=P.isVideoTexture!==!0,ue=me.__version===void 0||ie===!0,Ie=he.dataReady,Ye=M(P,ee);if(P.isDepthTexture)te=y(P.format===ls,P.type),ue&&(ce?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,O,null));else if(P.isDataTexture)if(de.length>0){ce&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,O,j.data):t.texImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,fe,O,j.data);P.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,ee.width,ee.height),Ie&&Wt(P,ee,fe,O)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,O,ee.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,te,de[0].width,de[0].height,ee.depth);for(let ae=0,Ne=de.length;ae<Ne;ae++)if(j=de[ae],P.format!==Mi)if(fe!==null)if(ce){if(Ie)if(P.layerUpdates.size>0){let qe=gd(j.width,j.height,P.format,P.type);for(let ve of P.layerUpdates){let St=j.data.subarray(ve*qe/j.data.BYTES_PER_ELEMENT,(ve+1)*qe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ve,j.width,j.height,1,fe,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,O,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,fe,O,j.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],P.format!==Mi?fe!==null?ce?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,O,j.data):t.texImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,fe,O,j.data)}else if(P.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,te,ee.width,ee.height,ee.depth),Ie)if(P.layerUpdates.size>0){let ae=gd(ee.width,ee.height,P.format,P.type);for(let Ne of P.layerUpdates){let qe=ee.data.subarray(Ne*ae/ee.data.BYTES_PER_ELEMENT,(Ne+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,fe,O,qe)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,O,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,O,ee.data);else if(P.isData3DTexture)ce?(ue&&t.texStorage3D(n.TEXTURE_3D,Ye,te,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,O,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,O,ee.data);else if(P.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(n.TEXTURE_2D,Ye,te,ee.width,ee.height);else{let ae=ee.width,Ne=ee.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(n.TEXTURE_2D,qe,te,ae,Ne,0,fe,O,null),ae>>=1,Ne>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),u.add(P),ae.onpaint=Ne=>{let qe=Ne.changedElements;for(let ve of u)qe.includes(ve.image)&&(ve.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let qe=n.RGBA,ve=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,ve,St,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ce&&ue){let ae=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ye,te,ae.width,ae.height)}for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,O,j):t.texImage2D(n.TEXTURE_2D,ae,te,fe,O,j);P.generateMipmaps=!1}else if(ce){if(ue){let ae=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ye,te,ae.width,ae.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,O,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,O,ee);S(P)&&P.mipmapsAutoUpdate===!0&&v(oe),me.__version=he.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function dn(N,P,X){if(P.image.length!==6)return;let oe=rt(N,P),ie=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let he=i.get(ie);if(ie.version!==he.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let me=et.getPrimaries(et.workingColorSpace),Q=P.colorSpace===cs?null:et.getPrimaries(P.colorSpace),ee=P.colorSpace===cs||me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=P.isCompressedTexture||P.image[0].isCompressedTexture,O=P.image[0]&&P.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!fe&&!O?te[ve]=_(P.image[ve],!0,s.maxCubemapSize):te[ve]=O?P.image[ve].image:P.image[ve],te[ve]=Fe(P,te[ve]);let j=te[0],de=r.convert(P.format,P.colorSpace),ce=r.convert(P.type),ue=T(P.internalFormat,de,ce,P.normalized,P.colorSpace),Ie=P.isVideoTexture!==!0,Ye=he.__version===void 0||oe===!0,ae=ie.dataReady,Ne=M(P,j);$e(n.TEXTURE_CUBE_MAP,P);let qe;if(P.isDepthTexture){if(ue=y(P.format===ls,P.type),Ye)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,j.width,j.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,j.width,j.height,0,de,ce,null)}else if(fe){Ie&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ue,j.width,j.height);for(let ve=0;ve<6;ve++){qe=te[ve].mipmaps;for(let St=0;St<qe.length;St++){let on=qe[St];P.format!==Mi?de!==null?Ie?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St,0,0,on.width,on.height,de,on.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St,ue,on.width,on.height,0,on.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St,0,0,on.width,on.height,de,ce,on.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St,ue,on.width,on.height,0,de,ce,on.data)}}}else{if(qe=P.mipmaps,Ie&&Ye){qe.length>0&&Ne++;let ve=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(O){Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,de,ce,te[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,te[ve].width,te[ve].height,0,de,ce,te[ve].data);for(let St=0;St<qe.length;St++){let bs=qe[St].image[ve].image;Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St+1,0,0,bs.width,bs.height,de,ce,bs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St+1,ue,bs.width,bs.height,0,de,ce,bs.data)}}else{Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de,ce,te[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,de,ce,te[ve]);for(let St=0;St<qe.length;St++){let on=qe[St];Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St+1,0,0,de,ce,on.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,St+1,ue,de,ce,on.image[ve])}}}S(P)&&P.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),he.__version=ie.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function wt(N,P,X,oe,ie,he){let me=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=T(X.internalFormat,me,Q,X.normalized,X.colorSpace),fe=i.get(P),O=i.get(X);if(O.__renderTarget=P,!fe.__hasExternalTextures){let te=Math.max(1,P.width>>he),j=Math.max(1,P.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,j,P.depth,0,me,Q,null):t.texImage2D(ie,he,ee,te,j,0,me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),_e(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,O.__webglTexture,0,Bt(P)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,O.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ii(N,P,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let oe=P.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,he=y(P.stencilBuffer,ie),me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(P),he,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(P),he,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,he,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,N)}else{let oe=P.textures;for(let ie=0;ie<oe.length;ie++){let he=oe[ie],me=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=T(he.internalFormat,me,Q,he.normalized,he.colorSpace);_e(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(P),ee,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(P),ee,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ee,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rn(N,P,X){let oe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(P.depthTexture);ie.__renderTarget=P;let he=oe?P.depthTexture.image[0]:P.depthTexture.image;(!ie.__webglTexture||he.width!==P.width||he.height!==P.height)&&(he.width=P.width,he.height=P.height,P.depthTexture.needsUpdate=!0),oe?le(P.depthTexture,0):se(P.depthTexture,0);let me=ie.__webglTexture,Q=Bt(P),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,fe=P.depthTexture.format===ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===is)_e(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,me,0);else if(P.depthTexture.format===ls)_e(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(N){let P=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),oe){let ie=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),P.__depthDisposeCallback=ie}P.__boundDepthTexture=oe}if(N.depthTexture&&!P.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)rn(P.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?rn(P.__webglFramebuffer[0],N,0):rn(P.__webglFramebuffer,N,0);else if(X){P.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[oe]),P.__webglDepthbuffer[oe]===void 0)P.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ii(P.__webglDepthbuffer[oe],N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=P.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Ii(P.__webglDepthbuffer,N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(N,P,X){let oe=i.get(N);P!==void 0&&wt(oe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ti(N)}function ii(N){let P=N.texture,X=i.get(N),oe=i.get(P);N.addEventListener("dispose",C),A(N);let ie=N.textures,he=N.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=P.version,o.memory.textures++),he){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(P.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<P.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else X.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(P.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<P.mipmaps.length;Q++)X.__webglFramebuffer[Q]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(me)for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=i.get(ie[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];X.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),O=r.convert(ee.type),te=T(ee.internalFormat,fe,O,ee.normalized,ee.colorSpace,N.isXRRenderTarget===!0),j=Bt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,te,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Ii(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(n.TEXTURE_CUBE_MAP,P);for(let Q=0;Q<6;Q++)if(P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)wt(X.__webglFramebuffer[Q][ee],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else wt(X.__webglFramebuffer[Q],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(P)?v(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=ie[Q],O=i.get(fe),te=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,O.__webglTexture),$e(te,fe),wt(X.__webglFramebuffer,N,fe,n.COLOR_ATTACHMENT0+Q,te,0),S(fe)&&v(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),$e(Q,P),P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)wt(X.__webglFramebuffer[ee],N,P,n.COLOR_ATTACHMENT0,Q,ee);else wt(X.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,Q,0);S(P)?v(Q):P.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ti(N)}function V(N){let P=N.textures;for(let X=0,oe=P.length;X<oe;X++){let ie=P[X];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let he=b(N),me=i.get(ie).__webglTexture;t.bindTexture(he,me),v(he),t.unbindTexture()}}}let si=[];function Ot(N){if(N.samples>0){if(_e(N)===!1){let P=N.textures,X=N.width,oe=N.height,ie=n.COLOR_BUFFER_BIT,he=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(N),Q=P.length>1;if(Q)for(let fe=0;fe<P.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<P.length;fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let O=i.get(P[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,n.NEAREST),l===!0&&(si.length=0,si.push(n.COLOR_ATTACHMENT0+fe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&si.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<P.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let O=i.get(P[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Bt(N){return Math.min(s.maxSamples,N.samples)}function _e(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Jt(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function Fe(N,P){let X=N.colorSpace,oe=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==ca&&X!==cs&&(et.getTransfer(X)===xt?(oe!==Mi||ie!==Hn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",X)),P}function Ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=ye,this.setTexture2D=se,this.setTexture2DArray=re,this.setTexture3D=xe,this.setTextureCube=le,this.rebindTextures=ni,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=_e,this.dispose=F}function wE(n,e){function t(i,s=cs){let r,o=et.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===nd)return n.ALPHA;if(i===id)return n.RGB;if(i===Mi)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===sd)return n.RED;if(i===qc)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===Zc)return n.RGBA_INTEGER;if(i===Ua||i===Fa||i===Oa||i===Ba)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===Jc||i===jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===ka||i===rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eh||i===th)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return r.COMPRESSED_R11_EAC;if(i===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===_h||i===xh||i===yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vh||i===Sh||i===Mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vh)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bh||i===wh||i===za||i===Eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var EE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TE=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fi({vertexShader:EE,fragmentShader:TE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zn(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Pd,p={},_=t.getContextAttributes(),S=null,v=null,b=[],T=[],y=new Ce,M=null,A=null,E=new Un;E.viewport=new zt;let w=new Un;w.viewport=new zt;let C=[E,w],L=new kc,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=b[K];return se===void 0&&(se=new uo,b[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=b[K];return se===void 0&&(se=new uo,b[K]=se),se.getGripSpace()},this.getHand=function(K){let se=b[K];return se===void 0&&(se=new uo,b[K]=se),se.getHandSpace()};function B(K){let se=T.indexOf(K.inputSource);if(se===-1)return;let re=b[se];re!==void 0&&(re.update(K.inputSource,K.frame,c||o),re.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let K=0;K<b.length;K++){let se=T[K];se!==null&&(T[K]=null,b[K].disconnect(se))}R=null,F=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?ls:is,xe=_.stencil?dr:yi);let De={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new qn(f.textureWidth,f.textureHeight,{format:Mi,type:Hn,depthTexture:new os(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new qn(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let se=0;se<K.removed.length;se++){let re=K.removed[se],xe=T.indexOf(re);xe>=0&&(T[xe]=null,b[xe].disconnect(re))}for(let se=0;se<K.added.length;se++){let re=K.added[se],xe=T.indexOf(re);if(xe===-1){for(let De=0;De<b.length;De++)if(De>=T.length){T.push(re),xe=De;break}else if(T[De]===null){T[De]=re,xe=De;break}if(xe===-1)break}let le=b[xe];le&&le.connect(re)}}function G(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,re=K.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(re=g.depthFar)),L.near=w.near=E.near=se,L.far=w.far=E.far=re,(R!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,F=L.far),L.layers.mask=K.layers.mask|6,E.layers.mask=L.layers.mask&-5,w.layers.mask=L.layers.mask&-3;let xe=K.parent,le=L.cameras;G(L,xe);for(let De=0;De<le.length;De++)G(le[De],xe);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,L,xe)};function Y(K,se,re){re===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let ne=null;function ye(K,se){if(h=se.getViewerPose(c||o),m=se,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let xe=!1;re.length!==L.cameras.length&&(L.cameras.length=0,xe=!0);for(let Re=0;Re<re.length;Re++){let $e=re[Re],rt=null;if(d!==null)rt=d.getViewport($e);else{let Wt=u.getViewSubImage(f,$e);rt=Wt.viewport,Re===0&&(e.setRenderTargetTextures(v,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(v))}let Xe=C[Re];Xe===void 0&&(Xe=new Un,Xe.layers.enable(Re),Xe.viewport=new zt,C[Re]=Xe),Xe.matrix.fromArray($e.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray($e.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(rt.x,rt.y,rt.width,rt.height),Re===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xe===!0&&L.cameras.push(Xe)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Re=u.getDepthInformation(re[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,s.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Re=0;Re<re.length;Re++){let $e=re[Re].camera;if($e){let rt=p[$e];rt||(rt=new xa,p[$e]=rt);let Xe=u.getCameraImage($e);rt.sourceTexture=Xe}}}}for(let re=0;re<b.length;re++){let xe=T[re],le=b[re];xe!==null&&le!==void 0&&le.update(xe,se,c||o)}ne&&ne(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let we=new g0;we.setAnimationLoop(ye),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},AE=new ke,T0=new He;T0.set(-1,0,0,0,1,0,0,0,1);function CE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,dd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),S=_.envMap,v=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(AE.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(T0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RE(n,e,t,i){let s={},r={};function o(_,S){let v=S.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let b=S.program;i.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let S=n.createBuffer(),v=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,y=v.length;T<y;T++){let M=v[T];if(Array.isArray(M))for(let A=0,E=M.length;A<E;A++)h(M[A],T,A,b);else h(M,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,v,b){if(f(_,S,v,b)===!0){let T=_.__offset,y=_.value;if(Array.isArray(y)){let M=0;for(let A=0;A<y.length;A++){let E=y[A],w=x(E,!0);u(E,_.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function u(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function f(_,S,v,b){let T=_.value,y=S+"_"+v;if(Array.isArray(T)){b[y]===void 0&&(b[y]=[]);let M=b[y],A=!1;for(let E=0;E<T.length;E++)d(T[E],M,E)===!0&&(A=!0);return A}return d(T,b,y)}function d(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let b=S[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let S=_.uniforms,v=0,b=16;for(let y=0,M=S.length;y<M;y++){let A=Array.isArray(S[y])?S[y]:[S[y]];for(let E=0,w=A.length;E<w;E++){let C=A[E],L=Array.isArray(C.value)?C.value:[C.value],R=Array.isArray(S[y])||Array.isArray(C.value),F=v;for(let z=0,J=L.length;z<J;z++){let G=L[z],Y=x(G,R),ne=v%b,ye=ne%Y.boundary,we=ne+ye;v+=ye,we!==0&&b-we<Y.storage&&(v+=b-we),z===0&&(F=v),v+=Y.storage}let B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((v-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let T=v%b;return T>0&&(v+=b-T),_.__size=v,_.__cache={},this}function x(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let S=_.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function IE(){return Bi===null&&(Bi=new Mc(PE,16,16,Fs,Si),Bi.name="DFG_LUT",Bi.minFilter=Fn,Bi.magFilter=Fn,Bi.wrapS=Di,Bi.wrapT=Di,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Ph=class{constructor(e={}){let{canvas:t=kg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,g=new Set([Zc,Yc,qc]),p=new Set([Hn,yi,vo,dr,$c,Xc]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,y=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,w=!1,C=null,L=null,R=null,F=null;this._outputColorSpace=Nn;let B=0,z=0,J=null,G=-1,Y=null,ne=new zt,ye=new zt,we=null,K=new Oe(0),se=0,re=t.width,xe=t.height,le=1,De=null,ft=null,Re=new zt(0,0,re,xe),$e=new zt(0,0,re,xe),rt=!1,Xe=new Ps,Wt=new bc,Ft=!1,dn=!1,wt=new ke,Ii=new D,rn=new zt,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ni=!1;function ii(){return J===null?le:1}let V=i;function si(I,k){return t.getContext(I,k)}let Ot,Bt,_e,Jt,Fe,Ve,N,P,X,oe,ie,he,me,Q,ee,fe,O,te,j,de,ce,ue,Ie;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),V===null){let k="webgl2";if(V=si(k,I),V===null)throw si(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(I){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be("WebGLRenderer: "+I.message),I}function Ye(){Ot=new Vb(V),Ot.init(),ce=new wE(V,Ot),Bt=new Ib(V,Ot,e,ce),_e=new ME(V,Ot),Bt.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),L=V.createFramebuffer(),R=V.createFramebuffer(),F=V.createFramebuffer(),Jt=new $b(V),Fe=new lE,Ve=new bE(V,Ot,_e,Fe,Bt,ce,Jt),N=new Hb(E),P=new qv(V),ue=new Rb(V,P),X=new Gb(V,P,Jt,ue),oe=new qb(V,X,P,ue,Jt),te=new Xb(V,Bt,Ve),ee=new Lb(Fe),ie=new aE(E,N,Ot,Bt,ue,ee),he=new CE(E,Fe),me=new hE,Q=new gE(Ot),O=new Cb(E,N,_e,oe,m,l),fe=new SE(E,oe,Bt),Ie=new RE(V,Jt,Bt,_e),j=new Pb(V,Ot,Jt),de=new Wb(V,Ot,Jt),Jt.programs=ie.programs,E.capabilities=Bt,E.extensions=Ot,E.properties=Fe,E.renderLists=me,E.shadowMap=fe,E.state=_e,E.info=Jt}x!==Hn&&(A=new Zb(x,t.width,t.height,a,s,r));let ae=new Id(E,V);this.xr=ae,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(I){I!==void 0&&(le=I,this.setSize(re,xe,!1))},this.getSize=function(I){return I.set(re,xe)},this.setSize=function(I,k,Z=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}re=I,xe=k,t.width=Math.floor(I*le),t.height=Math.floor(k*le),Z===!0&&(t.style.width=I+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,I,k)},this.getDrawingBufferSize=function(I){return I.set(re*le,xe*le).floor()},this.setDrawingBufferSize=function(I,k,Z){re=I,xe=k,le=Z,t.width=Math.floor(I*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,I,k)},this.setEffects=function(I){if(x===Hn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let k=0;k<I.length;k++)if(I[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ne)},this.getViewport=function(I){return I.copy(Re)},this.setViewport=function(I,k,Z,$){I.isVector4?Re.set(I.x,I.y,I.z,I.w):Re.set(I,k,Z,$),_e.viewport(ne.copy(Re).multiplyScalar(ii()).round())},this.getScissor=function(I){return I.copy($e)},this.setScissor=function(I,k,Z,$){I.isVector4?$e.set(I.x,I.y,I.z,I.w):$e.set(I,k,Z,$),_e.scissor(ye.copy($e).multiplyScalar(ii()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){_e.setScissorTest(rt=I)},this.setOpaqueSort=function(I){De=I},this.setTransparentSort=function(I){ft=I},this.getClearColor=function(I){return I.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(I=!0,k=!0,Z=!0){let $=0;if(I){let q=!1;if(J!==null){let ge=J.texture.format;q=g.has(ge)}if(q){let ge=J.texture.type,Ee=p.has(ge),pe=O.getClearColor(),Me=O.getClearAlpha(),Pe=pe.r,Ge=pe.g,je=pe.b;Ee?(_[0]=Pe,_[1]=Ge,_[2]=je,_[3]=Me,V.clearBufferuiv(V.COLOR,0,_)):(S[0]=Pe,S[1]=Ge,S[2]=je,S[3]=Me,V.clearBufferiv(V.COLOR,0,S))}else $|=V.COLOR_BUFFER_BIT}k&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),O.dispose(),me.dispose(),Q.dispose(),Ve.dispose(),Fe.dispose(),N.dispose(),oe.dispose(),X.dispose(),ue.dispose(),Ie.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",_m),ae.removeEventListener("sessionend",xm),Qs.stop()};function Ne(I){I.preventDefault(),cd("WebGLRenderer: Context Lost."),w=!0}function qe(){cd("WebGLRenderer: Context Restored."),w=!1;let I=Jt.autoReset,k=fe.enabled,Z=fe.autoUpdate,$=fe.needsUpdate,q=fe.type;Ye(),Jt.autoReset=I,fe.enabled=k,fe.autoUpdate=Z,fe.needsUpdate=$,fe.type=q}function ve(I){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function St(I){let k=I.target;k.removeEventListener("dispose",St),on(k)}function on(I){bs(I),Fe.remove(I)}function bs(I){let k=Fe.get(I).programs;k!==void 0&&(k.forEach(function(Z){ie.releaseProgram(Z)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,k,Z,$,q,ge){k===null&&(k=ti);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Dy(I,k,Z,$,q);_e.setMaterial($,Ee);let Me=Z.index,Pe=1;if($.wireframe===!0){if(Me=X.getWireframeAttribute(Z),Me===void 0)return;Pe=2}let Ge=Z.drawRange,je=Z.attributes.position,Te=Ge.start*Pe,Qe=(Ge.start+Ge.count)*Pe;ge!==null&&(Te=Math.max(Te,ge.start*Pe),Qe=Math.min(Qe,(ge.start+ge.count)*Pe)),Me!==null?(Te=Math.max(Te,0),Qe=Math.min(Qe,Me.count)):je!=null&&(Te=Math.max(Te,0),Qe=Math.min(Qe,je.count));let qt=Qe-Te;if(qt<0||qt===1/0)return;ue.setup(q,$,pe,Z,Me);let Pt,At=j;if(Me!==null&&(Pt=P.get(Me),At=de,At.setIndex(Pt)),q.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*ii()),At.setMode(V.LINES)):At.setMode(V.TRIANGLES);else if(q.isLine){let bn=$.linewidth;bn===void 0&&(bn=1),_e.setLineWidth(bn*ii()),q.isLineSegments?At.setMode(V.LINES):q.isLineLoop?At.setMode(V.LINE_LOOP):At.setMode(V.LINE_STRIP)}else q.isPoints?At.setMode(V.POINTS):q.isSprite&&At.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let bn=q._multiDrawStarts,Ae=q._multiDrawCounts,Dn=q._multiDrawCount,dt=Me?P.get(Me).bytesPerElement:1,er=Fe.get($).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)er.setValue(V,"_gl_DrawID",wn),At.render(bn[wn]/dt,Ae[wn])}else if(q.isInstancedMesh)At.renderInstances(Te,qt,q.count);else if(Z.isInstancedBufferGeometry){let bn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,bn);At.renderInstances(Te,qt,Ae)}else At.render(Te,qt)};function gm(I,k,Z,$){C!==null&&I.isNodeMaterial&&C.setObject($,I),Ft===!0&&ee.setState(I,Z,!1),I.transparent===!0&&I.side===hn&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,ea(I,k,$),I.side=xi,I.needsUpdate=!0,ea(I,k,$),I.side=hn):ea(I,k,$)}this.compile=function(I,k,Z=null){Z===null&&(Z=I),C!==null&&C.renderStart(I,k,Z),T=Q.get(Z),T.init(k),M.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),I!==Z&&I.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),dn=this.localClippingEnabled,Ft=ee.init(this.clippingPlanes,dn),Ft===!0&&ee.setGlobalState(this.clippingPlanes,k),C!==null&&fe.render(T.state.shadowsArray,Z,k);let $=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let pe=ge[Ee];gm(pe,Z,k,q),$.add(pe)}else gm(ge,Z,k,q),$.add(ge)}),T=M.pop(),C!==null&&C.renderEnd(),$},this.compileAsync=function(I,k,Z=null){let $=this.compile(I,k,Z);return new Promise(q=>{function ge(){if($.forEach(function(Ee){let Me=Fe.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&$.delete(Ee)}),$.size===0){q(I);return}setTimeout(ge,10)}Ot.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let tf=null;function Iy(I){tf&&tf(I)}function _m(){Qs.stop()}function xm(){Qs.start()}let Qs=new g0;Qs.setAnimationLoop(Iy),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(I){tf=I,ae.setAnimationLoop(I),I===null?Qs.stop():Qs.start()},ae.addEventListener("sessionstart",_m),ae.addEventListener("sessionend",xm),this.render=function(I,k){if(k!==void 0&&k.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C!==null&&C.renderStart(I,k);let Z=ae.enabled===!0&&ae.isPresenting===!0,$=A!==null&&(J===null||Z)&&A.begin(E,J);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,k,J),T=Q.get(I,M.length),T.init(k),T.state.textureUnits=Ve.getTextureUnits(),M.push(T),wt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Wt.setFromArrayCamera(k):Xe.setFromProjectionMatrix(wt,oi,k.reversedDepth),dn=this.localClippingEnabled,Ft=ee.init(this.clippingPlanes,dn),b=me.get(I,y.length),b.init(),y.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ee=E.xr.getDepthSensingMesh();Ee!==null&&nf(Ee,k,-1/0,E.sortObjects)}nf(I,k,0,E.sortObjects),b.finish(),C!==null&&C.updateLights(T.state.lightsArray),E.sortObjects===!0&&b.sort(De,ft),ni=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ni&&O.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&ee.beginShadows();let q=T.state.shadowsArray;if(fe.render(q,I,k),Ft===!0&&ee.endShadows(),($&&A.hasRenderPass())===!1){let Ee=b.opaque,pe=b.transmissive;if(T.setupLights(),k.isArrayCamera){let Me=k.cameras;if(pe.length>0)for(let Pe=0,Ge=Me.length;Pe<Ge;Pe++){let je=Me[Pe];vm(Ee,pe,I,je)}ni&&O.render(I);for(let Pe=0,Ge=Me.length;Pe<Ge;Pe++){let je=Me[Pe];ym(b,I,je,je.viewport)}}else pe.length>0&&vm(Ee,pe,I,k),ni&&O.render(I),ym(b,I,k)}J!==null&&z===0&&(Ve.updateMultisampleRenderTarget(J),Ve.updateRenderTargetMipmap(J)),$&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,k),ue.resetDefaultState(),G=-1,Y=null,M.pop(),M.length>0?(T=M[M.length-1],Ve.setTextureUnits(T.state.textureUnits),Ft===!0&&ee.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,C!==null&&C.renderEnd()};function nf(I,k,Z,$){if(I.visible===!1)return;if(I.layers.test(k.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(k);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ee=k.isArrayCamera?Wt:Xe;if(!I.frustumCulled||I.intersectsFrustum(Ee)){$&&rn.setFromMatrixPosition(I.matrixWorld).applyMatrix4(wt);let pe=oe.update(I),Me=I.material;Me.visible&&b.push(I,pe,Me,Z,rn.z,null,k)}}else if(I.isMesh||I.isLine||I.isPoints){let Ee=k.isArrayCamera?Wt:Xe;if(!I.frustumCulled||I.intersectsFrustum(Ee)){let pe=oe.update(I),Me=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),rn.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),rn.copy(pe.boundingSphere.center)),rn.applyMatrix4(I.matrixWorld).applyMatrix4(wt)),Array.isArray(Me)){let Pe=pe.groups;for(let Ge=0,je=Pe.length;Ge<je;Ge++){let Te=Pe[Ge],Qe=Me[Te.materialIndex];Qe&&Qe.visible&&b.push(I,pe,Qe,Z,rn.z,Te,k)}}else Me.visible&&b.push(I,pe,Me,Z,rn.z,null,k)}}}let ge=I.children;for(let Ee=0,pe=ge.length;Ee<pe;Ee++)nf(ge[Ee],k,Z,$)}function ym(I,k,Z,$){let{opaque:q,transmissive:ge,transparent:Ee}=I;T.setupLightsView(Z),Ft===!0&&ee.setGlobalState(E.clippingPlanes,Z),$&&_e.viewport(ne.copy($)),q.length>0&&Dl(q,k,Z),ge.length>0&&Dl(ge,k,Z),Ee.length>0&&Dl(Ee,k,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function vm(I,k,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Te=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new qn(1,1,{generateMipmaps:!0,type:Te?Si:Hn,minFilter:as,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ge=T.state.transmissionRenderTarget[$.id],Ee=$.viewport||ne;ge.setSize(Ee.z*E.transmissionResolutionScale,Ee.w*E.transmissionResolutionScale);let pe=E.getRenderTarget(),Me=E.getActiveCubeFace(),Pe=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(K),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),ni&&O.render(Z);let Ge=E.toneMapping;E.toneMapping=Oi;let je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),Ft===!0&&ee.setGlobalState(E.clippingPlanes,$),Dl(I,Z,$),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Qe=0,qt=k.length;Qe<qt;Qe++){let Pt=k[Qe],{object:At,geometry:bn,material:Ae,group:Dn}=Pt;if(Ae.side===hn&&At.layers.test($.layers)){let dt=Ae.side;Ae.side=_n,Ae.needsUpdate=!0,Sm(At,Z,$,bn,Ae,Dn),Ae.side=dt,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}E.setRenderTarget(pe,Me,Pe),E.setClearColor(K,se),je!==void 0&&($.viewport=je),E.toneMapping=Ge}function Dl(I,k,Z){let $=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ge=I.length;q<ge;q++){let Ee=I[q],{object:pe,geometry:Me,group:Pe}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&$!==null&&(Ge=$),pe.layers.test(Z.layers)&&Sm(pe,k,Z,Me,Ge,Pe)}}function Sm(I,k,Z,$,q,ge){C!==null&&q.isNodeMaterial&&C.setObject(I,q),I.onBeforeRender(E,k,Z,$,q,ge),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(E,k,Z,$,I,ge),q.transparent===!0&&q.side===hn&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,E.renderBufferDirect(Z,k,$,q,I,ge),q.side=xi,q.needsUpdate=!0,E.renderBufferDirect(Z,k,$,q,I,ge),q.side=hn):E.renderBufferDirect(Z,k,$,q,I,ge),I.onAfterRender(E,k,Z,$,q,ge)}function Mm(I){let k=0;for(let Z of I)Z.texture!==null&&k++;return k}function ea(I,k,Z){k.isScene!==!0&&(k=ti);let $=Fe.get(I),q=T.state.lights,ge=T.state.shadowsArray,Ee=q.state.version,pe=ie.getParameters(I,q.state,ge,k,Z,T.state.lightProbeGridArray),Me=ie.getProgramCacheKey(pe),Pe=$.programs;$.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let Ge=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;$.envMap=N.get(I.envMap||$.environment,Ge),$.envMapRotation=$.environment!==null&&I.envMap===null?k.environmentRotation:I.envMapRotation,Pe===void 0&&(I.addEventListener("dispose",St),Pe=new Map,$.programs=Pe,$.programVariants=new Map);let je=Pe.get(Me);if(je!==void 0){if($.currentProgram===je&&$.lightsStateVersion===Ee)return wm(I,pe),je}else pe.uniforms=ie.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,Z,pe),I.onBeforeCompile(pe,E),je=ie.acquireProgram(pe,Me),Pe.set(Me,je),$.uniforms=pe.uniforms;let Te=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Te.clippingPlanes=ee.uniform),wm(I,pe),$.needsLights=Uy(I),$.lightsStateVersion=Ee,$.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=Mm(T.state.lightProbeGridArray),$.currentProgram=je,$.uniformsList=null,je}function Ly(I,k,Z,$,q){let ge=Fe.get(I),Ee=ge.currentProgram.id+","+$+","+q,pe=ge.programVariants.get(Ee);return pe===void 0?(pe=ea(I,k,Z),ge.programVariants.set(Ee,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=q),pe}function bm(I){if(I.uniformsList===null){let k=I.currentProgram.getUniforms();I.uniformsList=Mo.seqWithValue(k.seq,I.uniforms)}return I.uniformsList}function wm(I,k){let Z=Fe.get(I);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Dy(I,k,Z,$,q){k.isScene!==!0&&(k=ti),Ve.resetTextureUnits();let ge=k.fog,Ee=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,pe=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:et.workingColorSpace,Me=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Pe=N.get($.envMap||Ee,Me),Ge=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Te=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,Pt=Oi;$.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let At=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bn=At!==void 0?At.length:0,Ae=Fe.get($),Dn=T.state.lights;if(Ft===!0&&(dn===!0||I!==Y)){let Gt=I===Y&&$.id===G;ee.setState($,I,Gt)}let dt=!1,er=!1;$.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Dn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Pe||$.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==je||Ae.morphTargets!==Te||Ae.morphNormals!==Qe||Ae.morphColors!==qt||Ae.morphTargetsCount!==bn||Ae.numLightProbeGrids!==Mm(T.state.lightProbeGridArray)?dt=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==Pt)&&(er=!0):(dt=!0,Ae.__version=$.version);let wn=Ae.currentProgram;(dt===!0||er===!0)&&(wn=er===!0?Ly($,k,q,pe,Pt):ea($,k,q),C&&$.isNodeMaterial&&C.onUpdateProgram($,wn,Ae));let Nl=!1,ws=!1,tr=!1,ht=wn.getUniforms(),pn=Ae.uniforms;if(_e.useProgram(wn.program)&&(Nl=!0,ws=!0,tr=!0),$.id!==G&&(G=$.id,ws=!0),Nl||Y!==I){_e.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ht.setValue(V,"projectionMatrix",I.projectionMatrix),ht.setValue(V,"viewMatrix",I.matrixWorldInverse);let an=ht.map.cameraPosition;an!==void 0&&an.setValue(V,Ii.setFromMatrixPosition(I.matrixWorld)),Bt.logarithmicDepthBuffer&&ht.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,ws=!0,tr=!0)}if(Ae.needsLights&&(Dn.state.sunShadowMap.length>0&&ht.setValue(V,"sunShadowMap",Dn.state.sunShadowMap,Ve),Dn.state.directionalShadowMap.length>0&&ht.setValue(V,"directionalShadowMap",Dn.state.directionalShadowMap,Ve),Dn.state.spotShadowMap.length>0&&ht.setValue(V,"spotShadowMap",Dn.state.spotShadowMap,Ve),Dn.state.pointShadowMap.length>0&&ht.setValue(V,"pointShadowMap",Dn.state.pointShadowMap,Ve)),q.isSkinnedMesh){ht.setOptional(V,q,"bindMatrix"),ht.setOptional(V,q,"bindMatrixInverse");let Gt=q.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ht.setValue(V,"boneTexture",Gt.boneTexture,Ve))}q.isBatchedMesh&&(ht.setOptional(V,q,"batchingTexture"),ht.setValue(V,"batchingTexture",q._matricesTexture,Ve),ht.setOptional(V,q,"batchingIdTexture"),ht.setValue(V,"batchingIdTexture",q._indirectTexture,Ve),ht.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(V,"batchingColorTexture",q._colorsTexture,Ve));let fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&te.update(q,Z,wn),(ws||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ht.setValue(V,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=IE()),ws){if(ht.setValue(V,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&Ny(pn,tr),ge&&$.fog===!0&&he.refreshFogUniforms(pn,ge),he.refreshMaterialUniforms(pn,$,le,xe,T.state.transmissionRenderTarget[I.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Gt=v,an=0;for(let Zi of T.state.lightProbeGridArray)Zi.texture!==null&&(Gt.textures[an]=Zi.texture,Gt.min[an]=Zi.boundingBox.min,Gt.max[an]=Zi.boundingBox.max,Gt.resolution[an]=Zi.resolution,an++);for(let Zi in Gt)Gt[Zi].length=an;pn.probesSH.value=Gt.textures,pn.probesMin.value=Gt.min,pn.probesMax.value=Gt.max,pn.probesResolution.value=Gt.resolution}Mo.upload(V,bm(Ae),pn,Ve)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Mo.upload(V,bm(Ae),pn,Ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(V,"center",q.center),ht.setValue(V,"modelViewMatrix",q.modelViewMatrix),ht.setValue(V,"normalMatrix",q.normalMatrix),ht.setValue(V,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){let Gt=$.uniformsGroups;for(let an=0,Zi=Gt.length;an<Zi;an++){let Tm=Gt[an];Ie.update(Tm,wn),Ie.bind(Tm,wn)}}return wn}function Ny(I,k){I.ambientLightColor.needsUpdate=k,I.lightProbe.needsUpdate=k,I.sunLights.needsUpdate=k,I.sunLightShadows.needsUpdate=k,I.directionalLights.needsUpdate=k,I.directionalLightShadows.needsUpdate=k,I.pointLights.needsUpdate=k,I.pointLightShadows.needsUpdate=k,I.spotLights.needsUpdate=k,I.spotLightShadows.needsUpdate=k,I.rectAreaLights.needsUpdate=k,I.hemisphereLights.needsUpdate=k}function Uy(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(I,k,Z){let $=Fe.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Fe.get(I.texture).__webglTexture=k,Fe.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,k){let Z=Fe.get(I);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(I,k=0,Z=0){J=I,B=k,z=Z;let $=null,q=!1,ge=!1;if(I){let pe=Fe.get(I);if(pe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(I.viewport),ye.copy(I.scissor),we=I.scissorTest,_e.viewport(ne),_e.scissor(ye),_e.setScissorTest(we),G=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(I);else if(pe.__hasExternalTextures)Ve.rebindTextures(I,Fe.get(I.texture).__webglTexture,Fe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ge=I.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(I.width!==Ge.image.width||I.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(I)}}let Me=I.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Pe=Fe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?$=Pe[k][Z]:$=Pe[k],q=!0):I.samples>0&&Ve.useMultisampledRTT(I)===!1?$=Fe.get(I).__webglMultisampledFramebuffer:Array.isArray(Pe)?$=Pe[Z]:$=Pe,ne.copy(I.viewport),ye.copy(I.scissor),we=I.scissorTest}else ne.copy(Re).multiplyScalar(le).floor(),ye.copy($e).multiplyScalar(le).floor(),we=rt;if(Z!==0&&($=L),_e.bindFramebuffer(V.FRAMEBUFFER,$)&&_e.drawBuffers(I,$),_e.viewport(ne),_e.scissor(ye),_e.setScissorTest(we),q){let pe=Fe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Z)}else if(ge){let pe=k;for(let Me=0;Me<I.textures.length;Me++){let Pe=Fe.get(I.textures[Me]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Z,pe)}}else if(I!==null&&Z!==0){let pe=Fe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,Z)}G=-1};function Em(I){let k=Fe.get(I);return(k.__readFormat!==I.format||k.__readType!==I.type)&&(k.__readFormat=I.format,k.__readType=I.type,k.__formatReadable=Bt.textureFormatReadable(I.format),k.__typeReadable=Bt.textureTypeReadable(I.type)),k}this.readRenderTargetPixels=function(I,k,Z,$,q,ge,Ee,pe=0){if(!(I&&I.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me){_e.bindFramebuffer(V.FRAMEBUFFER,Me);try{let Pe=I.textures[pe],Ge=Pe.format,je=Pe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Te=Em(Pe);if(Te.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=I.width-$&&Z>=0&&Z<=I.height-q&&V.readPixels(k,Z,$,q,ce.convert(Ge),ce.convert(je),ge)}finally{let Pe=J!==null?Fe.get(J).__webglFramebuffer:null;_e.bindFramebuffer(V.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(I,k,Z,$,q,ge,Ee,pe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=I.width-$&&Z>=0&&Z<=I.height-q){_e.bindFramebuffer(V.FRAMEBUFFER,Me);let Pe=I.textures[pe],Ge=Pe.format,je=Pe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Te=Em(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.bufferData(V.PIXEL_PACK_BUFFER,ge.byteLength,V.STREAM_READ),V.readPixels(k,Z,$,q,ce.convert(Ge),ce.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let qt=J!==null?Fe.get(J).__webglFramebuffer:null;_e.bindFramebuffer(V.FRAMEBUFFER,qt);let Pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Hg(V,Pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ge),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qe),V.deleteSync(Pt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,k=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(I.image.width*$),ge=Math.floor(I.image.height*$),Ee=k!==null?k.x:0,pe=k!==null?k.y:0;Ve.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Ee,pe,q,ge),_e.unbindTexture()},this.copyTextureToTexture=function(I,k,Z=null,$=null,q=0,ge=0){let Ee,pe,Me,Pe,Ge,je,Te,Qe,qt,Pt=I.isCompressedTexture?I.mipmaps[ge]:I.image;if(Z!==null)Ee=Z.max.x-Z.min.x,pe=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,Ge=Z.min.y,je=Z.isBox3?Z.min.z:0;else{let ht=Math.pow(2,-q);Ee=Math.floor(Pt.width*ht),pe=Math.floor(Pt.height*ht),I.isDataArrayTexture?Me=Pt.depth:I.isData3DTexture?Me=Math.floor(Pt.depth*ht):Me=1,Pe=0,Ge=0,je=0}$!==null?(Te=$.x,Qe=$.y,qt=$.z):(Te=0,Qe=0,qt=0);let At=ce.convert(k.format),bn=ce.convert(k.type),Ae;k.isData3DTexture?(Ve.setTexture3D(k,0),Ae=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Ae=V.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Ae=V.TEXTURE_2D),_e.activeTexture(V.TEXTURE0),_e.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let Dn=_e.getParameter(V.UNPACK_ROW_LENGTH),dt=_e.getParameter(V.UNPACK_IMAGE_HEIGHT),er=_e.getParameter(V.UNPACK_SKIP_PIXELS),wn=_e.getParameter(V.UNPACK_SKIP_ROWS),Nl=_e.getParameter(V.UNPACK_SKIP_IMAGES);_e.pixelStorei(V.UNPACK_ROW_LENGTH,Pt.width),_e.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pt.height),_e.pixelStorei(V.UNPACK_SKIP_PIXELS,Pe),_e.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),_e.pixelStorei(V.UNPACK_SKIP_IMAGES,je);let ws=I.isDataArrayTexture||I.isData3DTexture,tr=k.isDataArrayTexture||k.isData3DTexture;if(I.isDepthTexture){let ht=Fe.get(I),pn=Fe.get(k),fi=Fe.get(ht.__renderTarget),Gt=Fe.get(pn.__renderTarget);_e.bindFramebuffer(V.READ_FRAMEBUFFER,fi.__webglFramebuffer),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let an=0;an<Me;an++)ws&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(I).__webglTexture,q,je+an),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,ge,qt+an)),V.blitFramebuffer(Pe,Ge,Pe+Ee,Ge+pe,Te,Qe,Te+Ee,Qe+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);_e.bindFramebuffer(V.READ_FRAMEBUFFER,null),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||Fe.has(I)){let ht=Fe.get(I),pn=Fe.get(k);_e.bindFramebuffer(V.READ_FRAMEBUFFER,R),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let fi=0;fi<Me;fi++)ws?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,q,je+fi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,q),tr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,ge,qt+fi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,ge),q!==0?V.blitFramebuffer(Pe,Ge,Pe+Ee,Ge+pe,Te,Qe,Te+Ee,Qe+pe,V.COLOR_BUFFER_BIT,V.NEAREST):tr?V.copyTexSubImage3D(Ae,ge,Te,Qe,qt+fi,Pe,Ge,Ee,pe):V.copyTexSubImage2D(Ae,ge,Te,Qe,Pe,Ge,Ee,pe);_e.bindFramebuffer(V.READ_FRAMEBUFFER,null),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else tr?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Ae,ge,Te,Qe,qt,Ee,pe,Me,At,bn,Pt.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ae,ge,Te,Qe,qt,Ee,pe,Me,At,Pt.data):V.texSubImage3D(Ae,ge,Te,Qe,qt,Ee,pe,Me,At,bn,Pt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ge,Te,Qe,Ee,pe,At,bn,Pt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ge,Te,Qe,Pt.width,Pt.height,At,Pt.data):V.texSubImage2D(V.TEXTURE_2D,ge,Te,Qe,Ee,pe,At,bn,Pt);_e.pixelStorei(V.UNPACK_ROW_LENGTH,Dn),_e.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dt),_e.pixelStorei(V.UNPACK_SKIP_PIXELS,er),_e.pixelStorei(V.UNPACK_SKIP_ROWS,wn),_e.pixelStorei(V.UNPACK_SKIP_IMAGES,Nl),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ae),_e.unbindTexture()},this.initRenderTarget=function(I){Fe.get(I).__webglFramebuffer===void 0&&Ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ve.setTextureCube(I,0):I.isData3DTexture?Ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ve.setTexture2DArray(I,0):Ve.setTexture2D(I,0),_e.unbindTexture()},this.resetState=function(){B=0,z=0,J=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var A0={type:"change"},Dd={type:"start"},R0={type:"end"},Uh=new Yn,C0=new jt,LE=Math.cos(70*Vn.DEG2RAD),nn=new D,Gn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ld=1e-6,Fh=class extends La{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Xn,this._lastTargetPosition=new D,this._quat=new Xn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new D,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new D,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NE.bind(this),this._onPointerDown=DE.bind(this),this._onPointerUp=UE.bind(this),this._onContextMenu=VE.bind(this),this._onMouseWheel=BE.bind(this),this._onKeyDown=kE.bind(this),this._onTouchStart=zE.bind(this),this._onTouchMove=HE.bind(this),this._onMouseDown=FE.bind(this),this._onMouseMove=OE.bind(this),this._interceptControlDown=GE.bind(this),this._interceptControlUp=WE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(A0),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Gn:i>Math.PI&&(i-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uh.origin.copy(this.object.position),Uh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uh.direction))<LE?this.object.lookAt(this.target):(C0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uh.intersectPlane(C0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ld||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ld||this._lastTargetPosition.distanceToSquared(this.target)>Ld?(this.dispatchEvent(A0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function DE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function UE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R0),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function FE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case Us.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case Us.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Dd)}function OE(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function BE(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(Dd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(R0))}function kE(n){this.enabled!==!1&&this._handleKeyDown(n)}function zE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Dd)}function HE(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function VE(n){this.enabled!==!1&&n.preventDefault()}function GE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Oh=class extends lr{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new wa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}parse(e){function t(c){let h=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let m=[115,111,108,105,100];for(let x=0;x<5;x++)if(i(m,h,x))return!1;return!0}function i(c,h,u){for(let f=0,d=c.length;f<d;f++)if(c[f]!==h.getUint8(u+f))return!1;return!0}function s(c){let h=new DataView(c),u=h.getUint32(80,!0),f,d,m,x=!1,g,p,_,S,v;for(let w=0;w<=70;w++)h.getUint32(w,!1)==1129270351&&h.getUint8(w+4)==82&&h.getUint8(w+5)==61&&(x=!0,g=new Float32Array(u*3*3),p=h.getUint8(w+6)/255,_=h.getUint8(w+7)/255,S=h.getUint8(w+8)/255,v=h.getUint8(w+9)/255);let b=84,T=50,y=new Ct,M=new Float32Array(u*3*3),A=new Float32Array(u*3*3),E=new Oe;for(let w=0;w<u;w++){let C=b+w*T,L=h.getFloat32(C,!0),R=h.getFloat32(C+4,!0),F=h.getFloat32(C+8,!0);if(x){let B=h.getUint16(C+48,!0);(B&32768)===0?(f=(B&31)/31,d=(B>>5&31)/31,m=(B>>10&31)/31):(f=p,d=_,m=S)}for(let B=1;B<=3;B++){let z=C+B*12,J=w*3*3+(B-1)*3;M[J]=h.getFloat32(z,!0),M[J+1]=h.getFloat32(z+4,!0),M[J+2]=h.getFloat32(z+8,!0),A[J]=L,A[J+1]=R,A[J+2]=F,x&&(E.setRGB(f,d,m,Nn),g[J]=E.r,g[J+1]=E.g,g[J+2]=E.b)}}return y.setAttribute("position",new at(M,3)),y.setAttribute("normal",new at(A,3)),x&&(y.setAttribute("color",new at(g,3)),y.hasColors=!0,y.alpha=v),y}function r(c){let h=new Ct,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,m=0,x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),p=new RegExp("normal"+x+x+x,"g"),_=[],S=[],v=[],b=new D,T,y=0,M=0,A=0;for(;(T=u.exec(c))!==null;){M=A;let E=T[0],w=(T=d.exec(E))!==null?T[1]:"";for(v.push(w);(T=f.exec(E))!==null;){let R=0,F=0,B=T[0];for(;(T=p.exec(B))!==null;)b.x=parseFloat(T[1]),b.y=parseFloat(T[2]),b.z=parseFloat(T[3]),F++;for(;(T=g.exec(B))!==null;)_.push(parseFloat(T[1]),parseFloat(T[2]),parseFloat(T[3])),S.push(b.x,b.y,b.z),R++,A++;F!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),R!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}let C=M,L=A-M;h.userData.groupNames=v,h.addGroup(C,L,y),y++}return h.setAttribute("position",new kt(_,3)),h.setAttribute("normal",new kt(S,3)),h}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let h=new Uint8Array(c.length);for(let u=0;u<c.length;u++)h[u]=c.charCodeAt(u)&255;return h.buffer||h}else return c}let l=a(e);return t(l)?s(l):r(o(e))}};function Nd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=P0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=P0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function P0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new at(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ko=Gy(G0());var Zd=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},H=(n,e,t)=>(Zd(n,e,"read from private field"),t?t.call(n):e.get(n)),Ke=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},fn=(n,e,t,i)=>(Zd(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),fT=(n,e,t,i)=>({set _(s){fn(n,e,s,t)},get _(){return H(n,e,i)}}),tt=(n,e,t)=>(Zd(n,e,"access private method"),t),lt=new Uint8Array(8),Gi=new DataView(lt.buffer),sn=n=>[(n%256+256)%256],mt=n=>(Gi.setUint16(0,n,!1),[lt[0],lt[1]]),dT=n=>(Gi.setInt16(0,n,!1),[lt[0],lt[1]]),$0=n=>(Gi.setUint32(0,n,!1),[lt[1],lt[2],lt[3]]),be=n=>(Gi.setUint32(0,n,!1),[lt[0],lt[1],lt[2],lt[3]]),pT=n=>(Gi.setInt32(0,n,!1),[lt[0],lt[1],lt[2],lt[3]]),Sr=n=>(Gi.setUint32(0,Math.floor(n/2**32),!1),Gi.setUint32(4,n,!1),[lt[0],lt[1],lt[2],lt[3],lt[4],lt[5],lt[6],lt[7]]),Kd=n=>(Gi.setInt16(0,2**8*n,!1),[lt[0],lt[1]]),Hi=n=>(Gi.setInt32(0,2**16*n,!1),[lt[0],lt[1],lt[2],lt[3]]),kd=n=>(Gi.setInt32(0,2**30*n,!1),[lt[0],lt[1],lt[2],lt[3]]),ai=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Xh=n=>n&&n[n.length-1],Jd=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Vi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},X0=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},q0=X0(0),Y0=n=>[Hi(n[0]),Hi(n[1]),kd(n[2]),Hi(n[3]),Hi(n[4]),kd(n[5]),Hi(n[6]),Hi(n[7]),kd(n[8])],Ya=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Ya):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ya(t)])),Ao=n=>n>=0&&n<2**32,Zt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Nt=(n,e,t,i,s)=>Zt(n,[sn(e),$0(t),i??[]],s),mT=n=>{let e=512;return n.fragmented?Zt("ftyp",[ai("iso5"),be(e),ai("iso5"),ai("iso6"),ai("mp41")]):Zt("ftyp",[ai("isom"),be(e),ai("isom"),n.holdsAvc?ai("avc1"):[],ai("mp41")])},zd=n=>({type:"mdat",largeSize:n}),gT=n=>({type:"free",size:n}),Hh=(n,e,t=!1)=>Zt("moov",null,[_T(e,n),...n.map(i=>xT(i,e)),t?ZT(n):null]),_T=(n,e)=>{let t=Vi(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=Jd(o.samples);return a.presentationTimestamp+a.duration})),Gd),i=Math.max(...e.map(o=>o.id))+1,s=!Ao(n)||!Ao(t),r=s?Sr:be;return Nt("mvhd",+s,0,[r(n),r(n),be(Gd),r(t),Hi(1),Kd(1),Array(10).fill(0),Y0(q0),Array(24).fill(0),be(i)])},xT=(n,e)=>Zt("trak",null,[yT(n,e),vT(n,e)]),yT=(n,e)=>{let t=Jd(n.samples),i=Vi(t?t.presentationTimestamp+t.duration:0,Gd),s=!Ao(e)||!Ao(i),r=s?Sr:be,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?X0(n.info.rotation):n.info.rotation:o=q0,Nt("tkhd",+s,3,[r(e),r(e),be(n.id),be(0),r(i),Array(8).fill(0),mt(0),mt(0),Kd(n.info.type==="audio"?1:0),mt(0),Y0(o),Hi(n.info.type==="video"?n.info.width:0),Hi(n.info.type==="video"?n.info.height:0)])},vT=(n,e)=>Zt("mdia",null,[ST(n,e),MT(n.info.type==="video"?"vide":"soun"),bT(n)]),ST=(n,e)=>{let t=Jd(n.samples),i=Vi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Ao(e)||!Ao(i),r=s?Sr:be;return Nt("mdhd",+s,0,[r(e),r(e),be(n.timescale),r(i),mt(21956),mt(0)])},MT=n=>Nt("hdlr",0,0,[ai("mhlr"),ai(n),be(0),be(0),be(0),ai("mp4-muxer-hdlr",!0)]),bT=n=>Zt("minf",null,[n.info.type==="video"?wT():ET(),TT(),RT(n)]),wT=()=>Nt("vmhd",0,1,[mt(0),mt(0),mt(0),mt(0)]),ET=()=>Nt("smhd",0,0,[mt(0),mt(0)]),TT=()=>Zt("dinf",null,[AT()]),AT=()=>Nt("dref",0,0,[be(1)],[CT()]),CT=()=>Nt("url ",0,1),RT=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Zt("stbl",null,[PT(n),GT(n),WT(n),$T(n),XT(n),qT(n),e?YT(n):null])},PT=n=>Nt("stsd",0,0,[be(1)],[n.info.type==="video"?IT(r1[n.info.codec],n):zT(a1[n.info.codec],n)]),IT=(n,e)=>Zt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),Array(12).fill(0),mt(e.info.width),mt(e.info.height),be(4718592),be(4718592),be(0),mt(1),Array(32).fill(0),mt(24),dT(65535)],[o1[e.info.codec](e),e.info.decoderConfig.colorSpace?UT(e):null]),LT={bt709:1,bt470bg:5,smpte170m:6},DT={bt709:1,smpte170m:6,"iec61966-2-1":13},NT={rgb:0,bt709:1,bt470bg:5,smpte170m:6},UT=n=>Zt("colr",[ai("nclx"),mt(LT[n.info.decoderConfig.colorSpace.primaries]),mt(DT[n.info.decoderConfig.colorSpace.transfer]),mt(NT[n.info.decoderConfig.colorSpace.matrix]),sn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),FT=n=>n.info.decoderConfig&&Zt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),OT=n=>n.info.decoderConfig&&Zt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),BT=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Nt("vpcC",1,0,[sn(i),sn(s),sn(a),sn(2),sn(2),sn(2),mt(0)])},kT=()=>{let t=(1<<7)+1;return Zt("av1C",[t,0,0,0])},zT=(n,e)=>Zt(n,[Array(6).fill(0),mt(1),mt(0),mt(0),be(0),mt(e.info.numberOfChannels),mt(16),mt(0),mt(0),Hi(e.info.sampleRate)],[l1[e.info.codec](e)]),HT=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Nt("esds",0,0,[be(58753152),sn(32+e.byteLength),mt(1),sn(0),be(75530368),sn(18+e.byteLength),sn(64),sn(21),$0(0),be(130071),be(130071),be(92307584),sn(e.byteLength),...e,be(109084800),sn(1),sn(2)])},VT=n=>{var s;let e=3840,t=0,i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Zt("dOps",[sn(0),sn(n.info.numberOfChannels),mt(e),be(n.info.sampleRate),Kd(t),sn(0)])},GT=n=>Nt("stts",0,0,[be(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[be(e.sampleCount),be(e.sampleDelta)])]),WT=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Nt("stss",0,0,[be(e.length),e.map(([t])=>be(t+1))])},$T=n=>Nt("stsc",0,0,[be(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[be(e.firstChunk),be(e.samplesPerChunk),be(1)])]),XT=n=>Nt("stsz",0,0,[be(0),be(n.samples.length),n.samples.map(e=>be(e.size))]),qT=n=>n.finalizedChunks.length>0&&Xh(n.finalizedChunks).offset>=2**32?Nt("co64",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>Sr(e.offset))]):Nt("stco",0,0,[be(n.finalizedChunks.length),n.finalizedChunks.map(e=>be(e.offset))]),YT=n=>Nt("ctts",0,0,[be(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[be(e.sampleCount),be(e.sampleCompositionTimeOffset)])]),ZT=n=>Zt("mvex",null,n.map(KT)),KT=n=>Nt("trex",0,0,[be(n.id),be(1),be(0),be(0),be(0)]),W0=(n,e)=>Zt("moof",null,[JT(n),...e.map(jT)]),JT=n=>Nt("mfhd",0,0,[be(n)]),Z0=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},jT=n=>Zt("traf",null,[QT(n),e1(n),t1(n)]),QT=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Z0(t)};return Nt("tfhd",0,e,[be(n.id),be(i.duration),be(i.size),be(i.flags)])},e1=n=>Nt("tfdt",1,0,[Sr(Vi(n.currentChunk.startTimestamp,n.timescale))]),t1=n=>{let e=n.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(x=>x.size),i=n.currentChunk.samples.map(Z0),s=n.currentChunk.samples.map(x=>Vi(x.presentationTimestamp-x.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],h=r.size>1,u=o.size>1,f=!c&&a.size>1,d=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+c,m|=256*+h,m|=512*+u,m|=1024*+f,m|=2048*+d,Nt("trun",1,m,[be(n.currentChunk.samples.length),be(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?be(i[0]):[],n.currentChunk.samples.map((x,g)=>[h?be(e[g]):[],u?be(t[g]):[],f?be(i[g]):[],d?pT(s[g]):[]])])},n1=n=>Zt("mfra",null,[...n.map(i1),s1()]),i1=(n,e)=>Nt("tfra",1,0,[be(n.id),be(63),be(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Sr(Vi(i.startTimestamp,n.timescale)),Sr(i.moofOffset),be(e+1),be(1),be(1)])]),s1=()=>Nt("mfro",0,0,[be(0)]),r1={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},o1={avc:FT,hevc:OT,vp9:BT,av1:kT},a1={aac:"mp4a",opus:"Opus"},l1={aac:HT,opus:VT};var jh=class{},jd=class extends jh{constructor(){super(...arguments),this.buffer=null}},K0=class extends jh{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},c1=class extends jh{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},gr,wo,J0=class{constructor(){this.pos=0,Ke(this,gr,new Uint8Array(8)),Ke(this,wo,new DataView(H(this,gr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){H(this,wo).setUint32(0,n,!1),this.write(H(this,gr).subarray(0,4))}writeU64(n){H(this,wo).setUint32(0,Math.floor(n/2**32),!1),H(this,wo).setUint32(4,n,!1),this.write(H(this,gr).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)H(this,wo).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(H(this,gr));n.length%8!==0&&this.write(H(this,gr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};gr=new WeakMap;wo=new WeakMap;var Vh,vr,Qa,Xa,Gh,Hd,h1=class extends J0{constructor(n){super(),Ke(this,Gh),Ke(this,Vh,void 0),Ke(this,vr,new ArrayBuffer(2**16)),Ke(this,Qa,new Uint8Array(H(this,vr))),Ke(this,Xa,0),fn(this,Vh,n)}write(n){tt(this,Gh,Hd).call(this,this.pos+n.byteLength),H(this,Qa).set(n,this.pos),this.pos+=n.byteLength,fn(this,Xa,Math.max(H(this,Xa),this.pos))}finalize(){tt(this,Gh,Hd).call(this,this.pos),H(this,Vh).buffer=H(this,vr).slice(0,Math.max(H(this,Xa),this.pos))}};Vh=new WeakMap;vr=new WeakMap;Qa=new WeakMap;Xa=new WeakMap;Gh=new WeakSet;Hd=function(n){let e=H(this,vr).byteLength;for(;e<n;)e*=2;if(e===H(this,vr).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(H(this,Qa),0),fn(this,vr,t),fn(this,Qa,i)};var u1=2**24,f1=2,Za,_r,qa,us,Jn,qh,Vd,Qd,j0,ep,Q0,Ka,Yh,tp=class extends J0{constructor(n){var e,t;super(),Ke(this,qh),Ke(this,Qd),Ke(this,ep),Ke(this,Ka),Ke(this,Za,void 0),Ke(this,_r,[]),Ke(this,qa,void 0),Ke(this,us,void 0),Ke(this,Jn,[]),fn(this,Za,n),fn(this,qa,((e=n.options)==null?void 0:e.chunked)??!1),fn(this,us,((t=n.options)==null?void 0:t.chunkSize)??u1)}write(n){H(this,_r).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var t,i;if(H(this,_r).length===0)return;let n=[],e=[...H(this,_r)].sort((s,r)=>s.start-r.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let s=1;s<e.length;s++){let r=n[n.length-1],o=e[s];o.start<=r.start+r.size?r.size=Math.max(r.size,o.start+o.data.byteLength-r.start):n.push({start:o.start,size:o.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of H(this,_r))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);H(this,qa)?(tt(this,qh,Vd).call(this,s.data,s.start),tt(this,Ka,Yh).call(this)):(i=(t=H(this,Za).options).onData)==null||i.call(t,s.data,s.start)}H(this,_r).length=0}finalize(){H(this,qa)&&tt(this,Ka,Yh).call(this,!0)}};Za=new WeakMap;_r=new WeakMap;qa=new WeakMap;us=new WeakMap;Jn=new WeakMap;qh=new WeakSet;Vd=function(n,e){let t=H(this,Jn).findIndex(a=>a.start<=e&&e<a.start+H(this,us));t===-1&&(t=tt(this,ep,Q0).call(this,e));let i=H(this,Jn)[t],s=e-i.start,r=n.subarray(0,Math.min(H(this,us)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(tt(this,Qd,j0).call(this,i,o),i.written[0].start===0&&i.written[0].end===H(this,us)&&(i.shouldFlush=!0),H(this,Jn).length>f1){for(let a=0;a<H(this,Jn).length-1;a++)H(this,Jn)[a].shouldFlush=!0;tt(this,Ka,Yh).call(this)}r.byteLength<n.byteLength&&tt(this,qh,Vd).call(this,n.subarray(r.byteLength),e+r.byteLength)};Qd=new WeakSet;j0=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};ep=new WeakSet;Q0=function(n){let t={start:Math.floor(n/H(this,us))*H(this,us),data:new Uint8Array(H(this,us)),written:[],shouldFlush:!1};return H(this,Jn).push(t),H(this,Jn).sort((i,s)=>i.start-s.start),H(this,Jn).indexOf(t)};Ka=new WeakSet;Yh=function(n=!1){var e,t;for(let i=0;i<H(this,Jn).length;i++){let s=H(this,Jn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(t=(e=H(this,Za).options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start);H(this,Jn).splice(i--,1)}}};var d1=class extends tp{constructor(n){var e;super(new K0({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}))}},Gd=1e3,p1=["avc","hevc","vp9","av1"],m1=["aac","opus"],g1=2082844800,_1=["strict","offset","cross-track-offset"],Le,ze,Zh,Kn,xn,un,Eo,To,np,xr,yr,Ja,Wd,e_,$d,t_,ip,n_,Xd,i_,sp,s_,Wh,qd,zi,hs,rp,r_,ja,Kh,Jh,op,Co,el,$h,Yd,o_=class{constructor(n){if(Ke(this,Wd),Ke(this,$d),Ke(this,ip),Ke(this,Xd),Ke(this,sp),Ke(this,Wh),Ke(this,zi),Ke(this,rp),Ke(this,ja),Ke(this,Jh),Ke(this,Co),Ke(this,$h),Ke(this,Le,void 0),Ke(this,ze,void 0),Ke(this,Zh,void 0),Ke(this,Kn,void 0),Ke(this,xn,null),Ke(this,un,null),Ke(this,Eo,Math.floor(Date.now()/1e3)+g1),Ke(this,To,[]),Ke(this,np,1),Ke(this,xr,[]),Ke(this,yr,[]),Ke(this,Ja,!1),tt(this,Wd,e_).call(this,n),n.video=Ya(n.video),n.audio=Ya(n.audio),n.fastStart=Ya(n.fastStart),this.target=n.target,fn(this,Le,{firstTimestampBehavior:"strict",...n}),n.target instanceof jd)fn(this,ze,new h1(n.target));else if(n.target instanceof K0)fn(this,ze,new tp(n.target));else if(n.target instanceof c1)fn(this,ze,new d1(n.target));else throw new Error(`Invalid target: ${n.target}`);tt(this,Xd,i_).call(this),tt(this,$d,t_).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(tt(this,$h,Yd).call(this),!H(this,Le).video)throw new Error("No video track declared.");if(typeof H(this,Le).fastStart=="object"&&H(this,xn).samples.length===H(this,Le).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${H(this,Le).fastStart.expectedVideoChunks}).`);let o=tt(this,Wh,qd).call(this,H(this,xn),n,e,t,i,s,r);if(H(this,Le).fastStart==="fragmented"&&H(this,un)){for(;H(this,yr).length>0&&H(this,yr)[0].decodeTimestamp<=o.decodeTimestamp;){let a=H(this,yr).shift();tt(this,zi,hs).call(this,H(this,un),a)}o.decodeTimestamp<=H(this,un).lastDecodeTimestamp?tt(this,zi,hs).call(this,H(this,xn),o):H(this,xr).push(o)}else tt(this,zi,hs).call(this,H(this,xn),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(tt(this,$h,Yd).call(this),!H(this,Le).audio)throw new Error("No audio track declared.");if(typeof H(this,Le).fastStart=="object"&&H(this,un).samples.length===H(this,Le).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${H(this,Le).fastStart.expectedAudioChunks}).`);let r=tt(this,Wh,qd).call(this,H(this,un),n,e,t,i,s);if(H(this,Le).fastStart==="fragmented"&&H(this,xn)){for(;H(this,xr).length>0&&H(this,xr)[0].decodeTimestamp<=r.decodeTimestamp;){let o=H(this,xr).shift();tt(this,zi,hs).call(this,H(this,xn),o)}r.decodeTimestamp<=H(this,xn).lastDecodeTimestamp?tt(this,zi,hs).call(this,H(this,un),r):H(this,yr).push(r)}else tt(this,zi,hs).call(this,H(this,un),r)}finalize(){if(H(this,Ja))throw new Error("Cannot finalize a muxer more than once.");if(H(this,Le).fastStart==="fragmented"){for(let e of H(this,xr))tt(this,zi,hs).call(this,H(this,xn),e);for(let e of H(this,yr))tt(this,zi,hs).call(this,H(this,un),e);tt(this,Jh,op).call(this,!1)}else H(this,xn)&&tt(this,ja,Kh).call(this,H(this,xn)),H(this,un)&&tt(this,ja,Kh).call(this,H(this,un));let n=[H(this,xn),H(this,un)].filter(Boolean);if(H(this,Le).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Hh(n,H(this,Eo)),r=H(this,ze).measureBox(s);e=H(this,ze).measureBox(H(this,Kn));let o=H(this,ze).pos+r+e;for(let a of H(this,To)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(H(this,Kn).largeSize=!0)}let t=Hh(n,H(this,Eo));H(this,ze).writeBox(t),H(this,Kn).size=e,H(this,ze).writeBox(H(this,Kn));for(let i of H(this,To))for(let s of i.samples)H(this,ze).write(s.data),s.data=null}else if(H(this,Le).fastStart==="fragmented"){let e=H(this,ze).pos,t=n1(n);H(this,ze).writeBox(t);let i=H(this,ze).pos-e;H(this,ze).seek(H(this,ze).pos-4),H(this,ze).writeU32(i)}else{let e=H(this,ze).offsets.get(H(this,Kn)),t=H(this,ze).pos-e;H(this,Kn).size=t,H(this,Kn).largeSize=t>=2**32,H(this,ze).patchBox(H(this,Kn));let i=Hh(n,H(this,Eo));if(typeof H(this,Le).fastStart=="object"){H(this,ze).seek(H(this,Zh)),H(this,ze).writeBox(i);let s=e-H(this,ze).pos;H(this,ze).writeBox(gT(s))}else H(this,ze).writeBox(i)}tt(this,Co,el).call(this),H(this,ze).finalize(),fn(this,Ja,!0)}};Le=new WeakMap;ze=new WeakMap;Zh=new WeakMap;Kn=new WeakMap;xn=new WeakMap;un=new WeakMap;Eo=new WeakMap;To=new WeakMap;np=new WeakMap;xr=new WeakMap;yr=new WeakMap;Ja=new WeakMap;Wd=new WeakSet;e_=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof jh))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!p1.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!m1.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!_1.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};$d=new WeakSet;t_=function(){var n;if(H(this,ze).writeBox(mT({holdsAvc:((n=H(this,Le).video)==null?void 0:n.codec)==="avc",fragmented:H(this,Le).fastStart==="fragmented"})),fn(this,Zh,H(this,ze).pos),H(this,Le).fastStart==="in-memory")fn(this,Kn,zd(!1));else if(H(this,Le).fastStart!=="fragmented"){if(typeof H(this,Le).fastStart=="object"){let e=tt(this,ip,n_).call(this);H(this,ze).seek(H(this,ze).pos+e)}fn(this,Kn,zd(!0)),H(this,ze).writeBox(H(this,Kn))}tt(this,Co,el).call(this)};ip=new WeakSet;n_=function(){if(typeof H(this,Le).fastStart!="object")return;let n=0,e=[H(this,Le).fastStart.expectedVideoChunks,H(this,Le).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Xd=new WeakSet;i_=function(){if(H(this,Le).video&&fn(this,xn,{id:1,info:{type:"video",codec:H(this,Le).video.codec,width:H(this,Le).video.width,height:H(this,Le).video.height,rotation:H(this,Le).video.rotation??0,decoderConfig:null},timescale:H(this,Le).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Le).audio&&(fn(this,un,{id:H(this,Le).video?2:1,info:{type:"audio",codec:H(this,Le).audio.codec,numberOfChannels:H(this,Le).audio.numberOfChannels,sampleRate:H(this,Le).audio.sampleRate,decoderConfig:null},timescale:H(this,Le).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Le).audio.codec==="aac")){let n=tt(this,sp,s_).call(this,2,H(this,Le).audio.sampleRate,H(this,Le).audio.numberOfChannels);H(this,un).info.decoderConfig={codec:H(this,Le).audio.codec,description:n,numberOfChannels:H(this,Le).audio.numberOfChannels,sampleRate:H(this,Le).audio.sampleRate}}};sp=new WeakSet;s_=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};Wh=new WeakSet;qd=function(n,e,t,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,h=tt(this,rp,r_).call(this,a,l,n);return a=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Vi(c,n.timescale)}};zi=new WeakSet;hs=function(n,e){H(this,Le).fastStart!=="fragmented"&&n.samples.push(e);let t=Vi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Vi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,H(this,Le).fastStart!=="fragmented"){let o=Xh(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Xh(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,H(this,Le).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Vi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(H(this,Le).fastStart==="fragmented"){let r=H(this,xn)??H(this,un),o=H(this,Le).minFragmentDuration??1;n===r&&e.type==="key"&&s>=o&&(i=!0,tt(this,Jh,op).call(this))}else i=s>=.5}i&&(n.currentChunk&&tt(this,ja,Kh).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};rp=new WeakSet;r_=function(n,e,t){var o,a;let i=H(this,Le).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(H(this,Le).firstTimestampBehavior==="offset"||H(this,Le).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let l;H(this,Le).firstTimestampBehavior==="offset"?l=t.firstDecodeTimestamp:l=Math.min(((o=H(this,xn))==null?void 0:o.firstDecodeTimestamp)??1/0,((a=H(this,un))==null?void 0:a.firstDecodeTimestamp)??1/0),e-=l,n-=l}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};ja=new WeakSet;Kh=function(n){if(H(this,Le).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),H(this,To).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Xh(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),H(this,Le).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=H(this,ze).pos;for(let e of n.currentChunk.samples)H(this,ze).write(e.data),e.data=null;tt(this,Co,el).call(this)}};Jh=new WeakSet;op=function(n=!0){if(H(this,Le).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[H(this,xn),H(this,un)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=fT(this,np)._++;if(t===1){let a=Hh(e,H(this,Eo),!0);H(this,ze).writeBox(a)}let i=H(this,ze).pos,s=W0(t,e);H(this,ze).writeBox(s);{let a=zd(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=H(this,ze).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=H(this,ze).measureBox(a)+l),a.size=c,H(this,ze).writeBox(a)}for(let a of e){a.currentChunk.offset=H(this,ze).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)H(this,ze).write(l.data),l.data=null}let r=H(this,ze).pos;H(this,ze).seek(H(this,ze).offsets.get(s));let o=W0(t,e);H(this,ze).writeBox(o),H(this,ze).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),H(this,To).push(a.currentChunk),a.currentChunk=null;n&&tt(this,Co,el).call(this)};Co=new WeakSet;el=function(){H(this,ze)instanceof tp&&H(this,ze).flush()};$h=new WeakSet;Yd=function(){if(H(this,Ja))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Ro=Math.pow(2,-24),tl=Symbol("SKIP_GENERATION"),Qh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[tl]:!1};function Rt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function nl(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function ap(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function eu(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function ct(n,e){return e[n+15]===65535}function yt(n,e){return e[n+6]}function Et(n,e){return e[n+14]}function gt(n){return n+8}function _t(n,e){let t=e[n+6];return n+t*8}function Po(n,e){return e[n+7]}function tu(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,m=-1/0,x=-1/0,g=-1/0,p=n.offset||0;for(let _=(e-p)*6,S=(e+t-p)*6;_<S;_+=6){let v=n[_+0],b=n[_+1],T=v-b,y=v+b;T<r&&(r=T),y>l&&(l=y),v<u&&(u=v),v>m&&(m=v);let M=n[_+2],A=n[_+3],E=M-A,w=M+A;E<o&&(o=E),w>c&&(c=w),M<f&&(f=M),M>x&&(x=M);let C=n[_+4],L=n[_+5],R=C-L,F=C+L;R<a&&(a=R),F>h&&(h=F),C<d&&(d=C),C>g&&(g=C)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=m,s[4]=x,s[5]=g}var $i=8,cp=8,lp=new Int32Array($i),Wi=new Float32Array($i*6),Io=new Float32Array($i*6),bi=new Float32Array(6),nu=new Float32Array(6),Bs=new Int32Array(cp),l_=new Float32Array(cp*6);function v1(n,e,t,i){for(let s=0;s<3;s++){let r=e[n+2*s],o=e[n+2*s+1],a=r-o,l=r+o;a<t[i+s]&&(t[i+s]=a),l>t[i+s+3]&&(t[i+s+3]=l)}}function c_(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],s=n[e+5]-n[e+2];return 2*(t*i+i*s+s*t)}function h_(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=nl(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=nl(n),o!==-1&&(a=S1(t,i,s,o));else if(r===2){let l=eu(n),c=1.25*s,h=t.offset||0,u=(i-h)*6,f=(i+s-h)*6;for(let d=0;d<3;d++){let m=e[d],p=(e[d+3]-m)/$i;if(s<cp){for(let _=0;_<s;_++){let S=u+_*6,v=t[S+2*d],b=_;for(;b>0&&t[Bs[b-1]+2*d]>v;)Bs[b]=Bs[b-1],b--;Bs[b]=S}for(let _=0;_<3;_++)bi[_]=1/0,bi[_+3]=-1/0,nu[_]=1/0,nu[_+3]=-1/0;for(let _=s-1;_>=0;_--)ap(Bs[_],t,nu),l_.set(nu,_*6);for(let _=0;_<s-1;_++){ap(Bs[_],t,bi);let S=t[Bs[_+1]+2*d];if(t[Bs[_]+2*d]===S)continue;let v=_+1,b=s-v,T=eu(bi)/l,y=c_(l_,v*6)/l,M=1+1.25*(T*v+y*b);M<c&&(o=d,c=M,a=S)}}else{for(let v=0;v<$i;v++){lp[v]=0;for(let b=0;b<3;b++)Wi[v*6+b]=1/0,Wi[v*6+b+3]=-1/0}for(let v=u;v<f;v+=6){let y=~~((t[v+2*d]-m)/p);y>=$i&&(y=$i-1),lp[y]++,v1(v,t,Wi,y*6)}let _=($i-1)*6;for(let v=0;v<6;v++)Io[_+v]=Wi[_+v];for(let v=$i-2;v>=0;v--){let b=v*6,T=b+6;for(let y=0;y<3;y++)Io[b+y]=Math.min(Wi[b+y],Io[T+y]),Io[b+y+3]=Math.max(Wi[b+y+3],Io[T+y+3])}let S=0;for(let v=0;v<$i-1;v++){let b=v*6,T=lp[v];if(T!==0)for(let w=0;w<3;w++)S===0?(bi[w]=Wi[b+w],bi[w+3]=Wi[b+w+3]):(bi[w]=Math.min(bi[w],Wi[b+w]),bi[w+3]=Math.max(bi[w+3],Wi[b+w+3]));S+=T;let y=0,M=0;S!==0&&(y=eu(bi)/l);let A=s-S;A!==0&&(M=c_(Io,b+6)/l);let E=1+1.25*(y*S+M*A);E<c&&(o=d,c=E,a=m+p+v*p)}}}}else typeof r=="function"?{axis:o,pos:a}=r(n,e,t,i,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function S1(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}function u_(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let f=n[o*e+u];n[o*e+u]=n[a*e+u],n[a*e+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,m=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=m}o++,a--}else return o}}var M1=Math.pow(2,32),Lo=new Float32Array(6),iu=new Float32Array(6);function b1(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=n.primitiveBuffer,m=n.primitiveBufferStride,x=f?SharedArrayBuffer:ArrayBuffer,g=new x(32*Math.max(1,2*Math.ceil(i)-1)),p=new Float32Array(g),_=new Uint32Array(g),S=new Uint16Array(g),v=0,b=!1;return tu(e,t,i,Lo,iu),M(t,i,0),g.slice(0,v*32);function T(A){u&&u((A-r.offset)/r.count)}function y(A,E,w){let C=A*2;_[A+6]=E,S[C+14]=w,S[C+15]=65535,T(E+w)}function M(A,E,w){let C=v++,L=C*8;p.set(Lo,L),!b&&w>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let R=E>c;if(E<=l&&!R||w>=o){y(L,A,E);return}let F=h_(Lo,iu,e,A,E,h),B=F.axis===-1?-1:u_(d,m,e,A,E,F);if(F.axis===-1||B===A||B===A+E){if(!R){y(L,A,E);return}F.axis=Math.max(0,nl(Lo)),B=A+Math.max(1,Math.floor(E/2))}_[L+7]=F.axis;let z=B-A;tu(e,A,z,Lo,iu),M(A,z,w+1);let J=v-C;if(J>M1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[L+6]=J;let G=E-z;tu(e,B,G,Lo,iu),M(B,G,w+1)}}function f_(n,e){let t=n.getRootRanges(e.range),i=t[0],s=t[t.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},o=new Float32Array(6*r.count);o.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,o),n._roots=t.map(a=>b1(n,o,a.offset,a.count,e,r))}var ks=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var hp=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Je=new hp;var zs,No,Do=[],su=new ks(()=>new Mt);function d_(n,e,t,i,s,r){zs=su.getPrimitive(),No=su.getPrimitive(),Do.push(zs,No),Je.setBuffer(n._roots[e]);let o=up(0,n.geometry,t,i,s,r);Je.clearBuffer(),su.releasePrimitive(zs),su.releasePrimitive(No),Do.pop(),Do.pop();let a=Do.length;return a>0&&(No=Do[a-1],zs=Do[a-2]),o}function up(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(ct(h,l)){let f=yt(n,c),d=Et(h,l);return Rt(n,a,zs),i(f,d,!1,o,r+n/8,zs)}else{let E=function(C){let{uint16Array:L,uint32Array:R}=Je,F=C*2;for(;!ct(F,L);)C=gt(C),F=C*2;return yt(C,R)},w=function(C){let{uint16Array:L,uint32Array:R}=Je,F=C*2;for(;!ct(F,L);)C=_t(C,R),F=C*2;return yt(C,R)+Et(F,L)},f=gt(n),d=_t(n,c),m=f,x=d,g,p,_,S;if(s&&(_=zs,S=No,Rt(m,a,_),Rt(x,a,S),g=s(_),p=s(S),p<g)){m=d,x=f;let C=g;g=p,p=C,_=S}_||(_=zs,Rt(m,a,_));let v=ct(m*2,l),b=t(_,v,g,o+1,r+m/8),T;if(b===2){let C=E(m),R=w(m)-C;T=i(C,R,!0,o+1,r+m/8,_)}else T=b&&up(m,e,t,i,s,r,o+1);if(T)return!0;S=No,Rt(x,a,S);let y=ct(x*2,l),M=t(S,y,p,o+1,r+x/8),A;if(M===2){let C=E(x),R=w(x)-C;A=i(C,R,!0,o+1,r+x/8,S)}else A=M&&up(x,e,t,i,s,r,o+1);return!!A}}var il=new Je.constructor,ru=new Je.constructor,Hs=new ks(()=>new Mt),Uo=new Mt,Fo=new Mt,dp=new Mt,pp=new Mt,mp=!1;function p_(n,e,t,i){if(mp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");mp=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new ke().copy(t).invert();for(let h=0,u=s.length;h<u;h++){il.setBuffer(s[h]),l=0;let f=Hs.getPrimitive();Rt(0,il.float32Array,f),f.applyMatrix4(c);for(let d=0,m=r.length;d<m&&(ru.setBuffer(r[d]),o=wi(0,0,t,c,i,a,l,0,0,f),ru.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Hs.releasePrimitive(f),il.clearBuffer(),a+=s[h].byteLength/32,o)break}return mp=!1,o}function wi(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,f;h?(u=ru,f=il):(u=il,f=ru);let d=u.float32Array,m=u.uint32Array,x=u.uint16Array,g=f.float32Array,p=f.uint32Array,_=f.uint16Array,S=n*2,v=e*2,b=ct(S,x),T=ct(v,_),y=!1;if(T&&b)h?y=s(yt(e,p),Et(e*2,_),yt(n,m),Et(n*2,x),l,o+e/8,a,r+n/8):y=s(yt(n,m),Et(n*2,x),yt(e,p),Et(e*2,_),a,r+n/8,l,o+e/8);else if(T){let M=Hs.getPrimitive();Rt(e,g,M),M.applyMatrix4(t);let A=gt(n),E=_t(n,m);Rt(A,d,Uo),Rt(E,d,Fo);let w=M.intersectsBox(Uo),C=M.intersectsBox(Fo);y=w&&wi(e,A,i,t,s,o,r,l,a+1,M,!h)||C&&wi(e,E,i,t,s,o,r,l,a+1,M,!h),Hs.releasePrimitive(M)}else{let M=gt(e),A=_t(e,p);Rt(M,g,dp),Rt(A,g,pp);let E=c.intersectsBox(dp),w=c.intersectsBox(pp);if(E&&w)y=wi(n,M,t,i,s,r,o,a,l+1,c,h)||wi(n,A,t,i,s,r,o,a,l+1,c,h);else if(E)if(b)y=wi(n,M,t,i,s,r,o,a,l+1,c,h);else{let C=Hs.getPrimitive();C.copy(dp).applyMatrix4(t);let L=gt(n),R=_t(n,m);Rt(L,d,Uo),Rt(R,d,Fo);let F=C.intersectsBox(Uo),B=C.intersectsBox(Fo);y=F&&wi(M,L,i,t,s,o,r,l,a+1,C,!h)||B&&wi(M,R,i,t,s,o,r,l,a+1,C,!h),Hs.releasePrimitive(C)}else if(w)if(b)y=wi(n,A,t,i,s,r,o,a,l+1,c,h);else{let C=Hs.getPrimitive();C.copy(pp).applyMatrix4(t);let L=gt(n),R=_t(n,m);Rt(L,d,Uo),Rt(R,d,Fo);let F=C.intersectsBox(Uo),B=C.intersectsBox(Fo);y=F&&wi(A,L,i,t,s,o,r,l,a+1,C,!h)||B&&wi(A,R,i,t,s,o,r,l,a+1,C,!h),Hs.releasePrimitive(C)}}return y}var ou=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!ct(o,t);)r=gt(r),o=r*2;return yt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!ct(o,t);)r=_t(r,e),o=r*2;return yt(r,e)+Et(o,t)};let s=(r,o,a)=>{let l=o*2,c=ct(l,t);if(!r(a,c,o)&&!c){let u=gt(o),f=_t(o,e);s(r,u,a+1),s(r,f,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return r(o,a,new Float32Array(n,l*4,6),h,u)}else{let c=Po(l,e);return r(o,a,new Float32Array(n,l*4,6),c)}})}}};var m_="0.10.1";var g_=new Mt,Oo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=m_);var au=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Qh,...e},f_(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,Oo,0);let[d,m,x,g,p,_]=Oo;d<r&&(r=d),g>l&&(l=g),m<o&&(o=m),p>c&&(c=p),x<a&&(a=x),_>h&&(h=_)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=l,i[s+4]=c,i[s+5]=h,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,Oo,0);let[a,l,c,h,u,f]=Oo,d=(a+h)/2,m=(l+u)/2,x=(c+f)/2,g=(h-a)/2,p=(u-l)/2,_=(f-c)/2,S=(r-s)*6;i[S+0]=d,i[S+1]=g+(Math.abs(d)+g)*Ro,i[S+2]=m,i[S+3]=p+(Math.abs(m)+p)*Ro,i[S+4]=x,i[S+5]=_+(Math.abs(x)+_)*Ro}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(i=>i+e>=2**16)){let i=t.buffer.constructor;t=new Uint32Array(new i(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let i=0,s=t.length;i<s;i++)t[i]+=e}else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ct(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){ou.setBVH(this,t),ou.traverse(e),ou.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ct(u,o)){let d=yt(h,r),m=Et(u,o);this.writePrimitiveRangeBounds(d,m,Oo,0),a.set(Oo,h)}else{let d=gt(h),m=_t(h,r);for(let x=0;x<3;x++){let g=a[d+x],p=a[d+x+3],_=a[m+x],S=a[m+x+3];a[h+x]=g<_?g:_,a[h+x+3]=p>S?p:S}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{Rt(0,new Float32Array(i),g_),e.union(g_)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let u=s;s=(f,d,m,x,g)=>u(f,d,m,x,g)?!0:a(f,d,this,r,m,x,o)}else s||(r?s=(u,f,d,m)=>a(u,f,this,r,d,m,o):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=d_(this,u,i,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,i){let{intersectsRanges:s}=i;return p_(this,e,t,s)}};function __(){return typeof SharedArrayBuffer<"u"}function gp(n){return n.index?n.index.count:n.attributes.position.count}function Vs(n){return gp(n)/3}function E1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function x_(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=E1(t,i);n.setIndex(new at(s,1));for(let r=0;r<t;r++)s[r]=r}}function T1(n,e,t){let i=gp(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function A1(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function _p(n,e,t){let i=T1(n,e,t),s=A1(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,l=gp(n)/t,c=[];for(let f of s){let{offset:d,count:m}=f,x=d,g=isFinite(m)?m:l-d,p=d+g;x<a&&p>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function C1(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((c,h)=>c+h.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<n.length;c++){let{offset:h,count:u}=n[c];for(let f=0;f<u;f++)a[l+f]=h+f;l+=u}return a}var lu=class extends au{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!__())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Qh,...t},t[tl]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=_p(t,e.range,i),r=C1(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else x_(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Mt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:_p(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Qn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Qn.prototype.setFromBox=(function(){let n=new D;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*h+r.z*(1-h);let u=t.dot(n);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var R1=(function(){let n=new D,e=new D,t=new D;return function(s,r,o){let a=s.start,l=n,c=r.start,h=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(l),d=h.dot(h),m=t.dot(l),g=l.dot(l)*d-f*f,p,_;g!==0?p=(u*f-m*d)/g:p=0,_=(u+p*f)/d,o.x=p,o.y=_}})(),sl=(function(){let n=new Ce,e=new D,t=new D;return function(s,r,o,a){R1(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=e,d=t;if(s.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),y_=(function(){let n=new D,e=new D,t=new jt,i=new gn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=h,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let p=x.projectPoint(l,e);if(o.containsPoint(p))return!0}return!1}})();var P1=["x","y","z"],fs=1e-15,v_=fs*fs;function li(n){return Math.abs(n)<fs}var yn=class extends mn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Qn),this.points=[this.a,this.b,this.c],this.plane=new jt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gn,this.needsUpdate=!0}intersectsSphere(e){return y_(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,s);let u=r[2],f=o[2];u.subVectors(t,i),f.setFromPoints(u,s);let d=r[3],m=o[3];d.subVectors(i,e),m.setFromPoints(d,s);let x=c.length(),g=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<fs?g<fs||p<fs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):g<fs?p<fs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<fs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};yn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new gn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),o&&o.copy(n),0;for(let m=0;m<3;m++){let x=(m+1)%3;t.start.copy(c[m]),t.end.copy(c[x]),sl(t,s,n,e),h=n.distanceToSquared(e),h<u&&(u=h,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(u)}})();yn.prototype.intersectsTriangle=(function(){let n=new yn,e=new Qn,t=new Qn,i=new D,s=new D,r=new D,o=new D,a=new gn,l=new gn,c=new D,h=new Ce,u=new Ce;function f(S,v,b,T){let y=i;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?y.copy(S.plane.normal):y.copy(v.plane.normal);let M=S.satBounds,A=S.satAxes;for(let C=1;C<4;C++){let L=M[C],R=A[C];if(e.setFromPoints(R,v.points),L.isSeparated(e)||(o.copy(y).cross(R),e.setFromPoints(o,S.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}let E=v.satBounds,w=v.satAxes;for(let C=1;C<4;C++){let L=E[C],R=w[C];if(e.setFromPoints(R,S.points),L.isSeparated(e)||(o.crossVectors(y,R),e.setFromPoints(o,S.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(S,v,b,T,y,M,A,E,w,C,L){let R=A/(A-E);C.x=T+(y-T)*R,L.start.subVectors(v,S).multiplyScalar(R).add(S),R=A/(A-w),C.y=T+(M-T)*R,L.end.subVectors(b,S).multiplyScalar(R).add(S)}function m(S,v,b,T,y,M,A,E,w,C,L){if(y>0)d(S.c,S.a,S.b,T,v,b,w,A,E,C,L);else if(M>0)d(S.b,S.a,S.c,b,v,T,E,A,w,C,L);else if(E*w>0||A!=0)d(S.a,S.b,S.c,v,b,T,A,E,w,C,L);else if(E!=0)d(S.b,S.a,S.c,b,v,T,E,A,w,C,L);else if(w!=0)d(S.c,S.a,S.b,T,v,b,w,A,E,C,L);else return!0;return!1}function x(S,v,b,T){let y=v.degenerateSegment,M=S.plane.distanceToPoint(y.start),A=S.plane.distanceToPoint(y.end);return li(M)?li(A)?f(S,v,b,T):(b&&(b.start.copy(y.start),b.end.copy(y.start)),S.containsPoint(y.start)):li(A)?(b&&(b.start.copy(y.end),b.end.copy(y.end)),S.containsPoint(y.end)):S.plane.intersectLine(y,i)!=null?(b&&(b.start.copy(i),b.end.copy(i)),S.containsPoint(i)):!1}function g(S,v,b){let T=v.a;return li(S.plane.distanceToPoint(T))&&S.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function p(S,v,b){let T=S.degenerateSegment,y=v.a;return T.closestPointToPoint(y,!0,i),y.distanceToSquared(i)<v_?(b&&(b.start.copy(y),b.end.copy(y)),!0):!1}function _(S,v,b,T){if(S.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let y=S.degenerateSegment,M=v.degenerateSegment,A=s,E=r;y.delta(A),M.delta(E);let w=i.subVectors(M.start,y.start),C=A.x*E.y-A.y*E.x;if(li(C))return!1;let L=(w.x*E.y-w.y*E.x)/C,R=-(A.x*w.y-A.y*w.x)/C;if(L<0||L>1||R<0||R>1)return!1;let F=y.start.z+A.z*L,B=M.start.z+E.z*R;return li(F-B)?(b&&(b.start.copy(y.start).addScaledVector(A,L),b.end.copy(y.start).addScaledVector(A,L)),!0):!1}else return v.isDegenerateIntoPoint?p(S,v,b):x(v,S,b,T);else{if(S.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(S.a)<v_?(b&&(b.start.copy(S.a),b.end.copy(S.a)),!0):!1:v.isDegenerateIntoSegment?p(v,S,b):g(v,S,b);if(v.isDegenerateIntoPoint)return g(S,v,b);if(v.isDegenerateIntoSegment)return x(S,v,b,T)}}return function(v,b=null,T=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(n.copy(v),n.update(),v=n);let y=_(this,v,b,T);if(y!==void 0)return y;let M=this.plane,A=v.plane,E=A.distanceToPoint(this.a),w=A.distanceToPoint(this.b),C=A.distanceToPoint(this.c);li(E)&&(E=0),li(w)&&(w=0),li(C)&&(C=0);let L=E*w,R=E*C;if(L>0&&R>0)return!1;let F=M.distanceToPoint(v.a),B=M.distanceToPoint(v.b),z=M.distanceToPoint(v.c);li(F)&&(F=0),li(B)&&(B=0),li(z)&&(z=0);let J=F*B,G=F*z;if(J>0&&G>0)return!1;s.copy(M.normal),r.copy(A.normal);let Y=s.cross(r),ne=0,ye=Math.abs(Y.x),we=Math.abs(Y.y);we>ye&&(ye=we,ne=1),Math.abs(Y.z)>ye&&(ne=2);let se=P1[ne],re=this.a[se],xe=this.b[se],le=this.c[se],De=v.a[se],ft=v.b[se],Re=v.c[se];if(m(this,re,xe,le,L,R,E,w,C,h,a))return f(this,v,b,T);if(m(v,De,ft,Re,J,G,F,B,z,u,l))return f(this,v,b,T);if(h.y<h.x){let $e=h.y;h.y=h.x,h.x=$e,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let $e=u.y;u.y=u.x,u.x=$e,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(b&&(u.x>h.x?b.start.copy(l.start):b.start.copy(a.start),u.y<h.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();yn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();yn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new gn,s=new gn;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=t[u],m=o[d];this.closestPointToPoint(m,n),f=m.distanceToSquared(n),f<h&&(h=f,a&&a.copy(n),l&&l.copy(m));let x=this[d];o.closestPointToPoint(x,n),f=x.distanceToSquared(n),f<h&&(h=f,a&&a.copy(x),l&&l.copy(n))}for(let u=0;u<3;u++){let f=t[u],d=t[(u+1)%3];i.set(this[f],this[d]);for(let m=0;m<3;m++){let x=t[m],g=t[(m+1)%3];s.set(o[x],o[g]),sl(i,s,n,e);let p=n.distanceToSquared(e);p<h&&(h=p,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(h)}})();var $t=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new ke,this.invMatrix=new ke,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Qn),this.alignedSatBounds=new Array(3).fill().map(()=>new Qn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};$t.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?i.x:t.x,d.y=h?i.y:t.y,d.z=u?i.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],u=r[c],f=1<<c,d=s[f];h.subVectors(a,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();$t.prototype.intersectsBox=(function(){let n=new Qn;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(n.setFromBox(c,t),h.isSeparated(n))return!1}return!0}})();$t.prototype.intersectsTriangle=(function(){let n=new yn,e=new Array(3),t=new Qn,i=new Qn,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],m=l[f];if(t.setFromPoints(m,e),d.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],m=h[f];if(t.setFromPoints(m,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let m=0;m<4;m++){let x=h[m];if(s.crossVectors(d,x),t.setFromPoints(s,e),i.setFromPoints(s,u),t.isSeparated(i))return!1}}return!0}})();$t.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();$t.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();$t.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new gn),t=new Array(12).fill().map(()=>new gn),i=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.clampPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let h=a*a,u=o.min,f=o.max,d=this.points,m=1/0;for(let g=0;g<8;g++){let p=d[g];s.copy(p).clamp(u,f);let _=p.distanceToSquared(s);if(_<m&&(m=_,l&&l.copy(p),c&&c.copy(s),_<h))return Math.sqrt(_)}let x=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){let S=(g+1)%3,v=(g+2)%3,b=p<<S|_<<v,T=1<<g|p<<S|_<<v,y=d[b],M=d[T];e[x].set(y,M);let E=n[g],w=n[S],C=n[v],L=t[x],R=L.start,F=L.end;R[E]=u[E],R[w]=p?u[w]:f[w],R[C]=_?u[C]:f[C],F[E]=f[E],F[w]=p?u[w]:f[w],F[C]=_?u[C]:f[C],x++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){s.x=g?f.x:u.x,s.y=p?f.y:u.y,s.z=_?f.z:u.z,this.closestPointToPoint(s,i);let S=s.distanceToSquared(i);if(S<m&&(m=S,l&&l.copy(i),c&&c.copy(s),S<h))return Math.sqrt(S)}for(let g=0;g<12;g++){let p=e[g];for(let _=0;_<12;_++){let S=t[_];sl(p,S,i,s);let v=i.distanceToSquared(s);if(v<m&&(m=v,l&&l.copy(i),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(m)}})();var xp=class extends ks{constructor(){super(()=>new yn)}},On=new xp;var rl=new D,yp=new D;function S_(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:h=>(rl.copy(e).clamp(h.min,h.max),rl.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,rl);let f=e.distanceToSquared(rl);return f<a&&(yp.copy(rl),a=f,l=u),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(yp):t.point=yp.clone(),t.distance=c,t.faceIndex=l,t}var cu=parseInt("187")>=169,I1=parseInt("187")<=161,Mr=new D,br=new D,wr=new D,hu=new Ce,uu=new Ce,fu=new Ce,M_=new D,b_=new D,w_=new D,ol=new D;function L1(n,e,t,i,s,r,o,a){let l;if(r===_n?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==hn,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function E_(n,e,t,i,s,r,o,a,l,c,h){Mr.fromBufferAttribute(e,r),br.fromBufferAttribute(e,o),wr.fromBufferAttribute(e,a);let u=L1(n,Mr,br,wr,ol,l,c,h);if(u){if(i){hu.fromBufferAttribute(i,r),uu.fromBufferAttribute(i,o),fu.fromBufferAttribute(i,a),u.uv=new Ce;let d=mn.getInterpolation(ol,Mr,br,wr,hu,uu,fu,u.uv);cu||(u.uv=d)}if(s){hu.fromBufferAttribute(s,r),uu.fromBufferAttribute(s,o),fu.fromBufferAttribute(s,a),u.uv1=new Ce;let d=mn.getInterpolation(ol,Mr,br,wr,hu,uu,fu,u.uv1);cu||(u.uv1=d),I1&&(u.uv2=u.uv1)}if(t){M_.fromBufferAttribute(t,r),b_.fromBufferAttribute(t,o),w_.fromBufferAttribute(t,a),u.normal=new D;let d=mn.getInterpolation(ol,Mr,br,wr,M_,b_,w_,u.normal);u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1),cu||(u.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(mn.getNormal(Mr,br,wr,f.normal),u.face=f,u.faceIndex=r,cu){let d=new D;mn.getBarycoord(ol,Mr,br,wr,d),u.barycoord=d}}return u}function T_(n){return n&&n.isMaterial?n.side:n}function Bo(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,h=a+2,{index:u,groups:f}=n;n.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:m,uv:x,uv1:g}=n.attributes;if(Array.isArray(e)){let p=i*3;for(let _=0,S=f.length;_<S;_++){let{start:v,count:b,materialIndex:T}=f[_];if(p>=v&&p<v+b){let y=T_(e[T]),M=E_(t,d,m,x,g,l,c,h,y,r,o);if(M)if(M.faceIndex=i,M.face.materialIndex=T,s)s.push(M);else return M}}}else{let p=T_(e),_=E_(t,d,m,x,g,l,c,h,p,r,o);if(_)if(_.faceIndex=i,_.face.materialIndex=0,s)s.push(_);else return _}return null}function Ut(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function A_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++)Bo(l,e,t,h,r,o,a)}function C_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Bo(a,e,t,u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function R_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=h,Ut(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function P_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,m=!1){let x=f*2;if(ct(x,a)){let g=yt(f,o),p=Et(x,a),_=1/0,S=1/0,v=1/0,b=-1/0,T=-1/0,y=-1/0;for(let M=3*g,A=3*(g+p);M<A;M++){let E=i[M],w=s.getX(E),C=s.getY(E),L=s.getZ(E);w<_&&(_=w),w>b&&(b=w),C<S&&(S=C),C>T&&(T=C),L<v&&(v=L),L>y&&(y=L)}return l[f+0]!==_||l[f+1]!==S||l[f+2]!==v||l[f+3]!==b||l[f+4]!==T||l[f+5]!==y?(l[f+0]=_,l[f+1]=S,l[f+2]=v,l[f+3]=b,l[f+4]=T,l[f+5]=y,!0):!1}else{let g=gt(f),p=_t(f,o),_=m,S=!1,v=!1;if(e){if(!_){let E=g/8+d/32,w=p/8+d/32;S=e.has(E),v=e.has(w),_=!S&&!v}}else S=!0,v=!0;let b=_||S,T=_||v,y=!1;b&&(y=u(g,d,_));let M=!1;T&&(M=u(p,d,_));let A=y||M;if(A)for(let E=0;E<3;E++){let w=g+E,C=p+E,L=l[w],R=l[w+3],F=l[C],B=l[C+3];l[f+E]=L<F?L:F,l[f+E+3]=R>B?R:B}return A}}}function Cn(n,e,t,i,s){let r,o,a,l,c,h,u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,m=t.origin.x,x=t.origin.y,g=t.origin.z,p=e[n],_=e[n+3],S=e[n+1],v=e[n+3+1],b=e[n+2],T=e[n+3+2];return u>=0?(r=(p-m)*u,o=(_-m)*u):(r=(_-m)*u,o=(p-m)*u),f>=0?(a=(S-x)*f,l=(v-x)*f):(a=(v-x)*f,l=(S-x)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(b-g)*d,h=(T-g)*d):(c=(T-g)*d,h=(b-g)*d),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function I_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++){let f=c?c[h]:h;Bo(l,e,t,f,r,o,a)}}function L_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Bo(a,e,t,l?l[u]:u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function D_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Ut(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function N_(n,e,t,i,s,r,o){Je.setBuffer(n._roots[e]),Cn(0,Je.float32Array,i,r,o)&&vp(0,n,t,i,s,r,o),Je.clearBuffer()}function vp(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(ct(h,l)){let f=yt(n,c),d=Et(h,l);A_(e,t,i,f,d,s,r,o)}else{let f=gt(n);Cn(f,a,i,r,o)&&vp(f,e,t,i,s,r,o);let d=_t(n,c);Cn(d,a,i,r,o)&&vp(d,e,t,i,s,r,o)}}var D1=["x","y","z"];function U_(n,e,t,i,s,r){Je.setBuffer(n._roots[e]);let o=null;return Cn(0,Je.float32Array,i,s,r)&&(o=Sp(0,n,t,i,s,r)),Je.clearBuffer(),o}function Sp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Je,c=n*2;if(ct(c,a)){let u=yt(n,l),f=Et(c,a);return C_(e,t,i,u,f,s,r)}else{let u=Po(n,l),f=D1[u],m=i.direction[f]>=0,x,g;m?(x=gt(n),g=_t(n,l)):(x=_t(n,l),g=gt(n));let _=Cn(x,o,i,s,r)?Sp(x,e,t,i,s,r):null;if(_){let b=_.point[f];if(m?b<=o[g+u]:b>=o[g+u+3])return _}let v=Cn(g,o,i,s,r)?Sp(g,e,t,i,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var du=new Mt,ko=new yn,zo=new yn,al=new ke,F_=new $t,pu=new $t;function O_(n,e,t,i){Je.setBuffer(n._roots[e]);let s=Mp(0,n,t,i);return Je.clearBuffer(),s}function Mp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),F_.set(t.boundingBox.min,t.boundingBox.max,i),s=F_),ct(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,m=t.attributes.position,x=yt(n,a),g=Et(l,o);if(al.copy(i).invert(),t.boundsTree)return Rt(n,r,pu),pu.matrix.copy(al),pu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>pu.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let S=x*3,v=(g+x)*3;S<v;S+=3)if(Ut(zo,S,u,f),zo.needsUpdate=!0,_.intersectsTriangle(zo))return!0;return!1}});{let p=Vs(t);for(let _=x*3,S=(g+x)*3;_<S;_+=3){Ut(ko,_,u,f),ko.a.applyMatrix4(al),ko.b.applyMatrix4(al),ko.c.applyMatrix4(al),ko.needsUpdate=!0;for(let v=0,b=p*3;v<b;v+=3)if(Ut(zo,v,d,m),zo.needsUpdate=!0,ko.intersectsTriangle(zo))return!0}}}else{let h=gt(n),u=_t(n,a);return Rt(h,r,du),!!(s.intersectsBox(du)&&Mp(h,e,t,i,s)||(Rt(u,r,du),s.intersectsBox(du)&&Mp(u,e,t,i,s)))}}var mu=new ke,bp=new $t,ll=new $t,N1=new D,U1=new D,F1=new D,O1=new D;function B_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),bp.set(e.boundingBox.min,e.boundingBox.max,t),bp.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=On.getPrimitive(),d=On.getPrimitive(),m=N1,x=U1,g=null,p=null;s&&(g=F1,p=O1);let _=1/0,S=null,v=null;return mu.copy(t).invert(),ll.matrix.copy(mu),n.shapecast({boundsTraverseOrder:b=>bp.distanceToBox(b),intersectsBounds:(b,T,y)=>y<_&&y<o?(T&&(ll.min.copy(b.min),ll.max.copy(b.max),ll.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:M=>ll.distanceToBox(M),intersectsBounds:(M,A,E)=>E<_&&E<o,intersectsRange:(M,A)=>{for(let E=M,w=M+A;E<w;E++){Ut(d,3*E,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let C=b,L=b+T;C<L;C++){Ut(f,3*C,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,m,g);if(R<_&&(x.copy(m),p&&p.copy(g),_=R,S=C,v=E),R<r)return!0}}}});{let y=Vs(e);for(let M=0,A=y;M<A;M++){Ut(d,3*M,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let E=b,w=b+T;E<w;E++){Ut(f,3*E,c,l),f.needsUpdate=!0;let C=f.distanceToTriangle(d,m,g);if(C<_&&(x.copy(m),p&&p.copy(g),_=C,S=E,v=M),C<r)return!0}}}}}),On.releasePrimitive(f),On.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=S,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(mu),x.applyMatrix4(mu),s.distance=x.sub(s.point).length(),s.faceIndex=v),i)}function k_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,m=!1){let x=f*2;if(ct(x,a)){let g=yt(f,o),p=Et(x,a),_=1/0,S=1/0,v=1/0,b=-1/0,T=-1/0,y=-1/0;for(let M=g,A=g+p;M<A;M++){let E=3*n.resolveTriangleIndex(M);for(let w=0;w<3;w++){let C=E+w;C=i?i[C]:C;let L=s.getX(C),R=s.getY(C),F=s.getZ(C);L<_&&(_=L),L>b&&(b=L),R<S&&(S=R),R>T&&(T=R),F<v&&(v=F),F>y&&(y=F)}}return l[f+0]!==_||l[f+1]!==S||l[f+2]!==v||l[f+3]!==b||l[f+4]!==T||l[f+5]!==y?(l[f+0]=_,l[f+1]=S,l[f+2]=v,l[f+3]=b,l[f+4]=T,l[f+5]=y,!0):!1}else{let g=gt(f),p=_t(f,o),_=m,S=!1,v=!1;if(e){if(!_){let E=g/8+d/32,w=p/8+d/32;S=e.has(E),v=e.has(w),_=!S&&!v}}else S=!0,v=!0;let b=_||S,T=_||v,y=!1;b&&(y=u(g,d,_));let M=!1;T&&(M=u(p,d,_));let A=y||M;if(A)for(let E=0;E<3;E++){let w=g+E,C=p+E,L=l[w],R=l[w+3],F=l[C],B=l[C+3];l[f+E]=L<F?L:F,l[f+E+3]=R>B?R:B}return A}}}function z_(n,e,t,i,s,r,o){Je.setBuffer(n._roots[e]),Cn(0,Je.float32Array,i,r,o)&&wp(0,n,t,i,s,r,o),Je.clearBuffer()}function wp(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(ct(h,l)){let f=yt(n,c),d=Et(h,l);I_(e,t,i,f,d,s,r,o)}else{let f=gt(n);Cn(f,a,i,r,o)&&wp(f,e,t,i,s,r,o);let d=_t(n,c);Cn(d,a,i,r,o)&&wp(d,e,t,i,s,r,o)}}var B1=["x","y","z"];function H_(n,e,t,i,s,r){Je.setBuffer(n._roots[e]);let o=null;return Cn(0,Je.float32Array,i,s,r)&&(o=Ep(0,n,t,i,s,r)),Je.clearBuffer(),o}function Ep(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Je,c=n*2;if(ct(c,a)){let u=yt(n,l),f=Et(c,a);return L_(e,t,i,u,f,s,r)}else{let u=Po(n,l),f=B1[u],m=i.direction[f]>=0,x,g;m?(x=gt(n),g=_t(n,l)):(x=_t(n,l),g=gt(n));let _=Cn(x,o,i,s,r)?Ep(x,e,t,i,s,r):null;if(_){let b=_.point[f];if(m?b<=o[g+u]:b>=o[g+u+3])return _}let v=Cn(g,o,i,s,r)?Ep(g,e,t,i,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var gu=new Mt,Ho=new yn,Vo=new yn,cl=new ke,V_=new $t,_u=new $t;function G_(n,e,t,i){Je.setBuffer(n._roots[e]);let s=Tp(0,n,t,i);return Je.clearBuffer(),s}function Tp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),V_.set(t.boundingBox.min,t.boundingBox.max,i),s=V_),ct(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,m=t.attributes.position,x=yt(n,a),g=Et(l,o);if(cl.copy(i).invert(),t.boundsTree)return Rt(n,r,_u),_u.matrix.copy(cl),_u.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>_u.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let S=x,v=g+x;S<v;S++)if(Ut(Vo,3*e.resolveTriangleIndex(S),u,f),Vo.needsUpdate=!0,_.intersectsTriangle(Vo))return!0;return!1}});{let p=Vs(t);for(let _=x,S=g+x;_<S;_++){let v=e.resolveTriangleIndex(_);Ut(Ho,3*v,u,f),Ho.a.applyMatrix4(cl),Ho.b.applyMatrix4(cl),Ho.c.applyMatrix4(cl),Ho.needsUpdate=!0;for(let b=0,T=p*3;b<T;b+=3)if(Ut(Vo,b,d,m),Vo.needsUpdate=!0,Ho.intersectsTriangle(Vo))return!0}}}else{let h=gt(n),u=_t(n,a);return Rt(h,r,gu),!!(s.intersectsBox(gu)&&Tp(h,e,t,i,s)||(Rt(u,r,gu),s.intersectsBox(gu)&&Tp(u,e,t,i,s)))}}var xu=new ke,Ap=new $t,hl=new $t,k1=new D,z1=new D,H1=new D,V1=new D;function W_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Ap.set(e.boundingBox.min,e.boundingBox.max,t),Ap.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=On.getPrimitive(),d=On.getPrimitive(),m=k1,x=z1,g=null,p=null;s&&(g=H1,p=V1);let _=1/0,S=null,v=null;return xu.copy(t).invert(),hl.matrix.copy(xu),n.shapecast({boundsTraverseOrder:b=>Ap.distanceToBox(b),intersectsBounds:(b,T,y)=>y<_&&y<o?(T&&(hl.min.copy(b.min),hl.max.copy(b.max),hl.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(e.boundsTree){let y=e.boundsTree;return y.shapecast({boundsTraverseOrder:M=>hl.distanceToBox(M),intersectsBounds:(M,A,E)=>E<_&&E<o,intersectsRange:(M,A)=>{for(let E=M,w=M+A;E<w;E++){let C=y.resolveTriangleIndex(E);Ut(d,3*C,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=b,R=b+T;L<R;L++){let F=n.resolveTriangleIndex(L);Ut(f,3*F,c,l),f.needsUpdate=!0;let B=f.distanceToTriangle(d,m,g);if(B<_&&(x.copy(m),p&&p.copy(g),_=B,S=L,v=E),B<r)return!0}}}})}else{let y=Vs(e);for(let M=0,A=y;M<A;M++){Ut(d,3*M,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let E=b,w=b+T;E<w;E++){let C=n.resolveTriangleIndex(E);Ut(f,3*C,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,m,g);if(L<_&&(x.copy(m),p&&p.copy(g),_=L,S=E,v=M),L<r)return!0}}}}}),On.releasePrimitive(f),On.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=S,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(xu),x.applyMatrix4(xu),s.distance=x.sub(s.point).length(),s.faceIndex=v),i)}function Cp(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var yu=new $t,vu=new Yn,$_=new D,X_=new ke,q_=new D,Rp=["getX","getY","getZ"],ds=class n extends lu{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new n(t,{...i,[tl]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let h=new at(e.index,1,!1);t.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let m=0,x=u.byteLength/32;m<x;m++){let g=8*m,p=2*g;ct(p,d)||(f[g+6]=f[g+6]/8-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,f=c+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let m=o[Rp[d]](h),x=o[Rp[d]](u),g=o[Rp[d]](f),p=m;x<p&&(p=x),g<p&&(p=g);let _=m;x>_&&(_=x),g>_&&(_=g),t[i+d]=p,t[i+d+3]=_}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let m=e,x=e+t;m<x;m++){let p=(r?r[m]:m)*3,_=(m-d)*6,S=p+0,v=p+1,b=p+2;a&&(S=a[S],v=a[v],b=a[b]),l||(S=S*u+h,v=v*u+h,b=b*u+h);for(let T=0;T<3;T++){let y,M,A;l?(y=o[f[T]](S),M=o[f[T]](v),A=o[f[T]](b)):(y=c[S+T],M=c[v+T],A=c[b+T]);let E=y;M<E&&(E=M),A<E&&(E=A);let w=y;M>w&&(w=M),A>w&&(w=A);let C=(w-E)/2,L=T*2;i[_+L+0]=E+C,i[_+L+1]=C+(Math.abs(E)+C)*Ro}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;X_.copy(e.matrixWorld).invert(),vu.copy(t.ray).applyMatrix4(X_),q_.setFromMatrixScale(e.matrixWorld),$_.copy(vu.direction).multiply(q_);let r=$_.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(vu,s,o,a);l=Cp(l,e,t),l&&i.push(l)}else{let l=this.raycast(vu,s,o,a);for(let c=0,h=l.length;c<h;c++){let u=Cp(l[c],e,t);u&&i.push(u)}}return i}refit(e=null){return(this.indirect?k_:P_)(this,e)}raycast(e,t=xi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?z_:N_;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,i,s);return o}raycastFirst(e,t=xi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?H_:U_;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?G_:O_;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=On.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?D_:R_});return On.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=On.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=On.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,m,x,g,p,_,S,v)=>{for(let b=x,T=x+g;b<T;b++){let y=e.resolveTriangleIndex(b);Ut(c,y*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let M=d,A=d+m;M<A;M++){let E=this.resolveTriangleIndex(M);if(Ut(o,E*3,a,l),o.needsUpdate=!0,r(o,c,E,y,p,_,S,v))return!0}}return!1};if(s){let d=s;s=function(m,x,g,p,_,S,v,b){return d(m,x,g,p,_,S,v,b)?!0:f(m,x,g,p,_,S,v,b)}}else s=f}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return yu.set(e.min,e.max,t),yu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>yu.intersectsBox(i),intersectsTriangle:i=>yu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?W_:B_)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return S_(this,e,t,i,s)}};var ul=[{id:"pla",name:"PLA",density:1.24,tech:"fdm",minWall:.8,maxOverhang:45,note:"Einfach zu drucken, wird ab ca. 55 \xB0C weich (Auto/Sonne)."},{id:"petg",name:"PETG",density:1.27,tech:"fdm",minWall:.8,maxOverhang:40,note:"Z\xE4her und hitzefester als PLA, neigt zu F\xE4den."},{id:"abs",name:"ABS",density:1.04,tech:"fdm",minWall:.8,maxOverhang:45,note:"Hitzefest, braucht geschlossenen Drucker (Verzug)."},{id:"asa",name:"ASA",density:1.07,tech:"fdm",minWall:.8,maxOverhang:45,note:"Wie ABS, UV-best\xE4ndig \u2013 gut f\xFCr drau\xDFen."},{id:"tpu",name:"TPU 95A",density:1.21,tech:"fdm",minWall:1.2,maxOverhang:35,note:"Flexibel. Langsam drucken, \xDCberh\xE4nge schwierig."},{id:"pa",name:"Nylon (PA)",density:1.14,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr z\xE4h, muss trocken gelagert werden."},{id:"pc",name:"PC",density:1.2,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr hitzefest, braucht hohe Temperaturen und Geh\xE4use."},{id:"resin",name:"Resin (Standard)",density:1.12,tech:"sla",minWall:.5,maxOverhang:30,note:"Sehr fein, aber spr\xF6de. Hohle Teile brauchen Ablaufl\xF6cher."}],fl=[{id:"a1mini",name:"Bambu Lab A1 mini",vol:[180,180,180],tech:"fdm"},{id:"a1",name:"Bambu Lab A1",vol:[256,256,256],tech:"fdm"},{id:"p1s",name:"Bambu Lab P1S / X1C",vol:[256,256,256],tech:"fdm"},{id:"mk4",name:"Prusa MK4S",vol:[250,210,220],tech:"fdm"},{id:"prusaxl",name:"Prusa XL",vol:[360,360,360],tech:"fdm"},{id:"mini",name:"Prusa MINI+",vol:[180,180,180],tech:"fdm"},{id:"ender3v3",name:"Creality Ender-3 V3 SE",vol:[220,220,250],tech:"fdm"},{id:"k1",name:"Creality K1 / K1C",vol:[220,220,250],tech:"fdm"},{id:"neptune4",name:"Elegoo Neptune 4 Pro",vol:[225,225,265],tech:"fdm"},{id:"mars",name:"Elegoo Mars 5 (Resin)",vol:[153,77,165],tech:"sla"},{id:"saturn",name:"Elegoo Saturn 4 (Resin)",vol:[218,123,220],tech:"sla"},{id:"photon",name:"Anycubic Photon Mono M5s (Resin)",vol:[218,123,200],tech:"sla"}],J_=[10,15,20,40,100],Er=new D,Go=new D,Wo=new D,Y_=new D,Z_=new D,Tr=new D;function G1(n){if(n.userData.printFacts)return n.userData.printFacts;let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length/3:e.count/3,s=(A,E)=>t?t[A*3+E]:A*3+E,r=0,o=0,a=new Float32Array(i),l=new Float32Array(i*3),c=new Float32Array(i*3);for(let A=0;A<i;A++){Er.fromBufferAttribute(e,s(A,0)),Go.fromBufferAttribute(e,s(A,1)),Wo.fromBufferAttribute(e,s(A,2)),r+=Er.dot(Tr.crossVectors(Go,Wo)),Y_.subVectors(Go,Er),Z_.subVectors(Wo,Er),Tr.crossVectors(Y_,Z_);let E=Tr.length(),w=E/2;a[A]=w,o+=w,E>0&&Tr.divideScalar(E),l.set([Tr.x,Tr.y,Tr.z],A*3),c.set([(Er.x+Go.x+Wo.x)/3,(Er.y+Go.y+Wo.y)/3,(Er.z+Go.z+Wo.z)/3],A*3)}if((r<0?-1:1)<0)for(let A=0;A<l.length;A++)l[A]=-l[A];let u=Math.abs(r)/6,f=1e3,d=new Map,m=new Int32Array(e.count);for(let A=0;A<e.count;A++){let E=Math.round(e.getX(A)*f)+","+Math.round(e.getY(A)*f)+","+Math.round(e.getZ(A)*f),w=d.get(E);w===void 0&&(w=d.size,d.set(E,w)),m[A]=w}let x=new Map;for(let A=0;A<i;A++)for(let E=0;E<3;E++){let w=m[s(A,E)],C=m[s(A,(E+1)%3)];if(w===C)continue;if(w>C){let R=w;w=C,C=R}let L=w*4194304+C;x.set(L,(x.get(L)||0)+1)}let g=0,p=0;for(let A of x.values())A===1?g++:A>2&&p++;let _=0;for(let A=0;A<i;A++)a[A]<1e-8&&_++;let S=new Int32Array(d.size);for(let A=0;A<S.length;A++)S[A]=A;let v=A=>{for(;S[A]!==A;)S[A]=S[S[A]],A=S[A];return A};for(let A=0;A<i;A++){let E=v(m[s(A,0)]),w=v(m[s(A,1)]),C=v(m[s(A,2)]);S[w]=E,S[v(C)]=v(E)}let b=new Set;for(let A=0;A<i;A++)b.add(v(m[s(A,0)]));let T=b.size,y=r<0;n.computeBoundingBox();let M={volume:u,area:o,triCount:i,triArea:a,triNormal:l,triCenter:c,openEdges:g,nonManifold:p,degenerate:_,shells:T,invertedNormals:y,box:n.boundingBox.clone(),thickness:null};return n.userData.printFacts=M,M}function W1(n,e,t=1500){if(e.thickness)return e.thickness;n.boundsTree||(n.boundsTree=new ds(n,{indirect:!0}));let i=n.boundsTree,s=e.triArea.length,r=new Float64Array(s),o=0;for(let x=0;x<s;x++)o+=e.triArea[x],r[x]=o;let a=new Yn,l=[],c=[],h=e.invertedNormals?-1:1,u=12345,f=()=>(u=u*1103515245+12345&2147483647)/2147483647,d=Math.min(t,s*4);for(let x=0;x<d;x++){let g=f()*o,p=0,_=s-1;for(;p<_;){let M=p+_>>1;r[M]<g?p=M+1:_=M}let S=p,v=e.triNormal[S*3],b=e.triNormal[S*3+1],T=e.triNormal[S*3+2];if(v===0&&b===0&&T===0)continue;a.direction.set(-v,-b,-T),a.origin.set(e.triCenter[S*3],e.triCenter[S*3+1],e.triCenter[S*3+2]).addScaledVector(a.direction,.001);let y=i.raycastFirst(a,hn);if(!(!y||y.distance<=.001)){if(y.face){let M=y.face.normal;if((M.x*v+M.y*b+M.z*T)*h>-.5)continue}l.push(y.distance),c.push({d:y.distance,t:S})}}l.sort((x,g)=>x-g);let m=x=>l.length?l[Math.min(l.length-1,Math.floor(l.length*x))]:null;return e.thickness={samples:l,points:c,p05:m(.05),p50:m(.5),min:l.length?l[0]:null},e.thickness}var $1=[{name:"wie im Modell (Z oben)",up:new D(0,0,1)},{name:"auf den Kopf gestellt",up:new D(0,0,-1)},{name:"auf die Vorderseite gelegt",up:new D(0,1,0)},{name:"auf die R\xFCckseite gelegt",up:new D(0,-1,0)},{name:"auf die linke Seite gelegt",up:new D(1,0,0)},{name:"auf die rechte Seite gelegt",up:new D(-1,0,0)}];function X1(n,e,t){let i=-Math.sin(Vn.degToRad(90-t)),s=1/0,r=n.triArea.length;for(let h=0;h<r;h++){let u=n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z;u<s&&(s=u)}let o=0,a=0,l=.05,c=new Uint8Array(r);for(let h=0;h<r;h++){let u=n.triNormal[h*3]*e.x+n.triNormal[h*3+1]*e.y+n.triNormal[h*3+2]*e.z;if(u>=i)continue;if(n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z-s<l&&u<-.99){a+=n.triArea[h];continue}o+=n.triArea[h],c[h]=1}return{over:o,bed:a,mask:c}}function K_(n,e){let t=[n.x,n.y,n.z],i=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];for(let s of i)if(t[s[0]]<=e[0]&&t[s[1]]<=e[1]&&t[s[2]]<=e[2])return!0;return!1}function dl(n,e,t,i=1.2){let s=n.volume*e.density/1e3;if(e.tech==="sla"||t>=100)return{grams:s,solid:s};let r=Math.min(n.volume,n.area*i),o=Math.max(0,n.volume-r);return{grams:(r+o*t/100)*e.density/1e3,solid:s}}function j_(n,e,t){let i=G1(n),s=W1(n,i),r=i.box.getSize(new D),o=[];K_(r,t.vol)||o.push({code:"BUILD_VOLUME",level:"bad",text:`Passt nicht in den Bauraum (${t.vol.join(" \xD7 ")} mm). Teilen oder anderen Drucker w\xE4hlen.`});let a=q1(i);for(let x of a)o.push(x);if(s.p05!==null){let x=s.samples.filter(g=>g<e.minWall).length/s.samples.length;s.p05<e.minWall*.5&&x>.02?o.push({code:"WALL_TOO_THIN",level:"bad",text:`Sehr d\xFCnne W\xE4nde (ca. ${nt(s.p05,2)} mm). F\xFCr ${e.name} mindestens ${nt(e.minWall,1)} mm.`}):x>.05&&o.push({code:"THIN_WALLS",level:"warn",text:`${Math.round(x*100)} % der W\xE4nde d\xFCnner als ${nt(e.minWall,1)} mm (d\xFCnnste ca. ${nt(s.p05,2)} mm).`})}let l=$1.map(x=>({...x,...X1(i,x.up,e.maxOverhang)})),c=l[0],h=l.reduce((x,g)=>g.over-g.bed*.2<x.over-x.bed*.2?g:x),u=c.over/i.area;u>.08?o.push({code:"OVERHANG_SUPPORT",level:e.tech==="sla"?"ok":"warn",text:`${Math.round(u*100)} % der Fl\xE4che \xFCberh\xE4ngen mehr als ${e.maxOverhang}\xB0 \u2013 St\xFCtzen n\xF6tig.`}):u>.01&&o.push({code:"OVERHANG_MINOR",level:"ok",text:`Kleine \xDCberh\xE4nge (${Math.round(u*100)} % der Fl\xE4che), evtl. St\xFCtzen an wenigen Stellen.`}),h!==c&&h.over<c.over*.6&&c.over/i.area>.02&&o.push({code:"ORIENTATION_TIP",level:"ok",text:`Tipp: ${h.name} braucht weniger St\xFCtzen (${Math.round(h.over/i.area*100)} % statt ${Math.round(u*100)} %).`});let f=c.bed/Math.max(r.x*r.y,1e-6);e.tech==="fdm"&&c.bed<20&&r.z>3*Math.sqrt(Math.max(c.bed,1))&&o.push({code:"SMALL_BED_CONTACT",level:"warn",text:`Wenig Auflagefl\xE4che auf dem Druckbett (${nt(c.bed,0)} mm\xB2) \u2013 Brim oder andere Ausrichtung verwenden.`});let d=Math.min(r.x,r.y);e.tech==="fdm"&&r.z>6*d&&r.z>40&&o.push({code:"TALL_THIN",level:"warn",text:"Hoch und schmal \u2013 kann beim Drucken wackeln. Liegend drucken oder Brim."});let m=o.some(x=>x.level==="bad")?"bad":o.some(x=>x.level==="warn")?"warn":"ok";return{dirs:l.map(x=>({name:x.name,up:[x.up.x,x.up.y,x.up.z],over:x.over,bed:x.bed})),facts:i,size:r,thickness:s,issues:o,level:m,overhangMask:c.mask,bedShare:f,geoOk:!a.some(x=>x.level!=="ok"),fits:K_(r,t.vol),overhangShare:u,bedContact:c.bed,bestOrientation:{name:h.name,up:[h.up.x,h.up.y,h.up.z],overhangShare:h.over/i.area}}}function nt(n,e=1){return n==null||!isFinite(n)?"\u2013":n.toFixed(e).replace(".",",")}function q1(n){let e=[],t=Math.max(n.triCount*1.5,1),i=n.openEdges/t,s=n.nonManifold/t,r=n.openEdges+n.nonManifold;return i>.01?e.push({code:"NOT_CLOSED",level:"bad",geo:!0,text:`Nicht geschlossen: ${n.openEdges} offene Kanten. Kein g\xFCltiger Volumenk\xF6rper \u2013 vor dem Druck reparieren.`}):i>.002&&e.push({code:"SMALL_GAPS",level:"warn",geo:!0,text:`Kleine L\xFCcken in der Oberfl\xE4che (${n.openEdges} offene Kanten). Slicer repariert das meist.`}),s>.002&&e.push({code:"NON_MANIFOLD",level:"warn",geo:!0,text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante).`}),n.invertedNormals&&e.push({code:"INVERTED_NORMALS",level:"warn",geo:!0,text:"Fl\xE4chen zeigen nach innen (Normalen invertiert)."}),e.length||e.push({code:"GEOMETRY_OK",level:"ok",geo:!0,text:r?`Geometrie geschlossen (${r} winzige Netz-N\xE4hte durch die Triangulierung, unkritisch).`:"Geometrie geschlossen und sauber."}),n.shells>1&&e.push({code:"MULTIPLE_SHELLS",level:"ok",geo:!0,text:`Besteht aus ${n.shells} getrennten K\xF6rpern.`}),e}function Y1(n,e){let t=new Yn(e.clone(),new D(.5773,.5774,.5775).normalize());return n.raycast(t,hn).length%2===1}function Q_(n,e,t,i=400){t.boundsTree||(t.boundsTree=new ds(t,{indirect:!0}));let s=e.triArea.length,r=new Float64Array(s),o=0;for(let d=0;d<s;d++)o+=e.triArea[d],r[d]=o;let a=777,l=0,c=0,h=()=>(a=a*1103515245+12345&2147483647)/2147483647,u=t.boundingBox,f=new D;for(let d=0;d<i;d++){let m=h()*o,x=0,g=s-1;for(;x<g;){let p=x+g>>1;r[p]<m?x=p+1:g=p}f.set(e.triCenter[x*3],e.triCenter[x*3+1],e.triCenter[x*3+2]).addScaledVector(new D(e.triNormal[x*3],e.triNormal[x*3+1],e.triNormal[x*3+2]),-.05),u.containsPoint(f)&&(c++,Y1(t.boundsTree,f)&&l++)}return{share:l/i,hits:l,tested:c}}function Su(n){if(n.userData.shapeMesh)return n.userData.shapeMesh;let e=n.attributes.position.array,t=n.index?n.index.array:null,i=t?t.length/3:e.length/9,s=(g,p)=>t?t[g*3+p]:g*3+p,r=new Map,o=e.length/3,a=new Int32Array(o),l=[];for(let g=0;g<o;g++){let p=Math.round(e[g*3]*1e3)+","+Math.round(e[g*3+1]*1e3)+","+Math.round(e[g*3+2]*1e3),_=r.get(p);_===void 0&&(_=r.size,r.set(p,_),l.push(e[g*3],e[g*3+1],e[g*3+2])),a[g]=_}let c=new Float64Array(l),h=new Int32Array(i*3),u=new Float64Array(i*3),f=new Float64Array(i*3),d=new Float64Array(i),m=0;for(let g=0;g<i;g++){let p=a[s(g,0)],_=a[s(g,1)],S=a[s(g,2)];h[g*3]=p,h[g*3+1]=_,h[g*3+2]=S;let v=c[p*3],b=c[p*3+1],T=c[p*3+2],y=c[_*3]-v,M=c[_*3+1]-b,A=c[_*3+2]-T,E=c[S*3]-v,w=c[S*3+1]-b,C=c[S*3+2]-T,L=M*C-A*w,R=A*E-y*C,F=y*w-M*E,B=Math.hypot(L,R,F);m+=v*(c[_*3+1]*c[S*3+2]-c[_*3+2]*c[S*3+1])-b*(c[_*3]*c[S*3+2]-c[_*3+2]*c[S*3])+T*(c[_*3]*c[S*3+1]-c[_*3+1]*c[S*3]),d[g]=B/2,B>0&&(L/=B,R/=B,F/=B),u[g*3]=L,u[g*3+1]=R,u[g*3+2]=F,f[g*3]=v+(y+E)/3,f[g*3+1]=b+(M+w)/3,f[g*3+2]=T+(A+C)/3}if(m<0)for(let g=0;g<u.length;g++)u[g]=-u[g];let x={nt:i,P:c,tri:h,nrm:u,cen:f,area:d,flipped:m<0};return n.userData.shapeMesh=x,x}function Mu(n,e){let t=new Int32Array(n.nt).fill(-1),i=[];e&&e.length&&e.forEach((s,r)=>{let o=[];for(let a=s.first;a<=s.last&&a<n.nt;a++)o.push(a),t[a]=r;i.push({index:r,tris:o})});for(let s of i)Object.assign(s,Z1(n,s.tris));return{faces:i,of:t,brep:i.length>0}}function Z1(n,e){let t=0,i=[0,0,0],s=[0,0,0],r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let c of e){let h=n.area[c];t+=h;for(let u=0;u<3;u++)i[u]+=n.cen[c*3+u]*h,s[u]+=n.nrm[c*3+u]*h;for(let u=0;u<3;u++){let f=n.tri[c*3+u];for(let d=0;d<3;d++){let m=n.P[f*3+d];m<r[d]&&(r[d]=m),m>o[d]&&(o[d]=m)}}}if(t>0)for(let c=0;c<3;c++)i[c]/=t;let a=Math.hypot(s[0],s[1],s[2])||1;for(let c=0;c<3;c++)s[c]/=a;let l=1;for(let c of e)l=Math.min(l,n.nrm[c*3]*s[0]+n.nrm[c*3+1]*s[1]+n.nrm[c*3+2]*s[2]);return{area:t,center:i,normal:s,planar:e.length>0&&l>.9995,min:r,max:o}}function K1(n){let e=[[n[0],n[1],n[2]],[n[1],n[3],n[4]],[n[2],n[4],n[5]]],t=[[1,0,0],[0,1,0],[0,0,1]];for(let i=0;i<30;i++){let s=0,r=1,o=Math.abs(e[0][1]);if(Math.abs(e[0][2])>o&&(s=0,r=2,o=Math.abs(e[0][2])),Math.abs(e[1][2])>o&&(s=1,r=2,o=Math.abs(e[1][2])),o<1e-14)break;let a=(e[r][r]-e[s][s])/(2*e[s][r]),l=Math.sign(a||1)/(Math.abs(a)+Math.sqrt(a*a+1)),c=1/Math.sqrt(l*l+1),h=l*c;for(let u=0;u<3;u++){let f=e[u][s],d=e[u][r];e[u][s]=c*f-h*d,e[u][r]=h*f+c*d}for(let u=0;u<3;u++){let f=e[s][u],d=e[r][u];e[s][u]=c*f-h*d,e[r][u]=h*f+c*d}for(let u=0;u<3;u++){let f=t[u][s],d=t[u][r];t[u][s]=c*f-h*d,t[u][r]=h*f+c*d}}return[0,1,2].map(i=>({val:e[i][i],vec:[t[0][i],t[1][i],t[2][i]]})).sort((i,s)=>i.val-s.val)}function J1(n,e){let t=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),i=t(n);return Math.abs(i)<1e-12?null:[0,1,2].map(s=>t(n.map((r,o)=>r.map((a,l)=>l===s?e[o]:a)))/i)}var pl=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],ex=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],tx=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function j1(n){let e=tx(n),t=Math.abs(e[0])>=Math.abs(e[1])&&Math.abs(e[0])>=Math.abs(e[2])?0:Math.abs(e[1])>=Math.abs(e[2])?1:2;e[t]<0&&(e=e.map(o=>-o));let i=Math.abs(e[2])<.9?[0,0,1]:[1,0,0],s=tx(ex(i,e)),r=ex(e,s);return{a:e,u:s,v:r}}function nx(n,e){if(e.length<4)return null;let t=[0,0,0,0,0,0],i=0;for(let E of e){let w=n.area[E],C=n.nrm[E*3],L=n.nrm[E*3+1],R=n.nrm[E*3+2];t[0]+=w*C*C,t[1]+=w*C*L,t[2]+=w*C*R,t[3]+=w*L*L,t[4]+=w*L*R,t[5]+=w*R*R,i+=w}if(i<=0)return null;let s=K1(t.map(E=>E/i));if(s[0].val>.003||s[1].val<.02)return null;let r=j1(s[0].vec),o=0,a=0,l=0,c=0,h=0,u=0,f=0,d=0,m=0,x=[];for(let E of e){let w=n.area[E],C=[n.cen[E*3],n.cen[E*3+1],n.cen[E*3+2]],L=[n.nrm[E*3],n.nrm[E*3+1],n.nrm[E*3+2]],R=pl(C,r.u),F=pl(C,r.v),B=pl(L,r.u),z=pl(L,r.v);x.push([R,F,B,z,pl(C,r.a),w]),o+=w,c+=w,l+=w*B,h+=w*z,u+=w*(B*B+z*z),f+=w*R,d+=w*F,m+=w*(R*B+F*z)}let g=J1([[o,0,l],[0,c,h],[l,h,u]],[f,d,m]);if(!g)return null;let[p,_]=g,S=0,v=0;for(let[E,w,C,L,,R]of x)S+=R*((E-p)*C+(w-_)*L),v+=R;S/=v;let b=Math.abs(S);if(b<.05||b>1e4)return null;let T=0,y=1/0,M=-1/0,A=[];for(let[E,w,C,L,R]of x){T=Math.max(T,Math.abs(Math.hypot(E-p,w-_)-b));let F=Math.atan2(L,C);A.push(F),y=Math.min(y,R),M=Math.max(M,R)}return T>.06*b+.02?null:{axis:r.a,frame:r,q:[p,_],radius:S,angles:A,axial:[y,M]}}function ix(n){if(n.length<2)return 360;let e=n.slice().sort((i,s)=>i-s),t=e[0]+2*Math.PI-e[e.length-1];for(let i=1;i<e.length;i++)t=Math.max(t,e[i]-e[i-1]);return t*180/Math.PI}function sx(n){let e=n.frame,t=(n.axial[0]+n.axial[1])/2;return[0,1,2].map(i=>e.u[i]*n.q[0]+e.v[i]*n.q[1]+e.a[i]*t)}function bu(n,e,t,i=!1){let s=new Map;for(let r=0;r<n.nt;r++)for(let o=0;o<3;o++){let a=n.tri[r*3+o],l=n.tri[r*3+(o+1)%3];if(a===l)continue;if(a>l){let u=a;a=l,l=u}let c=a*67108864+l,h=s.get(c);h===void 0?s.set(c,r):h>=0&&((i||e[h]!==e[r])&&t(h,r,a,l),s.set(c,-1))}}function wu(n,e,t,i,s){let r=-1;for(let a=0;a<3;a++){let l=n.tri[t*3+a];l!==i&&l!==s&&(r=l)}return r<0?!1:(n.P[r*3]-n.P[i*3])*n.nrm[e*3]+(n.P[r*3+1]-n.P[i*3+1])*n.nrm[e*3+1]+(n.P[r*3+2]-n.P[i*3+2])*n.nrm[e*3+2]>1e-6}function Eu(n,e,t){let i=new Map;for(let s of e)for(let r=0;r<3;r++){let o=n.tri[s*3+r],a=n.tri[s*3+(r+1)%3];if(o>a){let c=o;o=a,a=c}let l=o*67108864+a;i.set(l,(i.get(l)||0)+1)}for(let[s,r]of i){if(r!==1)continue;let o=Math.floor(s/67108864),a=s%67108864;t.push(n.P[o*3],n.P[o*3+1],n.P[o*3+2],n.P[a*3],n.P[a*3+1],n.P[a*3+2])}return t}var Ei=(n,e=2)=>n==null||!isFinite(n)?null:+(+n).toFixed(e),Xi=(n,e=2)=>n.map(t=>Ei(t,e));var Ar={loose:{name:"Locker \u2013 PLA (Bambu A1)",teardrop:5,lineWall:.45,minHole:2,minPin:1.8,fitMin:.2,fitMax:.3,cornerLen:3},strict:{name:"Streng \u2013 PETG (Prusa XL)",teardrop:3,lineWall:.45,minHole:2,minPin:1.8,fitMin:.25,fitMax:.4,cornerLen:3}},rx=[["teardrop","Waagrechtes Loch: Tropfenform ab \xD8","mm",.5],["minHole","Kleinste Bohrung \xD8","mm",.1],["minPin","D\xFCnnster Stift \xD8","mm",.1],["lineWall","Wand d\xFCnner als eine Linie unter","mm",.05],["fitMin","Spiel an F\xFCgestellen mindestens","mm",.05],["fitMax","Spiel an F\xFCgestellen h\xF6chstens","mm",.05],["cornerLen","Scharfe Innenecke melden ab L\xE4nge","mm",1]];var ps=(n,e=1)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",",");function Q1(n,e){let t=[];for(let s of e){if(s.planar||s.tris.length<4)continue;let r=nx(n,s.tris);r&&t.push({...r,faces:[s.index],tris:s.tris.slice()})}let i=[];for(let s of t){let r=Math.abs(s.radius),o=i.find(a=>Math.sign(a.radius)===Math.sign(s.radius)&&Math.abs(a.axis[0]*s.axis[0]+a.axis[1]*s.axis[1]+a.axis[2]*s.axis[2])>.999&&Math.abs(Math.abs(a.radius)-r)<.03*r+.01&&Math.hypot(a.q[0]-s.q[0],a.q[1]-s.q[1])<.03*r+.02&&s.axial[0]<a.axial[1]+.1&&a.axial[0]<s.axial[1]+.1);if(!o){i.push({...s,angles:s.angles.slice()});continue}o.angles.push(...s.angles),o.faces.push(...s.faces),o.tris.push(...s.tris),o.axial=[Math.min(o.axial[0],s.axial[0]),Math.max(o.axial[1],s.axial[1])]}return i}function ox(n,e,t,i){let s=Su(n),{faces:r,of:o,brep:a}=Mu(s,e),l=[],c=[],h=(f,d,m)=>{let x=c.length;d&&Eu(s,d,c),m&&c.push(...m),l.push({...f,_seg:[x,c.length]})};if(a)for(let f of Q1(s,r)){if(ix(f.angles)>50)continue;let d=2*Math.abs(f.radius),m=Math.abs(f.axis[2])<.17,x={faces:f.faces,center_mm:Xi(sx(f)),axis:Xi(f.axis,3),diameter_mm:Ei(d),length_mm:Ei(f.axial[1]-f.axial[0],1)};f.radius<0?d<i.minHole?h({rule:"SMALL_HOLE",level:"warn",...x,target_mm:i.minHole,text:`Bohrung \xD8 ${ps(d,2)} mm kleiner als \xD8 ${ps(i.minHole)} mm \u2013 w\xE4chst beim Druck zu. Vergr\xF6\xDFern oder sp\xE4ter aufbohren.`},f.tris):m&&d>=i.teardrop&&h({rule:"TEARDROP_HOLE",level:"warn",...x,target_mm:i.teardrop,text:`Waagrechtes rundes Loch \xD8 ${ps(d,1)} mm (ab \xD8 ${ps(i.teardrop)} mm) \u2013 Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, sonst St\xFCtzen im Loch.`},f.tris):d<i.minPin&&h({rule:"THIN_PIN",level:"warn",...x,target_mm:i.minPin,text:`Stift \xD8 ${ps(d,2)} mm d\xFCnner als \xD8 ${ps(i.minPin)} mm \u2013 bricht leicht. Verst\xE4rken.`},f.tris)}if(t&&t.points){let f=new Map;for(let d of t.points){if(d.d>=i.lineWall||d.d<.005)continue;let m=a&&o[d.t]>=0?o[d.t]:"c"+d.t,x=f.get(m)||{n:0,min:1/0,t:d.t};x.n++,d.d<x.min&&(x.min=d.d,x.t=d.t),f.set(m,x)}for(let[d,m]of f){if(m.n<2)continue;let x=typeof d=="number"?r[d]:null;h({rule:"WALL_BELOW_LINE",level:"bad",faces:x?[x.index]:[],center_mm:Xi([s.cen[m.t*3],s.cen[m.t*3+1],s.cen[m.t*3+2]]),measured_mm:Ei(m.min),target_mm:.9,samples:m.n,text:`Wand ca. ${ps(m.min,2)} mm \u2013 d\xFCnner als eine Linie (${ps(i.lineWall,2)} mm), der Slicer l\xE4sst sie weg. Auf \u2265 0,9 mm verst\xE4rken.`},x?x.tris:[m.t])}}if(a){let f=new Map;bu(s,o,(m,x,g,p)=>{let _=r[o[m]],S=r[o[x]];if(!_||!S||!_.planar||!S.planar)return;let v=s.nrm[m*3]*s.nrm[x*3]+s.nrm[m*3+1]*s.nrm[x*3+1]+s.nrm[m*3+2]*s.nrm[x*3+2];if(v>.5||!wu(s,m,x,g,p))return;let b=Math.min(_.index,S.index)+"-"+Math.max(_.index,S.index),T=f.get(b)||{len:0,faces:[_.index,S.index],lines:[],ang:Math.acos(Math.max(-1,Math.min(1,v)))},y=Math.hypot(s.P[g*3]-s.P[p*3],s.P[g*3+1]-s.P[p*3+1],s.P[g*3+2]-s.P[p*3+2]);T.len+=y,T.lines.push(s.P[g*3],s.P[g*3+1],s.P[g*3+2],s.P[p*3],s.P[p*3+1],s.P[p*3+2]),f.set(b,T)});let d=[...f.values()].filter(m=>m.len>=i.cornerLen).sort((m,x)=>x.len-m.len);for(let m of d.slice(0,5)){let x=m.lines,g=x.length/3,p=[0,0,0];for(let _=0;_<x.length;_+=3)p[0]+=x[_]/g,p[1]+=x[_+1]/g,p[2]+=x[_+2]/g;h({rule:"SHARP_INNER_CORNER",level:"ok",faces:m.faces,center_mm:Xi(p),length_mm:Ei(m.len,1),inner_angle_deg:Math.round(180-m.ang*180/Math.PI),target_radius_mm:[.5,1],text:`Scharfe Innenecke (${ps(m.len,0)} mm lang, ${Math.round(180-m.ang*180/Math.PI)}\xB0) \u2013 falls tragend, Radius 0,5\u20131 mm.`},null,x)}d.length>5&&l.push({rule:"SHARP_INNER_CORNER",level:"ok",faces:[],more:d.length-5,text:`\u2026 und ${d.length-5} weitere scharfe Innenecken.`})}let u=l.some(f=>f.level==="bad")?"bad":l.some(f=>f.level==="warn")?"warn":"ok";return{findings:l,level:u,brep:a,seg:new Float32Array(c)}}function ax(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var Pp={ridgeWidth:.03,ridgeAngle:45,stepMax:.3,stepMin:5e-4,minArea:1};var ml=(n,e=2)=>n==null||!isFinite(n)?"\u2013":(+n).toFixed(e).replace(".",","),eA=(n,e,t)=>n.min[0]-t<=e.max[0]&&e.min[0]-t<=n.max[0]&&n.min[1]-t<=e.max[1]&&e.min[1]-t<=n.max[1]&&n.min[2]-t<=e.max[2]&&e.min[2]-t<=n.max[2];function lx(n,e,t={}){let i={...Pp,...t},s=Su(n),{faces:r,of:o,brep:a}=Mu(s,e),l=[],c=[],h=(p,_,S)=>{let v=c.length;_&&Eu(s,_,c),S&&c.push(...S),l.push({...p,_seg:[v,c.length]})};if(!a)return{findings:[],level:"ok",brep:!1,seg:new Float32Array(0)};for(let p of r){let _=Math.hypot(p.max[0]-p.min[0],p.max[1]-p.min[1],p.max[2]-p.min[2]);if(_<.3||p.area<=0)continue;let S=p.area/_;S>=i.ridgeWidth||h({kind:"THIN_RIDGE",sub:"sliver_face",level:"warn",faces:[p.index],center_mm:Xi(p.center),length_mm:Ei(_,1),width_mm:Ei(S,3),text:`Schmaler Fl\xE4chenstreifen ${ml(S,3)} \xD7 ${ml(_,1)} mm \u2013 Grat oder Rest einer Schnittkante.`},p.tris)}let u=Math.cos(Math.PI-i.ridgeAngle*Math.PI/180),f=new Map;bu(s,o,(p,_,S,v)=>{let b=s.nrm[p*3]*s.nrm[_*3]+s.nrm[p*3+1]*s.nrm[_*3+1]+s.nrm[p*3+2]*s.nrm[_*3+2];if(b>u||wu(s,p,_,S,v))return;let T=o[p],y=o[_],M=Math.min(T,y)+"-"+Math.max(T,y),A=f.get(M)||{len:0,faces:[T,y],lines:[],c:b};A.len+=Math.hypot(s.P[S*3]-s.P[v*3],s.P[S*3+1]-s.P[v*3+1],s.P[S*3+2]-s.P[v*3+2]),A.c=Math.min(A.c,b),A.lines.push(s.P[S*3],s.P[S*3+1],s.P[S*3+2],s.P[v*3],s.P[v*3+1],s.P[v*3+2]),f.set(M,A)});for(let p of[...f.values()].filter(_=>_.len>=.3).sort((_,S)=>S.len-_.len).slice(0,15)){let _=p.lines,S=_.length/3,v=[0,0,0];for(let T=0;T<_.length;T+=3)v[0]+=_[T]/S,v[1]+=_[T+1]/S,v[2]+=_[T+2]/S;let b=Math.round(180-Math.acos(Math.max(-1,p.c))*180/Math.PI);h({kind:"THIN_RIDGE",sub:"knife_edge",level:"warn",faces:p.faces,center_mm:Xi(v),length_mm:Ei(p.len,1),inner_angle_deg:b,text:`Spitzer Grat (${b}\xB0 Innenwinkel, ${ml(p.len,1)} mm lang) \u2013 druckt ausgefranst, bricht leicht.`},null,_)}let d=r.filter(p=>p.planar&&p.area>=i.minArea),m=new Map;for(let p of d){let _=p.normal.map(S=>Math.round(S*50)).join(",");m.has(_)||m.set(_,[]),m.get(_).push(p)}let x=[];for(let p of m.values())for(let _=0;_<p.length;_++)for(let S=_+1;S<p.length;S++){let v=p[_],b=p[S];if(v.normal[0]*b.normal[0]+v.normal[1]*b.normal[1]+v.normal[2]*b.normal[2]<.99995)continue;let y=Math.abs((b.center[0]-v.center[0])*v.normal[0]+(b.center[1]-v.center[1])*v.normal[1]+(b.center[2]-v.center[2])*v.normal[2]);y<i.stepMin||y>i.stepMax||eA(v,b,y+.05)&&x.push({A:v,B:b,off:y})}x.sort((p,_)=>p.off-_.off);for(let p of x.slice(0,15)){let _=p.A.area<p.B.area?p.A:p.B,S=p.off<.01;h({kind:"MINI_STEP",sub:S?"offset_seam":"mini_step",level:"warn",faces:[p.A.index,p.B.index],center_mm:Xi(_.center),normal:Xi(p.A.normal,3),offset_mm:Ei(p.off,4),text:S?`Versetzte Naht in einer Wand (${ml(p.off*1e3,0)} \xB5m Versatz) \u2013 Fl\xE4chen sollten b\xFCndig sein.`:`Mini-Stufe in einer Wand (${ml(p.off,3)} mm) \u2013 druckt als sichtbare Kante, meist ungewollt.`},_.tris)}x.length>15&&l.push({kind:"MINI_STEP",level:"warn",faces:[],more:x.length-15,text:`\u2026 und ${x.length-15} weitere Mini-Stufen.`});let g=l.length?"warn":"ok";return{findings:l,level:g,brep:!0,seg:new Float32Array(c)}}function cx(n){return n.findings.map(({_seg:e,faces:t,...i})=>({...i,brep_face_index:t&&t.length?t.length===1?t[0]:t:null}))}var Ru=[["weld","Punkte verschwei\xDFen","F\xFCgt doppelte Punkte an Fl\xE4chenn\xE4hten zusammen."],["degenerate","Entartete Dreiecke entfernen","Dreiecke ohne Fl\xE4che (Nadeln, Doppelpunkte)."],["duplicates","Doppelte und innere Fl\xE4chen entfernen","Gleiche Dreiecke doppelt, oder als Innenwand gegeneinander."],["orient","Normalen einheitlich nach au\xDFen","Dreht falsch herum liegende Dreiecke um."],["holes","L\xF6cher schlie\xDFen","F\xFCllt offene R\xE4nder glatt, passend zur W\xF6lbung der Umgebung. Die R\xE4nder selbst bleiben scharf."],["slivers","Splitter entfernen","L\xF6scht winzige lose Teilk\xF6rper (Bruchst\xFCcke)."]];function Pr(n,e){let t=n.attributes.position,i=n.index?n.index.array:null,s=i?i.length/3:t.count/3,r=1/e,o=new Map,a=[],l=new Int32Array(t.count);for(let h=0;h<t.count;h++){let u=t.getX(h),f=t.getY(h),d=t.getZ(h),m=Math.round(u*r),x=Math.round(f*r),g=Math.round(d*r),p=-1;for(let _=-1;_<=1&&p<0;_++)for(let S=-1;S<=1&&p<0;S++)for(let v=-1;v<=1&&p<0;v++){let b=o.get(m+_+","+(x+S)+","+(g+v));if(b!==void 0){let T=b*3;Math.abs(a[T]-u)<=e&&Math.abs(a[T+1]-f)<=e&&Math.abs(a[T+2]-d)<=e&&(p=b)}}p<0&&(p=a.length/3,a.push(u,f,d),o.set(m+","+x+","+g,p)),l[h]=p}let c=new Int32Array(s*3);for(let h=0;h<s*3;h++)c[h]=l[i?i[h]:h];return{verts:new Float64Array(a),tris:c,before:t.count}}function tA(n){let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length:e.count,s=new Float64Array(e.count*3);for(let o=0;o<e.count;o++)s[o*3]=e.getX(o),s[o*3+1]=e.getY(o),s[o*3+2]=e.getZ(o);let r=new Int32Array(i);for(let o=0;o<i;o++)r[o]=t?t[o]:o;return{verts:s,tris:r}}function Cu(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3,o=t[s]-t[i],a=t[s+1]-t[i+1],l=t[s+2]-t[i+2],c=t[r]-t[i],h=t[r+1]-t[i+1],u=t[r+2]-t[i+2],f=a*u-l*h,d=l*c-o*u,m=o*h-a*c;return Math.sqrt(f*f+d*d+m*m)/2}function gl(n,e){let t=[],i=[],s=0;for(let r=0;r<n.tris.length/3;r++)e(r)?(t.push(n.tris[r*3],n.tris[r*3+1],n.tris[r*3+2]),n.fid&&i.push(n.fid[r])):s++;return n.tris=Int32Array.from(t),n.fid&&(n.fid=Int32Array.from(i)),s}var _l=(n,e)=>n<e?n*67108864+e:e*67108864+n;function ux(n){let e=n.tris.length/3,t=new Map,i=new Map;for(let a=0;a<e;a++)for(let l=0;l<3;l++){let c=n.tris[a*3+l],h=n.tris[a*3+(l+1)%3];if(c===h)continue;let u=_l(c,h);t.set(u,(t.get(u)||0)+1);let f=c*67108864+h;i.set(f,(i.get(f)||0)+1)}let s=0,r=0,o=0;for(let[a,l]of t)if(l===1)s++;else if(l>2)r++;else{let c=Math.floor(a/67108864),h=a%67108864;((i.get(c*67108864+h)||0)===2||(i.get(h*67108864+c)||0)===2)&&o++}return{open:s,nonManifold:r,flipped:o,und:t}}function nA(n){let e=n.verts.length/3,t=n.tris.length/3,i=new Int32Array(e);for(let a=0;a<e;a++)i[a]=a;let s=a=>{for(;i[a]!==a;)i[a]=i[i[a]],a=i[a];return a};for(let a=0;a<t;a++){let l=s(n.tris[a*3]),c=s(n.tris[a*3+1]),h=s(n.tris[a*3+2]);i[c]=l,i[s(h)]=s(l)}let r=new Int32Array(t),o=new Map;for(let a=0;a<t;a++){let l=s(n.tris[a*3]);o.has(l)||o.set(l,o.size),r[a]=o.get(l)}return{comp:r,count:o.size}}function fx(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3;return t[i]*(t[s+1]*t[r+2]-t[s+2]*t[r+1])-t[i+1]*(t[s]*t[r+2]-t[s+2]*t[r])+t[i+2]*(t[s]*t[r+1]-t[s+1]*t[r])}function Ip(n){let{comp:e,count:t}=nA(n),i=Array.from({length:t},()=>({tris:0,vol6:0,min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),s=n.verts;for(let r=0;r<n.tris.length/3;r++){let o=i[e[r]];o.tris++,o.vol6+=fx(n,r);for(let a=0;a<3;a++){let l=n.tris[r*3+a]*3;for(let c=0;c<3;c++)s[l+c]<o.min[c]&&(o.min[c]=s[l+c]),s[l+c]>o.max[c]&&(o.max[c]=s[l+c])}}for(let r of i)r.diag=Math.hypot(r.max[0]-r.min[0],r.max[1]-r.min[1],r.max[2]-r.min[2]);return{comp:e,st:i}}function Lp(n){let e=n.tris.length/3,t=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3],h=_l(l,c);t.set(h,(t.get(h)||0)+1)}let i=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3];l===c||t.get(_l(l,c))!==1||(i.has(c)||i.set(c,[]),i.get(c).push(l))}let s=[],r=0;for(let o of[...i.keys()])for(;i.has(o)&&i.get(o).length;){let a=[o],l=o,c=!1;for(let h=0;h<1e5;h++){let u=i.get(l);if(!u||!u.length)break;let f=u.pop();if(u.length||i.delete(l),f===o){c=!0;break}a.push(f),l=f}c&&a.length>=3?s.push(a):r++}return{loops:s,complex:r}}function gs(n,e={}){let t=e.tol||.001,i=tA(n),s=Pr(n,t),r=s.tris.length/3,o=0,a=1e-6;for(let _=0;_<r;_++){let S=s.tris[_*3],v=s.tris[_*3+1],b=s.tris[_*3+2];(S===v||v===b||S===b||Cu(s,_)<a)&&o++}gl(s,_=>{let S=s.tris[_*3],v=s.tris[_*3+1],b=s.tris[_*3+2];return S!==v&&v!==b&&S!==b&&Cu(s,_)>=a});let l=new Set,c=0;for(let _=0;_<s.tris.length/3;_++){let S=[s.tris[_*3],s.tris[_*3+1],s.tris[_*3+2]].sort((v,b)=>v-b).join(",");l.has(S)?c++:l.add(S)}let h=ux(s),{st:u}=Ip(s),f=Math.max(...u.map(_=>Math.abs(_.vol6)),0),d=u.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<f*1e-4).length,m=u.filter(_=>_.vol6<0&&_.tris>=4).length,x=0;for(let _ of u)x+=_.vol6;let g=Lp(s),p={tris:r,vertsRaw:i.verts.length/3,verts:s.verts.length/3,seamPoints:i.verts.length/3-s.verts.length/3,openEdges:h.open,nonManifold:h.nonManifold,flippedEdges:h.flipped,degenerate:o,duplicates:c,shells:u.length,slivers:d,invertedShells:m,holes:g.loops.length,complexHoles:g.complex,volume:Math.abs(x)/6,selfIntersections:null};if(e.collectEdges){let _=[];for(let[S,v]of h.und){if(v===2)continue;let b=Math.floor(S/67108864),T=S%67108864;if(_.push(s.verts[b*3],s.verts[b*3+1],s.verts[b*3+2],s.verts[T*3],s.verts[T*3+1],s.verts[T*3+2]),_.length>6e5)break}p.markSegments=new Float32Array(_)}return e.selfIntersect&&(p.selfIntersections=r<=(e.maxSelfTris||4e5)?sA(s):-1),p.issues=iA(p),p.level=p.issues.some(_=>_.level==="bad")?"bad":p.issues.some(_=>_.level==="warn")?"warn":"ok",p}function iA(n){let e=[];return n.openEdges&&e.push({level:n.openEdges>.002*n.tris*1.5?"bad":"warn",code:"OPEN_EDGES",text:`${n.openEdges} offene Kanten in ${n.holes} Loch/L\xF6chern \u2013 nicht wasserdicht`}),n.nonManifold&&e.push({level:"warn",code:"NON_MANIFOLD",text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante)`}),n.flippedEdges&&e.push({level:"warn",code:"FLIPPED",text:`${n.flippedEdges} Kanten mit falsch herum liegenden Nachbardreiecken`}),n.invertedShells&&e.push({level:"warn",code:"INVERTED",text:`${n.invertedShells} K\xF6rper mit nach innen zeigenden Normalen`}),n.degenerate&&e.push({level:"info",code:"DEGENERATE",text:`${n.degenerate} entartete Dreiecke ohne Fl\xE4che (st\xF6ren den Druck nicht, werden beim Reparieren entfernt)`}),n.duplicates&&e.push({level:"warn",code:"DUPLICATES",text:`${n.duplicates} doppelte Dreiecke`}),n.slivers&&e.push({level:"warn",code:"SLIVERS",text:`${n.slivers} winzige lose Splitter`}),n.selfIntersections>0&&e.push({level:"warn",code:"SELF_INTERSECT",text:`${n.selfIntersections} sich schneidende Dreieckspaare (Selbst\xFCberschneidung oder \xFCberlappende K\xF6rper)`}),n.selfIntersections===-1&&e.push({level:"info",code:"SELF_SKIPPED",text:"Selbst\xFCberschneidung nicht gepr\xFCft (Netz zu gro\xDF)"}),n.shells>1&&e.push({level:"info",code:"SHELLS",text:`${n.shells} getrennte K\xF6rper im Objekt`}),n.seamPoints>0&&e.push({level:"info",code:"SEAMS",text:`${n.seamPoints} doppelte Punkte an Fl\xE4chenn\xE4hten (normal bei STEP, werden verschwei\xDFt)`}),e.some(t=>t.level!=="info")||e.unshift({level:"ok",code:"OK",text:"Wasserdicht, mannigfaltig und richtig ausgerichtet"}),e}function sA(n){let e=Dp(n),t=new ds(e,{maxLeafSize:8}),i=e.index.array,s=0,r=(a,l)=>{for(let c=0;c<3;c++)for(let h=0;h<3;h++)if(i[a*3+c]===i[l*3+h])return!0;return!1},o=new gn;return t.bvhcast(t,new ke,{intersectsTriangles(a,l,c,h){return c>=h||r(c,h)?!1:(a.intersectsTriangle(l,o)&&o.distance()>1e-4&&s++,s>1e5)}}),e.dispose(),s}function xl(n,e,t={}){let i=t.tol||.01,s=[],r=(l,c)=>s.push({cmd:l,res:c}),o;if(e.weld?(o=Pr(n,i),r(`weld(toleranz = ${i} mm)`,`${o.before} \u2192 ${o.verts.length/3} Punkte`)):o=Pr(n,1e-6),o.fid=dx(t.brepFaces,o.tris.length/3),e.degenerate){let l=gl(o,c=>{let h=o.tris[c*3],u=o.tris[c*3+1],f=o.tris[c*3+2];return h!==u&&u!==f&&h!==f&&Cu(o,c)>=1e-6});r("remove_degenerate(min_fl\xE4che = 1e-6 mm\xB2)",`${l} Dreiecke entfernt`)}if(e.duplicates){let l=new Map;for(let f=0;f<o.tris.length/3;f++){let d=[o.tris[f*3],o.tris[f*3+1],o.tris[f*3+2]].sort((m,x)=>m-x).join(",");l.has(d)||l.set(d,[]),l.get(d).push(f)}let c=new Set,h=0,u=0;for(let f of l.values()){if(f.length<2)continue;let d=_=>{let S=o.tris[_*3],v=o.tris[_*3+1],b=o.tris[_*3+2],T=Math.min(S,v,b);return T===S?v<b:T===v?b<S:S<v},m=f.filter(d),x=f.filter(_=>!d(_)),g=Math.min(m.length,x.length);for(let _=0;_<g;_++)c.add(m[_]),c.add(x[_]),u+=2;let p=m.length>g?m.slice(g):x.slice(g);for(let _=1;_<p.length;_++)c.add(p[_]),h++}gl(o,f=>!c.has(f)),r("remove_duplicates()",`${h} doppelte, ${u} Innenwand-Dreiecke entfernt`)}if(e.slivers){let{comp:l,st:c}=Ip(o),h=Math.max(...c.map(d=>Math.abs(d.vol6)),0),u=c.map(d=>d.tris<4||d.diag<.2||Math.abs(d.vol6)<h*1e-4),f=gl(o,d=>!u[l[d]]);r("remove_slivers(min_gr\xF6\xDFe = 0.2 mm)",`${u.filter(Boolean).length} Splitter (${f} Dreiecke) entfernt`)}if(e.holes){let{loops:l,complex:c}=Lp(o),h=t.maxHole||2e3,u=0,f=0,d=0,m=Array.from(o.verts),x=Array.from(o.tris),g=new Set;for(let v of l)for(let b of v)g.add(b);let p=new Map,_=new Map;for(let v=0;v<o.tris.length/3;v++)for(let b=0;b<3;b++){let T=o.tris[v*3+b];if(!g.has(T))continue;p.has(T)||(p.set(T,new Set),_.set(T,[])),p.get(T).add(o.tris[v*3+(b+1)%3]),p.get(T).add(o.tris[v*3+(b+2)%3]);let y=o.tris[v*3]*3,M=o.tris[v*3+1]*3,A=o.tris[v*3+2]*3,E=o.verts,w=E[M]-E[y],C=E[M+1]-E[y+1],L=E[M+2]-E[y+2],R=E[A]-E[y],F=E[A+1]-E[y+1],B=E[A+2]-E[y+2],z=C*B-L*F,J=L*R-w*B,G=w*F-C*R,Y=Math.hypot(z,J,G);Y>0&&_.get(T).push([z/Y,J/Y,G/Y])}let S=o.fid?Array.from(o.fid):null;for(let v of l){if(v.length>h){d++;continue}let b=rA(v,m,{rimNb:p,rimN:_});for(let T of b)x.push(T);if(S)for(let T=0;T<b.length/3;T++)S.push(-1);f+=b.length/3,u++}o.verts=Float64Array.from(m),o.tris=Int32Array.from(x),S&&(o.fid=Int32Array.from(S)),r(`fill_holes(max_kanten = ${h})`,`${u} L\xF6cher mit ${f} Dreiecken geschlossen${d?`, ${d} zu gro\xDF`:""}${c?`, ${c} verzweigte R\xE4nder \xFCbersprungen`:""}`)}if(e.orient){let l=oA(o);r("orient_normals(nach_au\xDFen)",`${l.flipped} Dreiecke umgedreht, ${l.shellsFlipped} K\xF6rper gewendet`)}return{geometry:aA(o),log:s}}function rA(n,e,t={}){let i=n.length;if(i===3)return[n[0],n[1],n[2]];let s=n.map(M=>[e[M*3],e[M*3+1],e[M*3+2]]),r=0,o=0,a=0,l=0,c=0,h=0;for(let M=0;M<i;M++){let A=s[M],E=s[(M+1)%i];r+=(A[1]-E[1])*(A[2]+E[2]),o+=(A[2]-E[2])*(A[0]+E[0]),a+=(A[0]-E[0])*(A[1]+E[1]),l+=A[0],c+=A[1],h+=A[2]}l/=i,c/=i,h/=i;let u=Math.hypot(r,o,a),f=()=>{let M=0,A=0;for(let B=0;B<i;B++){let z=s[B],J=s[(B+1)%i];M+=Math.hypot(z[0]-J[0],z[1]-J[1],z[2]-J[2]),A+=Math.hypot(z[0]-l,z[1]-c,z[2]-h)}M/=i,A/=i;let E=Math.max(1,Math.min(12,Math.round(A/Math.max(M,1e-9)))),w=e.length/3,C=[n];for(let B=1;B<E;B++){let z=B/E,J=[];for(let G=0;G<i;G++)J.push(e.length/3),e.push(s[G][0]+(l-s[G][0])*z,s[G][1]+(c-s[G][1])*z,s[G][2]+(h-s[G][2])*z);C.push(J)}let L=e.length/3;e.push(l,c,h);let R=[];for(let B=0;B<E-1;B++){let z=C[B],J=C[B+1];for(let G=0;G<i;G++){let Y=(G+1)%i;R.push(z[G],z[Y],J[Y],z[G],J[Y],J[G])}}let F=C[E-1];for(let B=0;B<i;B++)R.push(F[B],F[(B+1)%i],L);if(L>w||E>1){let B=new Map,z=(G,Y)=>{G>=w&&(B.has(G)||B.set(G,new Set),B.get(G).add(Y))};for(let G=0;G<R.length;G+=3){let Y=R[G],ne=R[G+1],ye=R[G+2];z(Y,ne),z(Y,ye),z(ne,Y),z(ne,ye),z(ye,Y),z(ye,ne)}let J=[...B.keys()];for(let G=0;G<60;G++)for(let Y of J){let ne=0,ye=0,we=0,K=B.get(Y);for(let se of K)ne+=e[se*3],ye+=e[se*3+1],we+=e[se*3+2];e[Y*3]=ne/K.size,e[Y*3+1]=ye/K.size,e[Y*3+2]=we/K.size}if(t.rimNb){let G=new Map(B);for(let we of n){let K=new Set(t.rimNb.get(we)||[]);for(let se=0;se<R.length;se+=3)for(let re=0;re<3;re++)R[se+re]===we&&(K.add(R[se+(re+1)%3]),K.add(R[se+(re+2)%3]));G.set(we,K)}let Y=new Map,ne=we=>{let K=G.get(we),se=0,re=0,xe=0;for(let le of K)se+=e[le*3],re+=e[le*3+1],xe+=e[le*3+2];return[se/K.size-e[we*3],re/K.size-e[we*3+1],xe/K.size-e[we*3+2]]},ye=Math.min(4e3,Math.round(3e6/Math.max(J.length,1)));for(let we=0;we<ye;we++){let K=0;for(let se of G.keys())Y.set(se,ne(se));for(let se of J){let re=G.get(se),xe=Y.get(se),le=0,De=0,ft=0,Re=0,$e=0;for(let dn of re){let wt=Y.get(dn);wt&&(le+=wt[0],De+=wt[1],ft+=wt[2],Re+=1/G.get(dn).size,$e++)}if(!$e)continue;let rt=1+Re/re.size,Xe=.8*(le/$e-xe[0])/rt,Wt=.8*(De/$e-xe[1])/rt,Ft=.8*(ft/$e-xe[2])/rt;e[se*3]-=Xe,e[se*3+1]-=Wt,e[se*3+2]-=Ft,K=Math.max(K,Math.abs(Xe),Math.abs(Wt),Math.abs(Ft))}if(K<M*1e-5)break}}}return R};if(u<1e-12||i>400)return f();let d=new D(r/u,o/u,a/u),m=new D,x=new D;m.set(Math.abs(d.x)<.9?1:0,Math.abs(d.x)<.9?0:1,0).cross(d).normalize(),x.crossVectors(d,m);let g=s.map(M=>[M[0]*m.x+M[1]*m.y+M[2]*m.z,M[0]*x.x+M[1]*x.y+M[2]*x.z]),p=0;for(let M of s)p=Math.max(p,Math.abs((M[0]-l)*d.x+(M[1]-c)*d.y+(M[2]-h)*d.z));let _=0;for(let M of s)_=Math.max(_,Math.hypot(M[0]-l,M[1]-c,M[2]-h));if(p>_*.05)return f();if(t.rimN){let M=1;for(let A of n)for(let E of t.rimN.get(A)||[])M=Math.min(M,Math.abs(E[0]*d.x+E[1]*d.y+E[2]*d.z));if(M<Math.cos(10*Math.PI/180)&&M>Math.cos(80*Math.PI/180))return f()}let S=[...Array(i).keys()],v=[],b=(M,A,E)=>(g[A][0]-g[M][0])*(g[E][1]-g[M][1])-(g[A][1]-g[M][1])*(g[E][0]-g[M][0]),T=(M,A,E,w)=>{let C=b(A,E,M),L=b(E,w,M),R=b(w,A,M);return C>0&&L>0&&R>0},y=0;for(;S.length>3&&y++<i*i;){let M=!1;for(let A=0;A<S.length;A++){let E=S[(A+S.length-1)%S.length],w=S[A],C=S[(A+1)%S.length];if(b(E,w,C)<=1e-12)continue;let L=!0;for(let R of S)if(R!==E&&R!==w&&R!==C&&T(R,E,w,C)){L=!1;break}if(L){v.push(n[E],n[w],n[C]),S.splice(A,1),M=!0;break}}if(!M)return f()}return S.length===3&&v.push(n[S[0]],n[S[1]],n[S[2]]),v}function oA(n){let e=n.tris.length/3,t=n.tris,i=new Map;for(let m=0;m<e;m++)for(let x=0;x<3;x++){let g=_l(t[m*3+x],t[m*3+(x+1)%3]);i.has(g)||i.set(g,[]),i.get(g).push(m)}let s=(m,x,g)=>{for(let p=0;p<3;p++)if(t[m*3+p]===x&&t[m*3+(p+1)%3]===g)return!0;return!1},r=m=>{let x=t[m*3+1];t[m*3+1]=t[m*3+2],t[m*3+2]=x},o=new Uint8Array(e),a=new Int32Array(e).fill(-1),l=0,c=0;for(let m=0;m<e;m++){if(o[m])continue;let x=[m];for(o[m]=1,a[m]=c;x.length;){let g=x.pop();for(let p=0;p<3;p++){let _=t[g*3+p],S=t[g*3+(p+1)%3],v=i.get(_l(_,S));if(!v||v.length!==2)continue;let b=v[0]===g?v[1]:v[0];o[b]||(s(b,_,S)&&(r(b),l++),o[b]=1,a[b]=c,x.push(b))}}c++}let h=new Float64Array(c);for(let m=0;m<e;m++)h[a[m]]+=fx(n,m);let u=new Uint8Array(c);for(let[m,x]of i)x.length!==2&&(u[a[x[0]]]=1);for(let m=0;m<c;m++)u[m]&&(h[m]=0);let f=0,d=new Uint8Array(c);for(let m=0;m<c;m++)h[m]<0&&(d[m]=1,f++);for(let m=0;m<e;m++)d[a[m]]&&r(m);return{flipped:l,shellsFlipped:f}}function Dp(n){let e=new Ct;return e.setAttribute("position",new at(Float32Array.from(n.verts),3)),e.setIndex(new at(Uint32Array.from(n.tris),1)),e}function aA(n){return px(n.verts,n.tris,Np,n.fid,1)}function dx(n,e){if(!n||!n.length)return null;let t=new Int32Array(e).fill(-1);return n.forEach((i,s)=>{for(let r=i.first;r<=i.last&&r<e;r++)t[r]=s}),t}var Np=40;function px(n,e,t=Np,i=null,s=1){let r=e.length/3,o=n.length/3,a=new Float64Array(r*3),l=new Float64Array(r);for(let v=0;v<r;v++){let b=e[v*3]*3,T=e[v*3+1]*3,y=e[v*3+2]*3,M=n[T]-n[b],A=n[T+1]-n[b+1],E=n[T+2]-n[b+2],w=n[y]-n[b],C=n[y+1]-n[b+1],L=n[y+2]-n[b+2],R=A*L-E*C,F=E*w-M*L,B=M*C-A*w,z=Math.hypot(R,F,B);l[v]=z,z>0&&(a[v*3]=R/z,a[v*3+1]=F/z,a[v*3+2]=B/z)}let c=null;if(i){let v=new Map,b=new Map,T=new Set;for(let y=0;y<r;y++){let M=i[y];if(M<0||!l[y])continue;b.set(M,(b.get(M)||0)+1);let A=v.get(M);A?a[y*3]*a[A*3]+a[y*3+1]*a[A*3+1]+a[y*3+2]*a[A*3+2]<.99985&&T.add(M):v.set(M,y)}c=new Uint8Array(r);for(let y=0;y<r;y++){let M=i[y];M>=0&&!T.has(M)&&b.get(M)>=s&&(c[y]=1)}}let h=new Int32Array(o+1);for(let v=0;v<e.length;v++)h[e[v]+1]++;for(let v=0;v<o;v++)h[v+1]+=h[v];let u=h.slice(0,o),f=new Int32Array(e.length);for(let v=0;v<e.length;v++)f[u[e[v]]++]=v;let d=Math.cos(t*Math.PI/180),m=[],x=[],g=new Uint32Array(e.length),p=[],_=v=>{for(;p[v]!==v;)p[v]=p[p[v]],v=p[v];return v};for(let v=0;v<o;v++){let b=h[v],T=h[v+1],y=T-b;if(!y)continue;p.length=y;for(let E=0;E<y;E++)p[E]=E;let M=new Map;for(let E=0;E<y;E++){let w=f[b+E],C=w/3|0;for(let L=0;L<3;L++){let R=e[C*3+L];if(R===v)continue;let F=M.get(R);if(F===void 0){M.set(R,E);continue}let B=f[b+F]/3|0,z=a[C*3]*a[B*3]+a[C*3+1]*a[B*3+1]+a[C*3+2]*a[B*3+2],J=c&&i[C]===i[B];if(!(c&&!J&&(c[C]||c[B]))&&(z>=d||!l[C]||!l[B])){let Y=_(E),ne=_(F);Y!==ne&&(p[Y]=ne)}}}let A=new Map;for(let E=0;E<y;E++){let w=_(E),C=A.get(w);C===void 0&&(C=m.length/3,A.set(w,C),m.push(n[v*3],n[v*3+1],n[v*3+2]),x.push(0,0,0));let L=f[b+E],R=L/3|0,F=l[R];x[C*3]+=a[R*3]*F,x[C*3+1]+=a[R*3+1]*F,x[C*3+2]+=a[R*3+2]*F,g[L]=C}}for(let v=0;v<x.length;v+=3){let b=Math.hypot(x[v],x[v+1],x[v+2])||1;x[v]/=b,x[v+1]/=b,x[v+2]/=b}let S=new Ct;return S.setAttribute("position",new at(Float32Array.from(m),3)),S.setAttribute("normal",new at(Float32Array.from(x),3)),S.setIndex(new at(m.length/3>65535?g:Uint16Array.from(g),1)),S.computeBoundingBox(),S}function Up(n,e=null,t=Np){let i=Pr(n,1e-4);return px(i.verts,i.tris,t,dx(e,i.tris.length/3),3)}function mx(n){let e=0;for(let u of n)e+=(u.geometry.index?u.geometry.index.count:u.geometry.attributes.position.count)/3;let t=new ArrayBuffer(84+e*50),i=new DataView(t),s="Jannis CAD Compiler export";for(let u=0;u<s.length;u++)i.setUint8(u,s.charCodeAt(u));i.setUint32(80,e,!0);let r=84,o=new D,a=new D,l=new D,c=new D,h=new D;for(let u of n){let f=u.geometry.attributes.position,d=u.geometry.index,m=d?d.count:f.count;for(let x=0;x<m;x+=3){let g=d?d.getX(x):x,p=d?d.getX(x+1):x+1,_=d?d.getX(x+2):x+2;o.fromBufferAttribute(f,g),a.fromBufferAttribute(f,p),l.fromBufferAttribute(f,_),c.subVectors(a,o).cross(h.subVectors(l,o)).normalize();for(let S of[c,o,a,l])i.setFloat32(r,S.x,!0),i.setFloat32(r+4,S.y,!0),i.setFloat32(r+8,S.z,!0),r+=12;i.setUint16(r,0,!0),r+=2}}return new Blob([t],{type:"model/stl"})}var hx=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[e]);function gx(n){let e=[],t=[];n.forEach((a,l)=>{let c=l+1,h=Dp(Pr(a.geometry,1e-5)),u=h.attributes.position,f=h.index,d=[];for(let p=0;p<u.count;p++)d.push(`<vertex x="${+u.getX(p).toFixed(5)}" y="${+u.getY(p).toFixed(5)}" z="${+u.getZ(p).toFixed(5)}"/>`);let m=[],x=f?f.count:u.count;for(let p=0;p<x;p+=3)m.push(`<triangle v1="${f?f.getX(p):p}" v2="${f?f.getX(p+1):p+1}" v3="${f?f.getX(p+2):p+2}"/>`);let g=a.color?` pid="1" pindex="${l}"`:"";e.push(`<object id="${c+1}" name="${hx(a.name)}" type="model"${g}><mesh><vertices>${d.join("")}</vertices><triangles>${m.join("")}</triangles></mesh></object>`),t.push(`<item objectid="${c+1}"/>`)});let s=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Jannis CAD</metadata><resources><basematerials id="1">${n.map(a=>`<base name="${hx(a.name)}" displaycolor="#${(a.color||"AAAAAA").toUpperCase()}"/>`).join("")}</basematerials>${e.join("")}</resources><build>${t.join("")}</build></model>`;return hA([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",s]],"model/3mf")}var lA=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function cA(n){let e=4294967295;for(let t=0;t<n.length;t++)e=lA[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function hA(n,e){let t=new TextEncoder,i=[],s=[],r=0;for(let[l,c]of n){let h=typeof c=="string"?t.encode(c):c,u=t.encode(l),f=cA(h),d=new DataView(new ArrayBuffer(30));d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(8,0,!0),d.setUint32(14,f,!0),d.setUint32(18,h.length,!0),d.setUint32(22,h.length,!0),d.setUint16(26,u.length,!0),i.push(d.buffer,u,h);let m=new DataView(new ArrayBuffer(46));m.setUint32(0,33639248,!0),m.setUint16(4,20,!0),m.setUint16(6,20,!0),m.setUint32(16,f,!0),m.setUint32(20,h.length,!0),m.setUint32(24,h.length,!0),m.setUint16(28,u.length,!0),m.setUint32(42,r,!0),s.push(m.buffer,u),r+=30+u.length+h.length}let o=s.reduce((l,c)=>l+(c.byteLength||c.length),0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,o,!0),a.setUint32(16,r,!0),new Blob([...i,...s,a.buffer],{type:e})}var ci=n=>{let e=(+(+n).toFixed(6)).toString();return e==="-0"&&(e="0"),/[.eE]/.test(e)?e.replace(/e/,"E"):e+"."},ms=n=>"'"+String(n).replace(/\\/g,"\\\\").replace(/'/g,"''").replace(/[^\x20-\x7e]/g,e=>{let t=e.codePointAt(0);return t<65536?"\\X2\\"+t.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":"_"})+"'",qi=new D,Tu=new D,Au=new D,Cr=new D,Rr=new D;function uA(n,e,t){let i=t/3,s=new Int32Array(t);for(let g=0;g<t;g++)s[g]=e?e.getX(g):g;let r=new Float64Array(i*3),o=new Float64Array(i),a=new Uint8Array(i),l=new Uint8Array(i);for(let g=0;g<i;g++){if(qi.fromBufferAttribute(n,s[g*3]),Tu.fromBufferAttribute(n,s[g*3+1]),Au.fromBufferAttribute(n,s[g*3+2]),s[g*3]===s[g*3+1]||s[g*3+1]===s[g*3+2]||s[g*3]===s[g*3+2])continue;Cr.subVectors(Tu,qi).cross(Rr.subVectors(Au,qi));let p=Cr.length(),_=Math.max(qi.distanceTo(Tu),Tu.distanceTo(Au),Au.distanceTo(qi));if(p<1e-12){l[g]=2,a[g]=1;continue}Cr.divideScalar(p),p/Math.max(_,1e-12)<2e-4&&(l[g]=1),r[g*3]=Cr.x,r[g*3+1]=Cr.y,r[g*3+2]=Cr.z,o[g]=Cr.dot(qi),a[g]=1}let c=67108864,h=new Map;for(let g=0;g<i;g++)if(a[g])for(let p=0;p<3;p++)h.set(s[g*3+p]*c+s[g*3+(p+1)%3],g);let u=(g,p)=>{for(let _=0;_<3;_++)if(qi.fromBufferAttribute(n,s[g*3+_]),Math.abs(qi.x*r[p*3]+qi.y*r[p*3+1]+qi.z*r[p*3+2]-o[p])>2e-4)return!1;return!0},f=new Int32Array(i).fill(-1),d=[],m=g=>({normal:new D(r[g*3],r[g*3+1],r[g*3+2]),loops:[[s[g*3],s[g*3+1],s[g*3+2]]]}),x=[];for(let g=0;g<i;g++)a[g]&&!l[g]&&x.push(g);for(let g=0;g<i;g++)a[g]&&l[g]&&x.push(g);for(let g of x){if(!a[g]||f[g]>=0)continue;if(l[g]){f[g]=d.length,l[g]===1&&d.push(m(g));continue}let p=d.length,_=[g];f[g]=p;for(let M=0;M<_.length;M++){let A=_[M];for(let E=0;E<3;E++){let w=s[A*3+E],C=s[A*3+(E+1)%3],L=h.get(C*c+w);if(!(L===void 0||f[L]>=0)){if(l[L]){u(L,g)&&(f[L]=p,_.push(L));continue}r[L*3]*r[g*3]+r[L*3+1]*r[g*3+1]+r[L*3+2]*r[g*3+2]<.9999995||Math.abs(o[L]-o[g])>2e-4||(f[L]=p,_.push(L))}}}if(_.length===1){for(let M of _)l[M]!==2&&d.push(m(M));continue}let S=new Set(_),v=new Map,b=!1;for(let M of _)for(let A=0;A<3;A++){let E=s[M*3+A],w=s[M*3+(A+1)%3],C=h.get(w*c+E);if(!(C!==void 0&&S.has(C))){if(v.has(E)){b=!0;break}v.set(E,w)}}let T=[];if(!b){let M=new Set;for(let A of v.keys()){if(M.has(A))continue;let E=[],w=A,C=0;for(;!M.has(w)&&C++<1e6;)if(M.add(w),E.push(w),w=v.get(w),w===void 0){b=!0;break}if(b||w!==A){b=!0;break}T.push(E)}}let y=new D(r[g*3],r[g*3+1],r[g*3+2]);if(!b){let M=w=>{let C=new D,L=new D,R=new D;for(let F=0;F<w.length;F++)L.fromBufferAttribute(n,w[F]),R.fromBufferAttribute(n,w[(F+1)%w.length]),C.add(L.clone().cross(R));return C.dot(y)/2},A=T.map(M);if(A.filter(w=>w>0).length!==1)b=!0;else{let w=A.findIndex(L=>L>0),C=[T[w],...T.filter((L,R)=>R!==w)];if(C.some(L=>L.length<3))b=!0;else{d.push({normal:y,loops:C});continue}}}for(let M of _)l[M]!==2&&d.push(m(M))}return d}function Fp(n,e="model"){let t=[],i=0,s=y=>(t.push(`#${++i}=${y};`),i),r=s("APPLICATION_CONTEXT('automotive design')");s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${r})`);let o=s(`PRODUCT_CONTEXT('',#${r},'mechanical')`),a=s(`PRODUCT_DEFINITION_CONTEXT('part definition',#${r},'design')`),l=s("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=s("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),h=s("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),u=s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07),#${l},'distance_accuracy_value','confusion accuracy')`),f=s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${u}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${l},#${c},#${h}))REPRESENTATION_CONTEXT('Context3D','3D'))`),d=()=>{let y=s("CARTESIAN_POINT('',(0.,0.,0.))"),M=s("DIRECTION('',(0.,0.,1.))"),A=s("DIRECTION('',(1.,0.,0.))");return s(`AXIS2_PLACEMENT_3D('',#${y},#${M},#${A})`)},m=y=>{let M=s(`PRODUCT(${ms(y)},${ms(y)},'',(#${o}))`),A=s(`PRODUCT_DEFINITION_FORMATION('','',#${M})`),E=s(`PRODUCT_DEFINITION('design','',#${A},#${a})`),w=s(`PRODUCT_DEFINITION_SHAPE('','',#${E})`);return{p:M,pd:E,pds:w}},x=m(e),g=d(),p=n.map(()=>d()),_=s(`SHAPE_REPRESENTATION(${ms(e)},(#${g}${p.map(y=>",#"+y).join("")}),#${f})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${x.pds},#${_})`);let S=[],v=[x.p];n.forEach((y,M)=>{let A=Dp(Pr(y.geometry,1e-4)),E=A.attributes.position,w=A.index,C=w?w.count:E.count,L=m(y.name);v.push(L.p);let R=new Int32Array(E.count);for(let re=0;re<E.count;re++)R[re]=s(`CARTESIAN_POINT('',(${ci(E.getX(re))},${ci(E.getY(re))},${ci(E.getZ(re))}))`);let F=[],B=(re,xe,le)=>{Rr.subVectors(le,re),Rr.addScaledVector(xe,-Rr.dot(xe)).normalize();let De=s(`DIRECTION('',(${ci(xe.x)},${ci(xe.y)},${ci(xe.z)}))`),ft=s(`DIRECTION('',(${ci(Rr.x)},${ci(Rr.y)},${ci(Rr.z)}))`);return s(`PLANE('',#${s(`AXIS2_PLACEMENT_3D('',#${R[re.i]},#${De},#${ft})`)})`)},z=re=>{let xe=new D().fromBufferAttribute(E,re);return xe.i=re,xe};for(let re of uA(E,w,C)){let xe=z(re.loops[0][0]),le=z(re.loops[0][1]),De=B(xe,re.normal,le),ft=re.loops.map((Re,$e)=>{let rt=s(`POLY_LOOP('',(${Re.map(Xe=>"#"+R[Xe]).join(",")}))`);return s(`${$e===0?"FACE_OUTER_BOUND":"FACE_BOUND"}('',#${rt},.T.)`)});F.push(s(`FACE_SURFACE('',(${ft.map(Re=>"#"+Re).join(",")}),#${De},.T.)`))}let J=y.closed!==!1,G;if(J){let re=s(`CLOSED_SHELL('',(${F.map(xe=>"#"+xe).join(",")}))`);G=s(`FACETED_BREP(${ms(y.name)},#${re})`)}else{let re=s(`OPEN_SHELL('',(${F.map(xe=>"#"+xe).join(",")}))`);G=s(`SHELL_BASED_SURFACE_MODEL(${ms(y.name)},(#${re}))`)}let Y=d(),ne=s(J?`FACETED_BREP_SHAPE_REPRESENTATION(${ms(y.name)},(#${G},#${Y}),#${f})`:`MANIFOLD_SURFACE_SHAPE_REPRESENTATION(${ms(y.name)},(#${G},#${Y}),#${f})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${L.pds},#${ne})`);let ye=s(`NEXT_ASSEMBLY_USAGE_OCCURRENCE('${M+1}',${ms(y.name)},'',#${x.pd},#${L.pd},$)`),we=s(`PRODUCT_DEFINITION_SHAPE('','',#${ye})`),K=s(`ITEM_DEFINED_TRANSFORMATION('','',#${Y},#${p[M]})`),se=s(`(REPRESENTATION_RELATIONSHIP('','',#${ne},#${_})REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION(#${K})SHAPE_REPRESENTATION_RELATIONSHIP())`);if(s(`CONTEXT_DEPENDENT_SHAPE_REPRESENTATION(#${se},#${we})`),y.color){let re=y.color.replace("#",""),xe=parseInt(re.slice(0,2),16)/255,le=parseInt(re.slice(2,4),16)/255,De=parseInt(re.slice(4,6),16)/255,ft=s(`COLOUR_RGB('',${ci(xe)},${ci(le)},${ci(De)})`),Re=s(`FILL_AREA_STYLE_COLOUR('',#${ft})`),$e=s(`FILL_AREA_STYLE('',(#${Re}))`),rt=s(`SURFACE_STYLE_FILL_AREA(#${$e})`),Xe=s(`SURFACE_SIDE_STYLE('',(#${rt}))`),Wt=s(`SURFACE_STYLE_USAGE(.BOTH.,#${Xe})`),Ft=s(`PRESENTATION_STYLE_ASSIGNMENT((#${Wt}))`);S.push(s(`STYLED_ITEM('color',(#${Ft}),#${G})`))}}),S.length&&s(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${S.map(y=>"#"+y).join(",")}),#${f})`),s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${v.map(y=>"#"+y).join(",")}))`);let b=new Date().toISOString().slice(0,19);return`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Jannis CAD Compiler export (faceted)'),'2;1');
FILE_NAME(${ms(e+".step")},'${b}',(''),(''),'Jannis CAD','Jannis CAD','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;
`}function Op(n,e={}){let t=e.tol||.01,i=e.max||20,s=_=>Math.round(_*1e3)/1e3,r=Pr(n,t);gl(r,_=>{let S=r.tris[_*3],v=r.tris[_*3+1],b=r.tris[_*3+2];return S!==v&&v!==b&&S!==b&&Cu(r,_)>=1e-6});let o=r.verts,a=_=>[o[_*3],o[_*3+1],o[_*3+2]],l=Lp(r).loops.map(_=>{let S=[1/0,1/0,1/0],v=[-1/0,-1/0,-1/0],b=0,T=[0,0,0];return _.forEach((y,M)=>{let A=a(y),E=a(_[(M+1)%_.length]);b+=Math.hypot(A[0]-E[0],A[1]-E[1],A[2]-E[2]);for(let w=0;w<3;w++)T[w]+=A[w]/_.length,S[w]=Math.min(S[w],A[w]),v[w]=Math.max(v[w],A[w])}),{edges:_.length,center_mm:T.map(s),size_mm:v.map((y,M)=>s(y-S[M])),perimeter_mm:s(b)}}).sort((_,S)=>S.perimeter_mm-_.perimeter_mm),c=ux(r),h=new Map;for(let[_,S]of c.und){if(S<=2)continue;let v=Math.floor(_/67108864),b=_%67108864,T=a(v),y=a(b),M=[(T[0]+y[0])/2,(T[1]+y[1])/2,(T[2]+y[2])/2],A=M.map(w=>Math.floor(w)).join(","),E=h.get(A)||{edges:0,faces_at_edge:0,s:[0,0,0]};E.edges++,E.faces_at_edge=Math.max(E.faces_at_edge,S);for(let w=0;w<3;w++)E.s[w]+=M[w];h.set(A,E)}let u=[...h.values()].map(_=>({edges:_.edges,faces_at_edge:_.faces_at_edge,center_mm:_.s.map(S=>s(S/_.edges))})).sort((_,S)=>S.edges-_.edges),{st:f}=Ip(r),d=Math.max(...f.map(_=>Math.abs(_.vol6)),0),m=_=>({center_mm:_.min.map((S,v)=>s((S+_.max[v])/2)),size_mm:_.min.map((S,v)=>s(_.max[v]-S))}),x=f.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<d*1e-4).map(_=>({triangles:_.tris,...m(_)})),g=f.filter(_=>_.vol6<0&&_.tris>=4).map(_=>({triangles:_.tris,...m(_)})),p=_=>({total:_.length,items:_.slice(0,i)});return{open_edge_loops:p(l),non_manifold_clusters:p(u),slivers:p(x),inverted_bodies:p(g)}}var vt=(n,e=2)=>n==null||!isFinite(n)?null:+n.toFixed(e),hi=n=>[vt(n.x??n[0]),vt(n.y??n[1]),vt(n.z??n[2])],Pu={"0,0,1":null,"0,0,-1":{axis:"X",deg:180},"0,1,0":{axis:"X",deg:90},"0,-1,0":{axis:"X",deg:-90},"1,0,0":{axis:"Y",deg:-90},"-1,0,0":{axis:"Y",deg:90}};function fA(n,e){if(!n||!n.length)return null;let t=n.map(s=>s.first),i=new Int32Array(e).fill(-1);return n.forEach((s,r)=>{for(let o=s.first;o<=s.last&&o<e;o++)i[o]=r}),{of:i,count:t.length}}function _x(n,e){let t=0,i=new D,s=new D,r=1,o=new D;for(let a of e){let l=n.triArea[a];t+=l,i.x+=n.triCenter[a*3]*l,i.y+=n.triCenter[a*3+1]*l,i.z+=n.triCenter[a*3+2]*l,s.x+=n.triNormal[a*3]*l,s.y+=n.triNormal[a*3+1]*l,s.z+=n.triNormal[a*3+2]*l}t>0&&i.divideScalar(t),s.normalize();for(let a of e)o.set(n.triNormal[a*3],n.triNormal[a*3+1],n.triNormal[a*3+2]),r=Math.min(r,o.dot(s));return{area:t,center:i,normal:s,planar:r>.9995}}function xx(n,e,t,i){let s=new Map;for(let r of n){let o=t&&t.of[r]>=0?"f"+t.of[r]:"g"+Math.floor(e.triCenter[r*3]/i)+","+Math.floor(e.triCenter[r*3+1]/i)+","+Math.floor(e.triCenter[r*3+2]/i);s.has(o)||s.set(o,[]),s.get(o).push(r)}return s}function yx(n,e,t){return n[0]!=="f"?{brep_face_index:null,surface:"mesh_region"}:{brep_face_index:+n.slice(1),surface:t.planar?"planar":"curved"}}var dA=/komponent|kaufteil|zukauf|normteil|purchased|component|hardware|elektronik|vendor|referenz/i;function Iu(n){let e=n.some(({p:t})=>(t.path||[]).some(i=>/druck|print/i.test(i)));return new Map(n.map(({p:t})=>{let i=(t.path||[]).join(" / "),s=e?/druck|print/i.test(i):!dA.test(i);return[t,s?"printed":"reference"]}))}function pA(n,e,t,i,s,r){let o=e.facts,a=o.triArea.length,l=fA(n.brepFaces,a),c=e.size,h=Math.max(2,Math.max(c.x,c.y,c.z)/20),u=e.thickness,f=(u.points||[]).filter(M=>M.d<t.minWall),d=xx(f.map(M=>M.t),o,l,h),m=new Map;for(let M of f)(!m.has(M.t)||m.get(M.t)>M.d)&&m.set(M.t,M.d);let x=[...d].map(([M,A])=>{let E=M[0]==="f"&&l?n.brepFaces[+M.slice(1)]:null,w=E?Array.from({length:E.last-E.first+1},(R,F)=>E.first+F):A,C=_x(o,w),L=A.map(R=>m.get(R)).sort((R,F)=>R-F);return{...yx(M,l,C),center_mm:hi(C.center),normal:hi(C.normal),face_area_mm2:vt(C.area,1),measured_thickness_mm:{min:vt(L[0]),median:vt(L[Math.floor(L.length/2)])},required_mm:t.minWall,samples:A.length}}).sort((M,A)=>M.measured_thickness_mm.min-A.measured_thickness_mm.min).slice(0,12),g=new D(0,0,1),p=[];for(let M=0;M<a;M++)e.overhangMask&&e.overhangMask[M]&&p.push(M);let _=xx(p,o,l,h),S=o.box.min.z,v=[..._].map(([M,A])=>{let E=_x(o,A),w=Vn.radToDeg(Math.asin(Math.min(1,Math.max(0,-E.normal.dot(g)))));return{...yx(M,l,E),center_mm:hi(E.center),normal:hi(E.normal),overhang_area_mm2:vt(E.area,1),overhang_angle_deg:vt(w,0),allowed_deg:t.maxOverhang,height_above_bed_mm:vt(E.center.z-S,1)}}).filter(M=>M.overhang_area_mm2>=1).sort((M,A)=>A.overhang_area_mm2-M.overhang_area_mm2).slice(0,12),b=dl(o,t,s),T=(e.dirs||[]).map(M=>({up_vector:M.up,rotation_to_print:Pu[M.up.join(",")],description:M.name,overhang_mm2:vt(M.over,0),overhang_share:vt(M.over/o.area,3),bed_contact_mm2:vt(M.bed,0)})),y=e.bestOrientation;return{name:n.name,step_path:n.path||[],color:"#"+n.color.getHexString(),verdict:e.level,bbox_mm:{min:hi(o.box.min),max:hi(o.box.max),size:hi(c)},volume_mm3:vt(o.volume,1),surface_mm2:vt(o.area,1),weight_g:vt(b.grams,2),weight_solid_g:vt(b.solid,2),fits_build_volume:e.fits,brep_faces:l?l.count:null,mesh_check:r?{watertight:r.openEdges===0,open_edges:r.openEdges,holes:r.holes,non_manifold_edges:r.nonManifold,flipped_edges:r.flippedEdges,inverted_shells:r.invertedShells,degenerate_triangles:r.degenerate,duplicate_triangles:r.duplicates,shells:r.shells,slivers:r.slivers,note:"Nach Verschwei\xDFen der STEP-Fl\xE4chenn\xE4hte (0,01 mm) gepr\xFCft; reine Tessellierungsn\xE4hte z\xE4hlen nicht als Fehler."}:null,walls:{required_min_mm:t.minWall,p05_mm:vt(u.p05),median_mm:vt(u.p50),min_sample_mm:vt(u.min),samples:u.samples.length,thin_regions:x},overhangs:{share:vt(e.overhangShare,3),allowed_deg:t.maxOverhang,regions:v},bed_contact_mm2:vt(e.bedContact,1),orientation:{current_up:[0,0,1],best:{up_vector:y.up,rotation_to_print:Pu[y.up.join(",")],description:y.name,overhang_share:vt(y.overhangShare,3)},candidates:T},issues:e.issues.map(M=>({code:M.code,level:M.level,text:M.text})),print_rules:e.rules?ax(e.rules):null,_bestKey:y.up.join(",")}}function mA(n,e){let t=[],i=n.slice(0,40),s={},r={},o=new ke;for(let a=0;a<i.length;a++)for(let l=a+1;l<i.length;l++){let c=i[a],h=i[l];if(!c.r.facts.box.clone().expandByScalar(1).intersectsBox(h.r.facts.box))continue;let f=c.p.mesh.geometry,d=h.p.mesh.geometry;f.boundsTree||(f.boundsTree=new ds(f,{indirect:!0}));try{if(!f.boundsTree.closestPointToGeometry(d,o,s,r,0,1.5))continue;let x=s.distance;t.push({a:c.p.name,b:h.p.name,min_gap_mm:vt(x,3),point_a_mm:x>1e-4?hi(s.point):null,point_b_mm:x>1e-4?hi(r.point):null})}catch{}e&&e()}return t}var gA=n=>Math.ceil(n/.4-1e-9)*.4;function Sx({results:n,mat:e,printer:t,ruleProfile:i,infill:s,interference:r,appVersion:o,sourceFile:a,designBox:l,compilerResults:c}){let h=Iu(n),u=i||Ar.loose,f=n.map(({p:w,r:C})=>({role:h.get(w),...pA(w,C,e,t,s,c&&c.get(w))})),d=mA(n).filter(w=>{let C=f.find(R=>R.name===w.a),L=f.find(R=>R.name===w.b);return C&&C.role==="printed"||L&&L.role==="printed"}),m=r&&r.overlaps?r.overlaps:[],x=[],g=0,p=w=>x.push({id:"A"+ ++g,...w}),_=5;for(let w of f){if(w.role==="reference"){delete w._bestKey;continue}let C=w.mesh_check;C&&(C.open_edges||C.non_manifold_edges||C.flipped_edges||C.inverted_shells||C.duplicate_triangles)&&p({part:w.name,type:"repair_mesh",priority:C.open_edges?"high":"medium",detail:{open_edges:C.open_edges,holes:C.holes,non_manifold_edges:C.non_manifold_edges,flipped_edges:C.flipped_edges,duplicate_triangles:C.duplicate_triangles,inverted_shells:C.inverted_shells},how:"Im CAD: K\xF6rper schlie\xDFen (Sew/Heal, fehlende Fl\xE4chen erg\xE4nzen). Schnell: Compiler-Reiter \u2192 Reparieren \u2192 STL/3MF."}),w.fits_build_volume||p({part:w.name,type:"split_or_scale",priority:"high",detail:{size_mm:w.bbox_mm.size,build_volume_mm:t.vol}});for(let R of w.walls.thin_regions.slice(0,_))p({part:w.name,type:"thicken_wall",priority:R.measured_thickness_mm.min<e.minWall*.5?"high":"medium",target:{brep_face_index:R.brep_face_index,center_mm:R.center_mm,normal:R.normal},detail:{measured_min_mm:R.measured_thickness_mm.min,target_mm:vt(Math.max(e.minWall,gA(e.minWall)),2)}});for(let R of w.overhangs.regions.slice(0,_))R.overhang_area_mm2<Math.max(5,w.surface_mm2*.005)||p({part:w.name,type:"reduce_overhang",priority:R.overhang_angle_deg>=80&&R.overhang_area_mm2>50?"high":"low",target:{brep_face_index:R.brep_face_index,center_mm:R.center_mm,normal:R.normal},detail:{angle_deg:R.overhang_angle_deg,allowed_deg:R.allowed_deg,area_mm2:R.overhang_area_mm2,height_above_bed_mm:R.height_above_bed_mm},options:["Fase/Schr\xE4ge auf max. "+R.allowed_deg+"\xB0 zur Senkrechten","Bohrungen als Tropfenform","Teil drehen (siehe reorient)","St\xFCtzstruktur im Slicer"]});let L=w.orientation.best;w._bestKey!=="0,0,1"&&L.overhang_share<w.overhangs.share*.6&&w.overhangs.share>.02&&p({part:w.name,type:"reorient",priority:"low",detail:{up_vector:L.up_vector,rotation_to_print:L.rotation_to_print,overhang_share_before:w.overhangs.share,overhang_share_after:L.overhang_share}});for(let R of w.print_rules||[]){if(R.more)continue;let F={brep_face_index:R.brep_face_index,center_mm:R.center_mm,...R.axis?{axis:R.axis}:{}};R.rule==="TEARDROP_HOLE"?p({part:w.name,type:"teardrop_hole",priority:"medium",target:F,detail:{diameter_mm:R.diameter_mm,length_mm:R.length_mm,teardrop_from_mm:R.target_mm},how:"Lochdecke als 45\xB0-Spitze (Tropfen) oder Raute, Spitze nach oben (+Z). Unterer Halbkreis und Durchmesser bleiben."}):R.rule==="SMALL_HOLE"?p({part:w.name,type:"enlarge_hole",priority:"medium",target:F,detail:{diameter_mm:R.diameter_mm,target_min_mm:R.target_mm},how:"Bohrung vergr\xF6\xDFern oder als Bohr-Vorlage kleiner lassen und sp\xE4ter aufbohren (bei Passbohrung nachfragen)."}):R.rule==="THIN_PIN"?p({part:w.name,type:"thicken_pin",priority:"medium",target:F,detail:{diameter_mm:R.diameter_mm,target_min_mm:R.target_mm}}):R.rule==="WALL_BELOW_LINE"?p({part:w.name,type:"wall_below_line",priority:"high",target:F,detail:{measured_mm:R.measured_mm,target_mm:R.target_mm,line_width_mm:u.lineWall},how:"Der Slicer l\xE4sst W\xE4nde unter einer Linienbreite weg: auf \u2265 0,9 mm verst\xE4rken oder bewusst entfernen."}):R.rule==="SHARP_INNER_CORNER"&&p({part:w.name,type:"round_inner_corner",priority:"low",target:F,detail:{length_mm:R.length_mm,inner_angle_deg:R.inner_angle_deg,target_radius_mm:R.target_radius_mm},how:"Nur wenn die Ecke Last tr\xE4gt (Schnapphaken, Clip, Steg): Innenradius 0,5\u20131 mm. Sonst lassen."})}w.issues.some(R=>R.code==="SMALL_BED_CONTACT")&&p({part:w.name,type:"improve_bed_contact",priority:"medium",detail:{bed_contact_mm2:w.bed_contact_mm2},options:["flache Auflagefl\xE4che erg\xE4nzen","Brim","andere Ausrichtung"]}),delete w._bestKey}let S=e.tech==="sla"?.1:u.fitMin,v=e.tech==="sla"?.2:u.fitMax;for(let w of d){let C=m.find(L=>L.a===w.a&&L.b===w.b||L.a===w.b&&L.b===w.a);w.status=C?"overlap":w.min_gap_mm<.02?"touching":w.min_gap_mm<S*.9?"too_tight":"ok",C&&(w.overlap_surface_share=vt(C.surfaceShare,3)),w.status!=="ok"&&p({part:w.a+" \u2194 "+w.b,type:"adjust_clearance",priority:w.status==="overlap"?"high":w.status==="too_tight"?"medium":"low",note:w.status==="touching"?"Fl\xE4chen ber\xFChren sich. Bei fest verbundenen Teilen (Kleben, Schrauben) ok; bei Steck- oder Schiebepassung Spiel einplanen.":w.status==="overlap"?"Volumen \xFCberschneiden sich \u2013 im Druck nicht montierbar.":"Spalt kleiner als \xFCbliches Druckspiel.",target:{point_a_mm:w.point_a_mm,point_b_mm:w.point_b_mm},detail:{min_gap_mm:w.min_gap_mm,status:w.status,target_gap_mm:{press_fit:.1,sliding_fit:vt((S+v)/2,2),range:[S,v],loose_fit:vt(v+.1,2)}}})}let b={high:0,medium:1,low:2};x.sort((w,C)=>b[w.priority]-b[C.priority]),x.forEach((w,C)=>{w.id="A"+(C+1)});let T=l,y=0,M=0,A=0;for(let w of f)y+=w.volume_mm3,M+=w.weight_g,A+=w.weight_solid_g;let E=f.some(w=>w.verdict==="bad")?"bad":f.some(w=>w.verdict==="warn")?"warn":"ok";return{schema:"jannis-cad/print-analysis@2",generator:{app:"Jannis CAD",version:o,created:new Date().toISOString()},source_file:a,units:"mm",coordinate_system:"Koordinaten der Quelldatei (unexplodiert, unverschoben). Z = oben = Druckrichtung, Druckbett = kleinstes Z des Teils.",roles:"role = printed (wird gedruckt, alle Pr\xFCfungen) oder reference (Kauf-/Elektronikteil laut STEP-Struktur: nur Passung/Abstand zu den Druckteilen wird bewertet).",face_reference:"brep_face_index = 0-basierter Index der Fl\xE4che im K\xF6rper in TopExp_Explorer-Reihenfolge (OpenCascade, wie occt-import-js / CadQuery shape.Faces()). center_mm + normal identifizieren die Fl\xE4che auch ohne Index.",settings:{material:{id:e.id,name:e.name,density_g_cm3:e.density,technology:e.tech,min_wall_mm:e.minWall,max_overhang_deg:e.maxOverhang},printer:{id:t.id,name:t.name,build_volume_mm:t.vol,technology:t.tech},infill_percent:e.tech==="sla"?100:s,fit_clearance_mm:[S,v],print_rules:e.tech==="fdm"?{profile:u.name,teardrop_from_mm:u.teardrop,min_hole_mm:u.minHole,min_pin_mm:u.minPin,line_wall_mm:u.lineWall,fit_clearance_mm:[u.fitMin,u.fitMax],sharp_corner_min_length_mm:u.cornerLen,not_checked:["Hohlr\xE4ume / unzug\xE4ngliche Br\xFCcken","Schrift/Pr\xE4gung","modellierte Gewinde","Radius zur Platte"],orientation:"wie im Modell, Z = oben"}:null},summary:{verdict:E,overall_size_mm:hi(T.getSize(new D)),overall_bbox_mm:{min:hi(T.min),max:hi(T.max)},parts_analyzed:f.length,parts_printed:f.filter(w=>w.role==="printed").length,parts_reference:f.filter(w=>w.role==="reference").map(w=>w.name),volume_mm3:vt(y,1),weight_g:vt(M,2),weight_solid_g:vt(A,2),actions:{high:x.filter(w=>w.priority==="high").length,medium:x.filter(w=>w.priority==="medium").length,low:x.filter(w=>w.priority==="low").length}},fix_actions:x,clearances:d,parts:f}}var vx={ok:"gut druckbar",warn:"druckbar mit Einschr\xE4nkungen",bad:"problematisch"},_A={repair_mesh:"Netz reparieren",split_or_scale:"Teilen/Skalieren",thicken_wall:"Wand verst\xE4rken",reduce_overhang:"\xDCberhang entsch\xE4rfen",reorient:"Anders ausrichten",improve_bed_contact:"Auflage verbessern",adjust_clearance:"Spiel anpassen",teardrop_hole:"Loch als Tropfen",enlarge_hole:"Bohrung vergr\xF6\xDFern",thicken_pin:"Stift verst\xE4rken",wall_below_line:"Wand unter einer Linie",round_inner_corner:"Innenecke runden"},Ht=(n,e=1)=>n==null?"\u2013":nt(n,e),Ir=n=>n?`(${n.map(e=>Ht(e,1)).join(", ")})`:"\u2013";function Mx(n){let e=[];if(e.push(`# Druck-Auswertung: ${n.source_file}`),e.push(`${n.generator.app} ${n.generator.version} \xB7 Schema ${n.schema} \xB7 ${n.settings.material.name} auf ${n.settings.printer.name} (${n.settings.printer.build_volume_mm.join(" \xD7 ")} mm) \xB7 Infill ${n.settings.infill_percent} %`),e.push(""),e.push("## Aufgabe f\xFCr Claude"),e.push("Die STEP-Datei liegt bei (sonst bitte anfordern). Arbeite die Liste **Korrekturen** von oben nach unten ab:"),e.push("1. Ordne jede Korrektur der Fl\xE4che im Modell zu: \xFCber `brep_face_index` (Reihenfolge wie CadQuery `shape.Faces()`), sonst \xFCber `center_mm` und `normal`."),e.push("2. Pr\xFCfe, ob die Korrektur konstruktiv sinnvoll ist (Funktion, Passung, Optik). Begr\xFCnde, wenn du eine verwirfst."),e.push("3. \xC4ndere das Modell parametrisch (z. B. CadQuery) mit den Zielwerten aus der Liste und gib eine neue STEP-Datei aus."),e.push("4. Antworte mit einer Tabelle `id | umgesetzt ja/nein | \xC4nderung in mm | Grund` und dem Skript."),e.push("Koordinaten in mm, Z = Druckrichtung, Werte gelten f\xFCr das unexplodierte Modell."),n.settings.print_rules){let t=n.settings.print_rules;e.push(`Druckregeln (Profil ${t.profile}): nur was der Slicer nicht selbst l\xF6st. Gewollte Sichtradien und Funktionsma\xDFe nicht ohne R\xFCckfrage \xE4ndern; \`round_inner_corner\` nur umsetzen, wo die Ecke Last tr\xE4gt. Nach der \xC4nderung: 0 offene Kanten, W\xE4nde \u2265 0,85 mm, nach Booleschen Operationen UnifySameDomain (Toleranz 1e-4).`)}if(e.push(""),e.push(`## Ergebnis: ${vx[n.summary.verdict]}`),n.summary.parts_reference.length&&e.push(`Referenzteile (nicht gedruckt, nur Passung gepr\xFCft): ${n.summary.parts_reference.join(", ")}`),e.push(`Au\xDFenma\xDFe ${n.summary.overall_size_mm.map(t=>Ht(t)).join(" \xD7 ")} mm \xB7 ${n.summary.parts_analyzed} Teile \xB7 ca. ${Ht(n.summary.weight_g)} g (massiv ${Ht(n.summary.weight_solid_g)} g) \xB7 Korrekturen: ${n.summary.actions.high} hoch, ${n.summary.actions.medium} mittel, ${n.summary.actions.low} niedrig`),e.push(""),e.push("## Korrekturen"),!n.fix_actions.length)e.push("Keine n\xF6tig.");else{e.push("| id | Prio | Teil | Was | Wo (Fl\xE4che, Punkt mm) | Ist \u2192 Soll |"),e.push("|---|---|---|---|---|---|");for(let t of n.fix_actions){let i=t.target||{},s=i.brep_face_index!==void 0&&i.brep_face_index!==null?`F${[].concat(i.brep_face_index).join("/")} ${Ir(i.center_mm)}`:i.center_mm?Ir(i.center_mm):i.point_a_mm?Ir(i.point_a_mm):"\u2013",r=t.detail||{},o="";t.type==="thicken_wall"?o=`${Ht(r.measured_min_mm,2)} \u2192 \u2265 ${Ht(r.target_mm,1)} mm`:t.type==="reduce_overhang"?o=`${r.angle_deg}\xB0 (${Ht(r.area_mm2,0)} mm\xB2) \u2192 \u2264 ${r.allowed_deg}\xB0`:t.type==="adjust_clearance"?o=`${r.status==="overlap"?"\xDCberschneidung":r.status==="touching"?"ber\xFChren sich":Ht(r.min_gap_mm,2)+" mm"} \u2192 ${Ht(r.target_gap_mm.sliding_fit,1)} mm Spiel`:t.type==="reorient"?o=`${r.rotation_to_print?"drehen "+r.rotation_to_print.axis+" "+r.rotation_to_print.deg+"\xB0":""}: \xDCberhang ${Math.round(r.overhang_share_before*100)} % \u2192 ${Math.round(r.overhang_share_after*100)} %`:t.type==="repair_mesh"?o=[r.open_edges&&`${r.open_edges} offene Kanten`,r.non_manifold_edges&&`${r.non_manifold_edges} nicht-mannigfaltig`,r.flipped_edges&&`${r.flipped_edges} gedrehte Kanten`,r.duplicate_triangles&&`${r.duplicate_triangles} doppelte Dreiecke`,r.inverted_shells&&"Normalen innen"].filter(Boolean).join(", "):t.type==="split_or_scale"?o=`${r.size_mm.map(a=>Ht(a)).join("\xD7")} > ${r.build_volume_mm.join("\xD7")}`:t.type==="teardrop_hole"?o=`\xD8 ${Ht(r.diameter_mm,1)} waagrecht \u2192 Tropfen/Raute`:t.type==="enlarge_hole"||t.type==="thicken_pin"?o=`\xD8 ${Ht(r.diameter_mm,2)} \u2192 \u2265 ${Ht(r.target_min_mm,1)} mm`:t.type==="wall_below_line"?o=`${Ht(r.measured_mm,2)} \u2192 \u2265 ${Ht(r.target_mm,1)} mm`:t.type==="round_inner_corner"?o=`${Ht(r.length_mm,0)} mm, ${r.inner_angle_deg}\xB0 \u2192 R 0,5\u20131 (falls tragend)`:t.type==="improve_bed_contact"&&(o=`${Ht(r.bed_contact_mm2,0)} mm\xB2 Auflage`),e.push(`| ${t.id} | ${t.priority} | ${t.part} | ${_A[t.type]||t.type} | ${s} | ${o} |`)}}e.push(""),e.push("## Teile");for(let t of n.parts)if(t.role!=="reference"){e.push(`### ${t.name} \u2013 ${vx[t.verdict]}`),e.push(`- Pfad: ${t.step_path.join(" / ")||"\u2013"} \xB7 ${t.brep_faces??"\u2013"} B-rep-Fl\xE4chen \xB7 Box ${Ir(t.bbox_mm.min)} \u2013 ${Ir(t.bbox_mm.max)}, Gr\xF6\xDFe ${t.bbox_mm.size.map(i=>Ht(i)).join(" \xD7 ")} mm`),e.push(`- ${Ht(t.weight_g)} g \xB7 Wand p05 ${Ht(t.walls.p05_mm,2)} mm / Median ${Ht(t.walls.median_mm,2)} mm (Soll \u2265 ${Ht(t.walls.required_min_mm,1)}) \xB7 \xDCberhang ${Math.round(t.overhangs.share*100)} % \xB7 Auflage ${Ht(t.bed_contact_mm2,0)} mm\xB2`),t.mesh_check&&e.push(`- Netz: ${t.mesh_check.watertight?"wasserdicht":`${t.mesh_check.open_edges} offene Kanten in ${t.mesh_check.holes} L\xF6chern`}, ${t.mesh_check.non_manifold_edges} nicht-mannigfaltige Kanten, ${t.mesh_check.shells} K\xF6rper`);for(let i of t.issues)i.level!=="ok"&&e.push(`- [${i.level}] ${i.text}`);for(let i of t.print_rules||[])e.push(`- [Regel${i.level==="ok"?", Hinweis":""}] ${i.text}${i.center_mm?` bei ${Ir(i.center_mm)}`:""}`)}if(n.clearances.length){e.push(""),e.push("## Abst\xE4nde zwischen Teilen (unter 1,5 mm)");for(let t of n.clearances)e.push(`- ${t.a} \u2194 ${t.b}: ${Ht(t.min_gap_mm,2)} mm bei ${Ir(t.point_a_mm)} \u2013 ${t.status}`)}return e.push(""),e.push("## Maschinenlesbare Daten"),e.push("```json"),e.push(JSON.stringify(n)),e.push("```"),e.join(`
`)}var U=n=>document.querySelector(n),Wx=[],xA=U("#viewport"),Vt=new Ph({antialias:!0,powerPreference:"high-performance"});Vt.setPixelRatio(Math.min(window.devicePixelRatio,2));Vt.setSize(window.innerWidth,window.innerHeight);Vt.localClippingEnabled=!0;xA.appendChild(Vt.domElement);var Mn=new da;Mn.background=new Oe(1777446);Qt.DEFAULT_UP.set(0,0,1);var It=new Un(40,window.innerWidth/window.innerHeight,.1,1e5);It.up.set(0,0,1);var it=new cr(-1,1,1,-1,-1e5,1e5);it.up.set(0,0,1);var ut=It;It.position.set(150,-200,120);Mn.add(new Ta(16777215,4477030,1.6));var qp=new Ca(16777215,1.6);qp.position.set(.4,.6,1);It.add(qp.clone());it.add(qp.clone());Mn.add(It);Mn.add(it);var Lt=$x(ut);function $x(n,e){let t=new Fh(n,Vt.domElement);return t.enableDamping=!0,t.dampingFactor=.12,t.rotateSpeed=.9,t.zoomSpeed=1.1,t.screenSpacePanning=!0,t.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},e&&t.target.copy(e),t.addEventListener("change",Tt),t.addEventListener("end",()=>{typeof Ri<"u"&&Ri&&Xs&&(U("#sl-zoom").value=Math.round(Math.log(gy()/100)/Math.log(4)*100))}),t}var Uu=new Ni;Mn.add(Uu);var bt=null,Dr=new Ni;Mn.add(Dr);var Vp=!0;function Tt(){Vp=!0}var Xx=new Pa;function qx(){requestAnimationFrame(qx);let n=Math.min(Xx.getDelta(),.1);if(typeof Js<"u"&&Js)return;Lt.autoRotate&&(Sl+=2*Math.PI/60*Lt.autoRotateSpeed*n,Ws+=n,ry()&&Ur());let e=Lt.update(n);(Vp||e)&&(Vp=!1,HA(),Vt.render(Mn,ut))}qx();window.addEventListener("resize",()=>{Vt.setSize(window.innerWidth,window.innerHeight),It.aspect=window.innerWidth/window.innerHeight,It.updateProjectionMatrix(),Cl(),$u()});var W={parts:[],modelBox:new Mt,modelCenter:new D,modelSize:1,selected:null,edges:!0,xray:!1,explode:0,section:{on:!1,axis:"z",t:.5,flip:!1},measuring:!1,measurePts:[]},wl=new jt(new D(0,0,-1),0),$o=null,yA=0,yl=new Map;function vA(){return $o||($o=new Worker("worker.js"),$o.onmessage=n=>{let e=yl.get(n.data.id);e&&(yl.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data.result))},$o.onerror=n=>{for(let e of yl.values())e.reject(new Error("Worker: "+(n.message||"Fehler")));yl.clear(),$o=null}),$o}var Bp=null;function SA(){return Bp||(Bp=new Promise((n,e)=>{let t=document.createElement("script");t.src="occt-import-js.js",t.onload=()=>window.occtimportjs({locateFile:i=>i}).then(n,e),t.onerror=()=>e(new Error("OpenCascade konnte nicht geladen werden")),document.head.appendChild(t)})),Bp}var bx=!1;async function Yx(n,e,t){let i=e.slice(0);if(!bx)try{return await MA(n,e,t)}catch(a){if(!/Worker/.test(a.message))throw a;bx=!0}let s=await SA(),r=t==="fine"?5e-4:t==="coarse"?.004:.0015,o=s.ReadFile(n,new Uint8Array(i),{linearUnit:"millimeter",linearDeflectionType:"bounding_box_ratio",linearDeflection:r,angularDeflection:t==="fine"?.2:.5});if(!o||!o.success)throw new Error("Datei konnte nicht gelesen werden.");for(let a of o.meshes)a.attributes.position.array=new Float32Array(a.attributes.position.array),a.attributes.normal&&(a.attributes.normal.array=new Float32Array(a.attributes.normal.array)),a.index.array=new Uint32Array(a.index.array);return o}function MA(n,e,t){return new Promise((i,s)=>{let r=++yA;yl.set(r,{resolve:i,reject:s}),vA().postMessage({id:r,format:n,buffer:e,quality:t},[e])})}function bA(n,e){let t=(n.split(".").pop()||"").toLowerCase();if(t==="step"||t==="stp")return"step";if(t==="iges"||t==="igs")return"iges";if(t==="brep"||t==="brp")return"brep";if(t==="stl")return"stl";let i=new TextDecoder().decode(e.slice(0,400));return i.includes("ISO-10303-21")?"step":i.includes("DBRep_DrawableShape")||i.includes("CASCADE Topology")?"brep":/^.{72}S\s*\d+\s*$/m.test(i)?"iges":/^\s*solid/.test(i)||e.length>84?"stl":null}async function Vu(n,e,t){let i=t&&t.url?null:e.slice(0),s=new Uint8Array(e),r=bA(n,s);if(!r){st("Unbekanntes Dateiformat");return}Ln(),Pi(`Lade ${n} \u2026`);let o=performance.now();try{let a;if(r==="stl"){let c=new Oh().parse(e);a=[{name:n.replace(/\.[^.]+$/,""),geometry:c,color:null,faceColors:null}]}else{tm(`OpenCascade liest ${r.toUpperCase()} \u2026`);let c=U("#sel-quality").value,h=r==="step"&&new TextDecoder().decode(new Uint8Array(e,0,Math.min(800,e.byteLength))).includes("Jannis CAD Compiler export"),u=await Yx(r,e,c);a=Zx(u,h)}if(!a.length)throw new Error("Keine Geometrie in der Datei gefunden.");wA(a),U("#file-name").textContent=n,vs(),U("#empty-state").hidden=!0,document.body.classList.remove("no-model"),Gs=!1,Gp=50,setTimeout(()=>ef(),0),window.__applyChosenBg&&window.__applyChosenBg(),cC(n,i,t&&t.url?t.url:null);let l=((performance.now()-o)/1e3).toFixed(1);st(`${a.length} ${a.length===1?"Teil":"Teile"} geladen (${l} s)`),WA(n),Bn=n,rC(),Qo()}catch(a){console.error(a),st("Fehler: "+a.message,4e3)}finally{Ss()}}function Zx(n,e=!1){let t=[],i=(s,r,o)=>{let a=s.name||"";if(e&&(s.meshes||[]).length){let l=[],c=[],h=0,u=null;for(let d of s.meshes){let m=n.meshes[d],x=new Ct;x.setAttribute("position",new at(m.attributes.position.array,3)),x.setIndex(new at(m.index.array,1)),l.push(x),u=u||m.color||null;for(let g of m.brep_faces||[])c.push({first:g.first+h,last:g.last+h,color:null});h+=m.index.array.length/3}let f=l.length===1?l[0]:Nd(l);t.push({name:a||r||`Teil ${t.length+1}`,path:o,geometry:Up(f,c),color:u,faceColors:null,brepFaces:c})}for(let l of e?[]:s.meshes||[]){let c=n.meshes[l],h=new Ct;h.setAttribute("position",new at(c.attributes.position.array,3)),c.attributes.normal&&h.setAttribute("normal",new at(c.attributes.normal.array,3)),h.setIndex(new at(c.index.array,1)),c.attributes.normal||h.computeVertexNormals(),t.push({name:c.name||a||r||`Teil ${t.length+1}`,path:o,geometry:h,color:c.color||null,faceColors:c.brep_faces&&c.brep_faces.some(u=>u.color)?c.brep_faces:null,brepFaces:c.brep_faces||null})}for(let l of s.children||[])i(l,l.name||r,l.name?o.concat([l.name]):o)};return i(n.root,n.root.name,n.root.name?[n.root.name]:[]),t}var wx=[9413567,13215339,8369050,11898815,12554127,9420735,10724259];function Ex(n){return new Ma({color:n,metalness:.05,roughness:.55,side:hn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function wA(n){Kx(),n.forEach((e,t)=>{let i=e.color?new Oe(e.color[0],e.color[1],e.color[2]):new Oe(wx[t%wx.length]),s=Ex(i),r=e.geometry;if(e.faceColors){let l=[s],c=new Map;for(let h of e.faceColors){let u=0;if(h.color){let f=h.color.join(",");c.has(f)||(c.set(f,l.length),l.push(Ex(new Oe(h.color[0],h.color[1],h.color[2])))),u=c.get(f)}r.addGroup(h.first*3,(h.last-h.first+1)*3,u)}s=l}r.computeBoundingBox();let o=new zn(r,s);o.userData.partIndex=t,Uu.add(o);let a=r.boundingBox.getCenter(new D);W.parts.push({id:"p"+t,path:e.path||[],mesh:o,name:e.name,color:i.clone(),origColor:i.clone(),visible:!0,transparent:!1,center:a,edges:null,brepFaces:e.brepFaces||null})}),W.modelBox.setFromObject(Uu),W.modelBox.getCenter(W.modelCenter),W.modelSize=Math.max(W.modelBox.getSize(new D).length(),.001),TA(),RA(),Al(),jo(),ei(),zr(),Kp("iso"),W.edges&&Gu()}function EA(n){let e=Math.max(n,.001)/20,t=Math.pow(10,Math.floor(Math.log10(e)));for(let i of[1,2,5,10])if(i*t>=e*.999)return i*t;return 10*t}function TA(){let n=W.modelBox.getSize(new D),e=Math.max(n.x,n.y),t=EA(e),i=Math.max(2,Math.ceil(e*2/t/2)*2);bt=new Ia(i*t,i,3818064,2764858),bt.rotation.x=Math.PI/2,bt.position.set(W.modelCenter.x,W.modelCenter.y,W.modelBox.min.z-.01),bt.visible=U("#tg-grid").checked,document.body.classList.contains("light-bg")&&(bt.material.color=new Oe(13883615)),Mn.add(bt);let s=`${t.toLocaleString("de-DE")} mm`;U("#grid-step").textContent=`(${s})`,U("#grid-badge").textContent=`Raster ${s}`,Tl()}function Tl(){U("#grid-badge").hidden=!(bt&&bt.visible)}function Kx(){try{_s.length=0,ui="rep"}catch{}In(null),Qp();for(let n of W.parts)n.mesh.geometry.dispose(),(Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]).forEach(e=>e.dispose()),n.edges&&(n.edges.geometry.dispose(),n.edges.material.dispose()),n.origGeometry&&n.origGeometry!==n.mesh.geometry&&n.origGeometry.dispose(),n.repGeometry&&n.repGeometry!==n.mesh.geometry&&n.repGeometry.dispose();Uu.clear(),W.parts=[],XA.clear(),bt&&(Mn.remove(bt),bt.geometry.dispose(),bt=null),U("#grid-step").textContent="",Tl(),U("#sl-explode2").value=0,W.explode=0,W.tree=null,W.units=[]}var Tx=0;function Gu(){let n=++Tx,e=0,t=()=>{if(n!==Tx)return;let i=performance.now()+25;for(;e<W.parts.length&&performance.now()<i;){let s=W.parts[e++];if(!s.edges){let r=new ya(s.mesh.geometry,28),o=new Ui({color:1053722,transparent:!0,opacity:.75});s.edges=new Is(r,o),s.edges.raycast=()=>{},s.mesh.add(s.edges),Ai(s)}s.edges.visible=W.edges}Tt(),e<W.parts.length&&setTimeout(t,0)};t()}function Jx(n){return Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]}function Ai(n){let e=W.section.on?[wl]:[],t=W.xray||n.transparent;for(let i of Jx(n))i.transparent=t,i.opacity=t?.28:1,i.depthWrite=!t,i.emissive.setHex(vl.has(n)?2056104:0),i.clippingPlanes=e,i.needsUpdate=!0;n.edges&&(n.edges.material.clippingPlanes=e,n.edges.material.color.setHex(vl.has(n)?5088255:1053722),n.edges.visible=W.edges,n.edges.material.opacity=t?.3:.75),n.mesh.visible=n.visible,n.mesh.renderOrder=t?1:0}function Al(){W.parts.forEach(Ai),Tt()}var vl=new Set;function Ci(n){return n?n.mesh?[n]:n.all:[]}function In(n){let e=[...vl];W.selected=n,vl=new Set(Ci(n));for(let t of e)Ai(t);for(let t of vl)Ai(t);U("#selection-chip").hidden=!n||W.measuring,n&&(U("#selection-name").textContent=n.mesh?n.name:`${n.name} (${n.all.length} Teile)`),Wu(),document.querySelectorAll("#parts-list [data-key]").forEach(t=>t.classList.toggle("sel",!!n&&t.dataset.key===n.id)),Tt()}function jx(n){if(!n||!W.units)return[];if(W.units.includes(n))return[n];let e=new Set(Ci(n));return W.units.filter(t=>Ci(t).every(i=>e.has(i)))}function Wu(){let n=document.getElementById("sel-move");if(!n)return;let e=jx(W.selected),t=e.length>0&&e.every(i=>i.animate&&i.explodeMode!=="fixed");n.textContent=t?"Bewegung: an":"Bewegung: aus",n.classList.toggle("on",t)}function Jo(n){let e=new Mt;for(let t of n)e.expandByObject(t.mesh);return e}var Qx=0;function kp(n,e){return{id:"n"+ ++Qx,name:n,parent:e,children:[],parts:[],all:[],open:!1,explodeMode:"auto"}}function AA(n){return(n||"").trim().split(/\s+/)[0].toLowerCase()}function CA(n){let e=n.map(i=>i.trim().split(/\s+/)),t=[];for(let i=0;i<e[0].length&&e.every(s=>s[i]===e[0][i]);i++)t.push(e[0][i]);return t.join(" ")||n[0]}function RA(){Qx=0;let n=kp("",null);for(let r of W.parts){let o=n;for(let a of r.path){let l=o.children.find(c=>c.name===a);l||(l=kp(a,o),o.children.push(l)),o=l}o.parts.push(r)}let e=r=>{r.children.forEach(e);let o=[];for(let a of r.children)!a.children.length&&a.parts.length===1?r.parts.push(a.parts[0]):o.push(a);r.children=o};e(n);let t=r=>{if(r.children.forEach(t),r.parts.length<3)return;let o=new Map;for(let l of r.parts){let c=AA(l.name);o.has(c)||o.set(c,[]),o.get(c).push(l)}if(o.size===1&&!r.children.length)return;let a=[];for(let l of o.values())if(l.length>=2){let c=kp(CA(l.map(h=>h.name)),r);c.parts=l,c.prefix=!0,r.children.push(c)}else a.push(l[0]);r.parts=a};for(t(n);!n.parts.length&&n.children.length===1;)n=n.children[0];n.parent=null;let i=r=>{r.all=r.parts.slice();for(let o of r.children)o.parent=r===n?null:r,i(o),r.all.push(...o.all)};i(n),W.tree=n;for(let r of W.parts)r.center=r.mesh.geometry.boundingBox.getCenter(new D);let s=r=>{let o=r!==n&&!r.children.length&&r.parts.every(a=>a.name===r.name);if(r.prefix||o){r.isUnit=!0,r.center=Jo(r.all).getCenter(new D);return}r.children.forEach(s)};s(n),Yp()}function Yp(){W.units=[];let n=e=>{if(e.isUnit){if(e.split)for(let t of e.all)t.unit=t,t.explodeMode||(t.explodeMode=e.explodeMode||"auto"),t.animate===void 0&&(t.animate=!!e.animate),W.units.push(t);else W.units.push(e),e.all.forEach(t=>t.unit=e);return}for(let t of e.parts)t.unit=t,t.explodeMode=t.explodeMode||"auto",W.units.push(t);e.children.forEach(n)};n(W.tree)}function ey(){let n=[],e=t=>{n.push(t),t.children.forEach(e)};return W.tree&&e(W.tree),n}function PA(n){let e=[],t=n.mesh?IA(n):n.parent;for(;t&&t!==W.tree;)e.push(t),t=t.parent;return e}function IA(n){let e=t=>{if(t.parts.includes(n))return t;for(let i of t.children){let s=e(i);if(s)return s}return null};return e(W.tree)}var Ax=[["#4da3ff","Hellblau"],["#2f6fd6","Blau"],["#8fa3bf","Graublau"],["#2bb673","Gr\xFCn"],["#7fb39a","Mint"],["#f2c94c","Gelb"],["#c9a66b","Sand"],["#f2994a","Orange"],["#eb5757","Rot"],["#bf8f8f","Altrosa"],["#b58fbf","Flieder"],["#9b51e0","Lila"],["#f5f5f5","Wei\xDF"],["#a3a3a3","Grau"],["#4f4f4f","Anthrazit"],["#1c1c1c","Schwarz"]];function LA(n){let e=[...new Set(n.map(o=>"#"+o.color.getHexString()))],i=n.every(o=>o.color.equals(o.origColor))?"orig":e.length===1?e[0]:"mixed",s=Ax.some(([o])=>o===i);return{html:['<option value="orig">Original aus Datei</option>'].concat(i==="mixed"?['<option value="mixed">Gemischt</option>']:[]).concat(Ax.map(([o,a])=>`<option value="${o}">${a}</option>`)).concat(i.startsWith("#")&&!s?[`<option value="${i}">Eigene (${i})</option>`]:[]).concat(['<option value="custom">Eigene Farbe \u2026</option>']).join(""),cur:i,swatch:e.length===1?e[0]:null}}function Cx(n,e){for(let t of n)nm(t,e==="orig"?"#"+t.origColor.getHexString():e);$A()}function DA(n,e,t){let i=LA(t),s=t.some(a=>a.visible),r=t.every(a=>a.transparent),o=i.swatch?`background:${i.swatch}`:"background:conic-gradient(#eb5757,#f2c94c,#2bb673,#4da3ff,#9b51e0,#eb5757)";return{c:i,html:`
      <div class="prow"><span class="swatch" style="${o}"></span><span class="pname"></span>${e?`<span class="pcount">${e}</span>`:""}
        <button class="eye tr ${r?"on":""}" aria-label="Transparenz">${UA}</button>
        <button class="eye vis" aria-label="Sichtbarkeit">${s?NA:FA}</button></div>
      <div class="pcolor"><span>Farbe</span><select class="csel">${i.html}</select><input type="color" class="cpick" value="${i.swatch||"#888888"}"></div>`}}function Rx(n,e,t,i){let{c:s,html:r}=DA(e,i.mesh?0:t.length,t);n.insertAdjacentHTML("beforeend",r),n.querySelector(":scope > .prow .pname").textContent=e;let o=n.querySelector(":scope > .pcolor .csel");o.value=s.cur;let a=n.querySelector(":scope > .pcolor .cpick");o.onchange=()=>{if(o.value==="custom"){a.click(),o.value=s.cur;return}o.value!=="mixed"&&(Cx(t,o.value),ei())},a.onchange=()=>{Cx(t,a.value),ei()},n.querySelector(":scope > .prow .pname").onclick=()=>{In(i),Ks(Jo(t))},n.querySelector(":scope > .prow .tr").onclick=()=>{let l=!t.every(c=>c.transparent);t.forEach(c=>{c.transparent=l,Ai(c)}),ei(),Tt()},n.querySelector(":scope > .prow .vis").onclick=()=>{let l=!t.some(c=>c.visible);t.forEach(c=>{c.visible=l,Ai(c)}),ei(),vs(),Tt()}}function ei(){let n=U("#parts-list"),e=U("#sheet-parts").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(i,s,r)=>{for(let o of i.children){let a=document.createElement("li");if(a.className="grp"+(o.all.some(l=>l.visible)?"":" off"),a.dataset.key=o.id,a.style.setProperty("--depth",r),a.insertAdjacentHTML("beforeend",`<button class="chev" aria-label="Aufklappen">${o.open?"\u25BE":"\u25B8"}</button>`),Rx(a,o.name,o.all,o),a.querySelector(".chev").onclick=()=>{o.open=!o.open,ei()},W.selected===o&&a.classList.add("sel"),s.appendChild(a),o.open){let l=document.createElement("ul");l.className="sub",a.appendChild(l),t(o,l,r+1)}}for(let o of i.parts){let a=document.createElement("li");a.className=(o.visible?"":"off")+(W.selected===o?" sel":""),a.dataset.key=o.id,Rx(a,o.name,[o],o),s.appendChild(a)}};t(W.tree,n,0),U("#sheet-parts").scrollTop=e}var NA='<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',UA='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".35"/></svg>',FA='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2"/></svg>';function Fu(){let n=new Mt;for(let e of W.parts)e.visible&&n.expandByObject(e.mesh);return n.isEmpty()?W.modelBox.clone():n}function Zp(){let n=new Mt;for(let e of W.parts)e.visible&&n.union(e.mesh.geometry.boundingBox);return n.isEmpty()?W.modelBox.clone():n}function vs(){if(!W.parts.length){U("#file-info").textContent="";return}let n=Zp().getSize(new D),e=i=>(i>=100?i.toFixed(0):i.toFixed(1)).replace(".",","),t=W.parts.filter(i=>i.visible).length;U("#file-info").textContent=`${e(n.x)} \xD7 ${e(n.y)} \xD7 ${e(n.z)} mm \xB7 ${t}/${W.parts.length} Teile`}var ty={iso:[1,-1.2,.9],front:[0,-1,1e-4],back:[0,1,1e-4],top:[0,-1e-4,1],bottom:[0,-1e-4,-1],left:[-1,0,1e-4],right:[1,0,1e-4]},Ou=new D(...ty.iso).normalize();function Kp(n){if(n==="fit"){Ks(Fu());return}Ou=new D(...ty[n]).normalize(),Ks(Fu(),Ou)}function Ks(n,e){if(n.isEmpty())return;let t=n.getCenter(new D),i=Math.max(n.getSize(new D).length()/2,.5),s=e||ut.position.clone().sub(Lt.target).normalize(),r=Vn.degToRad(It.fov/2),o=Math.atan(Math.tan(r)*It.aspect),a=i/Math.sin(Math.min(r,o))*1.08;It.position.copy(t).addScaledVector(s,a),It.near=Math.max(a/1e3,.01),It.far=a*100,It.updateProjectionMatrix(),it.position.copy(It.position),it.zoom=1,Nr=i*1.15/Math.min(1,window.innerWidth/window.innerHeight),Cl(),Lt.target.copy(t),ut.lookAt(t),Lt.update(),Tt()}var Nr=100;function Cl(){let n=window.innerWidth/window.innerHeight,e=Nr;it.left=-e*n,it.right=e*n,it.top=e,it.bottom=-e,it.updateProjectionMatrix()}function Jp(n){let e=Lt.target.clone(),t=ut;if(ut=n?it:It,ut.position.copy(t.position),ut.quaternion.copy(t.quaternion),n)Nr=t.position.distanceTo(e)*Math.tan(Vn.degToRad(It.fov/2)),it.zoom=1,Cl();else{let r=(it.top-it.bottom)/it.zoom/2/Math.tan(Vn.degToRad(It.fov/2));It.position.copy(e).addScaledVector(t.position.clone().sub(e).normalize(),r)}let i=Lt.autoRotate;Lt.dispose(),Lt=$x(ut,e),Lt.autoRotate=i,Lt.autoRotateSpeed=Ti,Tt()}var jp=["x","y","z"];function Bu(n){return jp.filter(e=>(n||"").includes(e)&&n!=="auto"&&n!=="fixed")}function ny(){return W.explode/100*2.4*W.modelSize*.5}function iy(){let n=W.units||[],e=n.filter(s=>s.explodeMode==="fixed"),t=e.length?Jo(e.flatMap(Ci)).getCenter(new D):W.modelCenter,i=W.modelSize*.005;for(let s of n){let r=new D,o=s.center.clone().sub(t),a=s.explodeMode||"auto";if(a==="auto")o.length()<i&&o.set(0,0,1),r.copy(o.normalize());else if(a!=="fixed"){for(let l of Bu(a)){let c={x:0,y:1,z:2}[l],h=o.getComponent(c);r.setComponent(c,Math.abs(h)<i?1:Math.sign(h))}r.lengthSq()===0&&r.set(0,0,1),r.normalize()}s.dir=r}}var Gs=!1,Gp=50,Sl=0,Ws=0,Yi=4,Sn=0,Ml=1;try{Yi=+(localStorage.getItem("oscSpeed")||4),Sn=+(localStorage.getItem("oscHold")||0)}catch{}function ku(){return 60/Yi}function bl(){return ku()+Sn}function OA(){return Math.max(ny(),W.modelSize*.35)}function BA(n){let e=bl()*Ml,t=Sn*Ml,i=ku()*Ml,s=(n%e+e)%e;return s<t?0:.5-.5*Math.cos(2*Math.PI*(s-t)/i)}function kA(n){return n.paused?n.pausedS||0:BA(Ws)}function sy(){return!Gs&&(W.units||[]).some(n=>n.animate&&n.explodeMode!=="fixed")}function ry(){return(Ri||typeof Js<"u"&&Js)&&sy()}function kr(){iy(),Ur()}function Ur(){(W.units||[]).some(i=>!i.dir)&&iy();let n=ny(),e=ry(),t=OA();for(let i of W.units||[]){let s=i.dir.clone();e&&i.animate&&i.explodeMode!=="fixed"?s.multiplyScalar(t*kA(i)):s.multiplyScalar(n);for(let r of Ci(i))r.mesh.position.copy(s)}Tt()}function oy(n,e){for(let t of n)t.explodeMode=e,e==="fixed"&&(t.animate=!1);kr(),zr(),Wu()}function Px(n){let e=n.map(s=>s.explodeMode||"auto"),t=s=>{let r=e.filter(s).length;return r===e.length?"on":r?"part":""},i=(s,r,o)=>`<button class="chip ${o}" data-k="${s}">${r}</button>`;return`<div class="chips">${i("auto","Auto",t(s=>s==="auto"))}${jp.map(s=>i(s,s.toUpperCase(),t(r=>Bu(r).includes(s)))).join("")}${i("fixed","Fixiert",t(s=>s==="fixed"))}</div>`}function Ix(n,e){n.querySelectorAll(".chips .chip").forEach(t=>t.onclick=()=>{let i=t.dataset.k;if(i==="auto"||i==="fixed"){oy(e,i);return}let s=e.every(r=>Bu(r.explodeMode).includes(i));for(let r of e){let o=Bu(r.explodeMode);o=s?o.filter(a=>a!==i):[...new Set([...o,i])],r.explodeMode=o.length?jp.filter(a=>o.includes(a)).join(""):"auto"}kr(),zr()})}function Lx(n,e){n.split=e;for(let t of n.all)t.dir=null;if(!e)for(let t of n.all)t.explodeMode=void 0,t.animate=void 0,t.paused=!1;Yp(),kr(),zr()}function zA(n){return W.units.filter(e=>Ci(e).every(t=>n.all.includes(t)))}function zr(){let n=U("#explode-list");if(!n)return;let e=U("#sheet-explode").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(r,o)=>{for(let a of r.children){if(a.isUnit){a.split?s(a,o):i(a,o);continue}let l=zA(a),c=document.createElement("li");if(c.className="grp",c.innerHTML=`<div class="prow"><button class="chev">${a.open?"\u25BE":"\u25B8"}</button><span class="pname"></span><span class="pcount">${l.length}</span></div>
        <div class="mrow"><span>Alle</span>${Px(l)}</div>`,c.querySelector(".pname").textContent=a.name,Ix(c.querySelector(".mrow"),l),c.querySelector(".chev").onclick=()=>{a.open=!a.open,zr()},c.querySelector(".pname").onclick=()=>In(a),o.appendChild(c),a.open){let h=document.createElement("ul");h.className="sub",c.appendChild(h),t(a,h)}}for(let a of r.parts)i(a,o)},i=(r,o)=>{let a=document.createElement("li"),l=!r.mesh&&r.all.length>1,c=l?`<span class="pcount">${r.all.length} K\xF6rper</span>`:"";a.innerHTML=`<div class="prow"><span class="swatch" style="background:#${Ci(r)[0].color.getHexString()}"></span><span class="pname"></span>${c}
        ${l?'<button class="mini split">Trennen</button>':""}</div>
      <div class="mrow">${Px([r])}</div>
      <label class="anim-row"><input type="checkbox" class="anim" ${r.animate?"checked":""} ${r.explodeMode==="fixed"?"disabled":""}><span>Bewegung</span></label>`,a.querySelector(".pname").textContent=r.name,Ix(a.querySelector(".mrow"),[r]),a.querySelector(".anim").onchange=h=>{r.animate=h.target.checked,r.paused=!1,r.animate&&(Gs=!1),Ur(),Wu(),ef()},l&&(a.querySelector(".split").onclick=()=>Lx(r,!0)),a.querySelector(".pname").onclick=()=>In(r),o.appendChild(a)},s=(r,o)=>{let a=document.createElement("li");a.className="grp",a.innerHTML='<div class="prow"><span class="pname"></span><span class="pcount">getrennt</span><button class="mini join">Verbinden</button></div>',a.querySelector(".pname").textContent=r.name,a.querySelector(".join").onclick=()=>Lx(r,!1),a.querySelector(".pname").onclick=()=>In(r);let l=document.createElement("ul");l.className="sub",a.appendChild(l);for(let c of r.all)i(c,l);o.appendChild(a)};t(W.tree,n),U("#sheet-explode").scrollTop=e}U("#sl-explode2").oninput=n=>{W.explode=+n.target.value,kr()};U("#explode-reset").onclick=()=>oy(W.units,"auto");function jo(){let n=W.section,e=W.modelBox,t={x:0,y:1,z:2}[n.axis],i=new D;i.setComponent(t,n.flip?1:-1);let s=e.min.getComponent(t),r=e.max.getComponent(t),o=s+(r-s)*n.t;wl.normal.copy(i),wl.constant=n.flip?-o:o;let a=l=>l.toFixed(1).replace(".",",");U("#section-pos-label").textContent=`${n.axis.toUpperCase()} = ${a(o)} mm`,Al()}var Dx=new Ra;function Nx(n,e){let t=Vt.domElement.getBoundingClientRect(),i=new Ce((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);Dx.setFromCamera(i,ut);let s=Dx.intersectObjects(W.parts.filter(r=>r.visible).map(r=>r.mesh),!1);for(let r of s)if(!(W.section.on&&wl.distanceToPoint(r.point)<0))return r;return null}function HA(){if(Dr.children.length)for(let n of Dr.children){if(!n.isMesh)continue;let e=ut.isPerspectiveCamera?ut.position.distanceTo(n.position)*.012:(ut.top-ut.bottom)/ut.zoom*.006;n.scale.setScalar(e)}}function Qp(){W.measurePts=[],Dr.children.slice().forEach(n=>{n.geometry.dispose(),n.material.dispose(),Dr.remove(n)}),Tt()}function VA(n){W.measurePts.length>=2&&Qp(),W.measurePts.push(n.clone());let e=new zn(new Sa(1,16,12),new ar({color:16763955,depthTest:!1}));if(e.renderOrder=10,e.position.copy(n),Dr.add(e),W.measurePts.length===2){let[t,i]=W.measurePts,s=new fo(new Ct().setFromPoints([t,i]),new Ui({color:16763955,depthTest:!1}));s.renderOrder=10,Dr.add(s);let r=i.clone().sub(t),o=a=>Math.abs(a).toFixed(2).replace(".",",");U("#measure-chip").innerHTML=`Abstand <b>${o(r.length())} mm</b><br>\u0394X ${o(r.x)} \xB7 \u0394Y ${o(r.y)} \xB7 \u0394Z ${o(r.z)}`}else U("#measure-chip").innerHTML="Zweiten Punkt antippen";Tt()}function em(n){W.measuring=n,U("#btn-measure").classList.toggle("on",n),U("#measure-chip").hidden=!n,U("#measure-chip").innerHTML="Ersten Punkt auf dem Modell antippen",n?In(null):Qp(),U("#selection-chip").hidden=!0}var vn=null,zp=0;Vt.domElement.addEventListener("pointerdown",n=>{if(!n.isPrimary){vn=null;return}vn={x:n.clientX,y:n.clientY,t:performance.now(),multi:!1,fromShow:Ri}});Vt.domElement.addEventListener("pointerdown",n=>{!n.isPrimary&&vn&&(vn.multi=!0)});Vt.domElement.addEventListener("pointerup",n=>{if(vn&&n.isPrimary&&!vn.multi&&vn.fromShow&&Ri){let a=Math.hypot(n.clientX-vn.x,n.clientY-vn.y);if(vn=null,a>10)return;let l=Nx(n.clientX,n.clientY),c=l?W.parts[l.object.userData.partIndex]:null;In(c?c.unit||c:null);return}if(!vn||!n.isPrimary||vn.multi||vn.fromShow)return;let e=Math.hypot(n.clientX-vn.x,n.clientY-vn.y),t=performance.now()-vn.t;if(vn=null,e>10||t>400)return;let i=performance.now(),s=Nx(n.clientX,n.clientY);if(W.measuring){s&&VA(s.point);return}if(i-zp<320){if(zp=0,s){let a=W.parts[s.object.userData.partIndex];Ks(Jo(Ci(a.unit||a)))}else Ks(Fu());return}if(zp=i,!s){In(null);return}let r=W.parts[s.object.userData.partIndex],o=r.unit||r;In(W.selected===o&&o!==r?r:o)});var Rn=null;function Fr(n){if(Rn===n){Ln();return}Ln(),Rn=n,U(`#sheet-${n}`).hidden=!1,U("#sheet-backdrop").hidden=!1,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.toggle("on",e.dataset.sheet===n)),requestAnimationFrame($u)}function $u(){let n=Rn?U(`#sheet-${Rn}`):null,e=window.innerWidth,t=window.innerHeight,i=n?n.offsetHeight:0,s=70;if(n&&e>=900&&document.body.classList.contains("web")){let o=n.offsetWidth+24;for(let a of[It,it])a.setViewOffset(e,t,-o/2,0,e,t),a.updateProjectionMatrix();Tt();return}let r=Math.max(t-i-s,t*.25);for(let o of[It,it]){if(i>0){let a=Math.min(1,Math.max(r/Math.min(e,t)*.95,.3)),l=e*a,c=t*a,h=s+r/2;o.setViewOffset(l,c,(l-e)/2,c/2-h,e,t)}else o.clearViewOffset();o.updateProjectionMatrix()}Tt()}function Ln(){let n=Rn;Rn=null,n&&requestAnimationFrame($u),document.querySelectorAll(".sheet").forEach(e=>e.hidden=!0),U("#sheet-backdrop").hidden=!0,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.remove("on"))}U("#sheet-backdrop").addEventListener("click",Ln);document.querySelectorAll(".sheet").forEach(n=>{let e=null;n.addEventListener("touchstart",t=>{e=n.scrollTop<=0?t.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",t=>{if(e===null)return;let i=t.touches[0].clientY-e;i>0&&(n.style.transform=`translateY(${i}px)`)},{passive:!0}),n.addEventListener("touchend",t=>{if(e===null)return;let i=t.changedTouches[0].clientY-e;n.style.transform="",i>80&&Ln(),e=null})});document.querySelectorAll("#bottombar button").forEach(n=>n.addEventListener("click",()=>{if(n.dataset.sheet){if(n.dataset.sheet!=="parts"&&n.dataset.sheet!=="view"&&!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}if(n.dataset.sheet==="video"&&Sy(),Fr(n.dataset.sheet),Rn==="compiler"||Rn==="print")for(let e of W.parts)fm(e,Rn==="compiler"?"ruleMarks":"formMarks");n.dataset.sheet==="compiler"&&Rn==="compiler"&&mC(),n.dataset.sheet==="print"&&Rn==="print"&&Lr()}else if(n.dataset.action==="open"){if(Rn==="open"){Ln();return}Pl(),Fr("open")}else if(n.dataset.action==="measure"){if(Ln(),!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}em(!W.measuring)}}));function ay(){U("#file-input").value="",U("#file-input").click()}U("#btn-open-empty").onclick=ay;U("#btn-open-file").onclick=()=>{Ln(),ay()};U("#btn-open-examples").onclick=()=>Fr("examples");U("#file-input").addEventListener("change",async n=>{let e=n.target.files[0];if(!e)return;Pi(`Lese ${e.name} \u2026`);let t=await e.arrayBuffer();Vu(e.name,t)});document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>Kp(n.dataset.view));U("#tg-edges").onchange=n=>{W.edges=n.target.checked,W.edges?Gu():Al()};U("#tg-xray").onchange=n=>{W.xray=n.target.checked,Al()};U("#tg-ortho").onchange=n=>Jp(n.target.checked);U("#tg-grid").onchange=n=>{bt&&(bt.visible=n.target.checked),Tl(),Tt()};U("#tg-section").onchange=n=>{W.section.on=n.target.checked,jo()};document.querySelectorAll("#section-axis button").forEach(n=>n.onclick=()=>{document.querySelectorAll("#section-axis button").forEach(e=>e.classList.toggle("on",e===n)),W.section.axis=n.dataset.axis,W.section.on||(W.section.on=!0,U("#tg-section").checked=!0),jo()});U("#sl-section").oninput=n=>{W.section.t=+n.target.value/1e3,W.section.on||(W.section.on=!0,U("#tg-section").checked=!0),jo()};U("#tg-section-flip").onchange=n=>{W.section.flip=n.target.checked,jo()};U("#sel-close").onclick=()=>In(null);U("#sel-hide").onclick=()=>{let n=Ci(W.selected);n.length&&(In(null),n.forEach(e=>{e.visible=!1,Ai(e)}),ei(),vs(),Tt())};U("#sel-isolate").onclick=()=>{let n=Ci(W.selected);if(!n.length)return;let e=new Set(n);W.parts.forEach(t=>{t.visible=e.has(t),Ai(t)}),ei(),vs(),Ks(Jo(n))};U("#sel-move").onclick=()=>{let n=jx(W.selected);if(!n.length)return;let e=!n.every(t=>t.animate&&t.explodeMode!=="fixed");for(let t of n)t.animate=e,t.paused=!1,e&&t.explodeMode==="fixed"&&(t.explodeMode="auto");kr(),zr(),Wu(),e&&!Ri&&st("Bewegung l\xE4uft in der Drehansicht")};U("#sel-transp").onclick=()=>{let n=Ci(W.selected);if(!n.length)return;let e=!n.every(t=>t.transparent);n.forEach(t=>{t.transparent=e,Ai(t)}),ei(),Tt()};U("#sel-color").onclick=()=>{let n=W.selected;if(!n)return;PA(n).forEach(t=>t.open=!0),ei(),Rn!=="parts"&&Fr("parts");let e=document.querySelector(`#parts-list [data-key="${n.id}"]`);e&&e.scrollIntoView({block:"center"})};U("#parts-show-all").onclick=()=>{W.parts.forEach(n=>{n.visible=!0,Ai(n)}),ei(),vs(),Tt()};var GA=U("#examples-list");for(let n of Wx){let e=document.createElement("li");e.innerHTML='<span class="pname"></span><span class="meta"></span>',e.querySelector(".pname").textContent=n.title,e.querySelector(".meta").textContent=n.file.split(".").pop().toUpperCase(),e.onclick=()=>Xu("examples/"+encodeURIComponent(n.file),n.file,!0),GA.appendChild(e)}U("#btn-examples-empty").onclick=()=>Fr("examples");Wx.length||(U("#btn-examples-empty").hidden=!0,U("#btn-open-examples").hidden=!0);async function Xu(n,e,t){Ln(),Pi(`Lade ${e} \u2026`);try{let i=await fetch(n);if(!i.ok)throw new Error("HTTP "+i.status);await Vu(e,await i.arrayBuffer(),t?{url:n}:null)}catch(i){Ss(),st("Konnte Datei nicht laden: "+i.message,4e3)}}function Pi(n){U("#loading").hidden=!1,tm(n)}function tm(n){U("#loading-text").textContent=n}function Ss(){U("#loading").hidden=!0}var Ux=0;function st(n,e=2200){let t=U("#toast");t.textContent=n,t.hidden=!1,clearTimeout(Ux),Ux=setTimeout(()=>t.hidden=!0,e)}window.openIntentFile=n=>Xu("/__intent?ts="+Date.now(),n||"Datei");window.handleBack=()=>Rn?(Ln(),!0):W.measuring?(em(!1),!0):W.selected?(In(null),!0):!1;if(window.AndroidBridge&&window.AndroidBridge.pendingFileName){let n=window.AndroidBridge.pendingFileName();n&&window.openIntentFile(n)}var ly=!!window.AndroidBridge;document.body.classList.toggle("web",!ly);ly||(window.addEventListener("dragover",n=>{n.preventDefault(),document.body.classList.add("drop")}),window.addEventListener("dragleave",n=>{n.relatedTarget||document.body.classList.remove("drop")}),window.addEventListener("drop",async n=>{n.preventDefault(),document.body.classList.remove("drop");let e=n.dataTransfer.files&&n.dataTransfer.files[0];e&&(Ln(),Pi(`Lese ${e.name} \u2026`),Vu(e.name,await e.arrayBuffer()))}),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.target.closest("input,select,textarea")&&window.handleBack()}),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude|claudeusercontent/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__cad={state:W,loadUrl:Xu,setView:Kp};var Bn="";function cy(n){return"colors:"+n}function WA(n){try{let e=JSON.parse(localStorage.getItem(cy(n))||"null");if(!e)return;for(let t of W.parts)e[t.name]&&nm(t,e[t.name]);ei()}catch{}}function $A(){if(!Bn)return;let n={};for(let e of W.parts)e.color.equals(e.origColor)||(n[e.name]="#"+e.color.getHexString());try{localStorage.setItem(cy(Bn),JSON.stringify(n))}catch{}}function nm(n,e){n.color.set(e);for(let t of Jx(n))t.color.set(e);Tt()}var XA=new Map,ot={material:"pla",printer:"a1",infill:15,showOverhang:!1,ruleProfile:"loose",ruleValues:null,showRules:!0};try{Object.assign(ot,JSON.parse(localStorage.getItem("printSettings")||"{}"))}catch{}function qA(){let n=U("#pr-material"),e=U("#pr-printer"),t=U("#pr-infill");n.innerHTML=ul.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),e.innerHTML=fl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),t.innerHTML=J_.map(s=>`<option value="${s}">${s} %${s===100?" (massiv)":""}</option>`).join(""),n.value=ot.material,e.value=ot.printer,t.value=String(ot.infill),U("#tg-overhang").checked=!!ot.showOverhang;let i=()=>{ot.material=n.value,ot.printer=e.value,ot.infill=+t.value;let s=ul.find(o=>o.id===ot.material),r=fl.find(o=>o.id===ot.printer);if(s.tech!==r.tech){let o=fl.find(a=>a.tech===s.tech);ot.printer=o.id,e.value=o.id,st(`Drucker auf ${o.name} umgestellt (passend zu ${s.name})`)}U("#pr-infill-row").hidden=s.tech==="sla";try{localStorage.setItem("printSettings",JSON.stringify(ot))}catch{}Lr()};n.onchange=e.onchange=t.onchange=i,U("#tg-overhang").onchange=s=>{ot.showOverhang=s.target.checked;try{localStorage.setItem("printSettings",JSON.stringify(ot))}catch{}im()},U("#pr-infill-row").hidden=ul.find(s=>s.id===ot.material).tech==="sla",Wp()}function zu(){return{...Ar[ot.ruleProfile]||Ar.loose,...ot.ruleValues||{}}}function Lu(){try{localStorage.setItem("printSettings",JSON.stringify(ot))}catch{}}function Wp(){let n=U("#pr-rules");n.innerHTML=Object.entries(Ar).map(([t,i])=>`<option value="${t}">${i.name}</option>`).join(""),n.value=ot.ruleProfile in Ar?ot.ruleProfile:"loose",U("#tg-rules").checked=ot.showRules!==!1;let e=zu();U("#pr-rule-fields").innerHTML=rx.map(([t,i,s,r])=>`<div class="toggle-row"><span>${i}</span><span><input type="number" min="0" step="${r}" data-k="${t}" value="${e[t]}"> ${s}</span></div>`).join(""),U("#pr-rule-fields").querySelectorAll("input").forEach(t=>t.onchange=()=>{let i=parseFloat(t.value.replace(",","."));if(!isFinite(i)||i<0){t.value=zu()[t.dataset.k];return}ot.ruleValues={...ot.ruleValues||{},[t.dataset.k]:i},Lu(),Lr()}),n.onchange=()=>{ot.ruleProfile=n.value,ot.ruleValues=null,Lu(),Wp(),Lr()},U("#pr-rules-reset").onclick=()=>{ot.ruleValues=null,Lu(),Wp(),Lr()},U("#tg-rules").onchange=t=>{ot.showRules=t.target.checked,Lu(),im()}}qA();var Hp=0;function Lr(){if(!W.parts.length)return;let n=++Hp,e=ul.find(l=>l.id===ot.material),t=fl.find(l=>l.id===ot.printer),i=e.id+"|"+t.id,s=Ms(),r=[];U("#pr-parts").innerHTML='<li class="pr-wait">Analysiere Teile \u2026</li>',U("#pr-total").innerHTML="";let o=0,a=()=>{if(n!==Hp)return;let l=performance.now();for(;o<s.length&&performance.now()-l<40;){let f=s[o++],d=f.print&&f.print.key===i?f.print:null;if(!d){try{d=j_(f.mesh.geometry,e,t)}catch(m){console.error(m),d=null}d&&(d.key=i,f.print=d)}d&&r.push({p:f,r:d})}if(U("#pr-parts").firstChild&&(U("#pr-parts").firstChild.textContent=`Analysiere Teile \u2026 ${o}/${s.length}`),o<s.length){setTimeout(a,0);return}let c=zu(),h=JSON.stringify(c),u=Iu(r);for(let{p:f,r:d}of r){if(e.tech!=="fdm"||u.get(f)!=="printed"){d.rules=null,d.rulesKey=null;continue}if(d.rulesKey!==h){try{d.rules=ox(f.mesh.geometry,f.brepFaces,d.thickness,c)}catch(m){console.error(m),d.rules=null}d.rulesKey=h}}Pn={results:r,mat:e,printer:t,interference:null,shown:s,prof:c},YA(r,e,t),im(),setTimeout(()=>{n===Hp&&ZA(r)},0)};setTimeout(a,30)}var Fx={ok:{cls:"ok",text:"Gut druckbar"},warn:{cls:"warn",text:"Druckbar mit Einschr\xE4nkungen"},bad:{cls:"bad",text:"Problematisch"}};function YA(n,e,t){let s=Zp().getSize(new D),r=0,o=0,a=0;for(let{r:m}of n){r+=m.facts.volume;let x=dl(m.facts,e,ot.infill);o+=x.grams,a+=x.solid}let l=m=>{let x=[m.level,m.rules?m.rules.level:"ok"];return x.includes("bad")?"bad":x.includes("warn")?"warn":"ok"},c=n.some(m=>l(m.r)==="bad")?"bad":n.some(m=>l(m.r)==="warn")?"warn":"ok",h=n.reduce((m,x)=>m+(x.r.rules?x.r.rules.findings.filter(g=>g.level!=="ok").length:0),0),u=n.reduce((m,x)=>m+(x.r.rules?x.r.rules.findings.filter(g=>g.level==="ok"&&!g.more).length:0),0),f=e.tech==="sla"?"massiv (Resin)":`${ot.infill} % Infill, 3 W\xE4nde`;U("#pr-total").innerHTML=`
    <div class="pr-badge ${Fx[c].cls}">${Fx[c].text}</div>
    <div class="pr-grid">
      <div><span>Au\xDFenma\xDFe</span><b>${nt(s.x)} \xD7 ${nt(s.y)} \xD7 ${nt(s.z)} mm</b></div>
      <div><span>Gewicht ca.</span><b>${nt(o,o<10?1:0)} g</b><small>${e.name}, ${f}</small></div>
      <div><span>Volumen</span><b>${nt(r/1e3,2)} cm\xB3</b><small>massiv w\xE4ren es ${nt(a,a<10?1:0)} g</small></div>
      <div><span>Teile</span><b>${n.length}</b><small>${t.name}</small></div>
    </div>
    <p class="hint">${e.note}</p>${e.tech==="fdm"?`<p class="hint">Regelwerk (${zu().name}): ${h?`${h} Stelle(n) zu \xE4ndern`:"keine Pflicht\xE4nderungen"}${u?`, ${u} Hinweis(e) auf scharfe Innenecken`:""}.</p>`:'<p class="hint">Regelwerk gilt nur f\xFCr FDM-Druck.</p>'}${Ey()}`;let d=U("#pr-parts");d.innerHTML="";for(let{p:m,r:x}of n){let g=dl(x.facts,e,ot.infill),p=document.createElement("li");p.innerHTML=`
      <div class="pr-head"><span class="swatch" style="background:#${m.color.getHexString()}"></span><span class="pname"></span><span class="pr-dot ${l(x)}"></span></div>
      <div class="pr-facts">${nt(x.size.x)} \xD7 ${nt(x.size.y)} \xD7 ${nt(x.size.z)} mm \xB7 ${nt(g.grams,g.grams<10?1:0)} g \xB7 Wand min. ${nt(x.thickness.p05,1)} mm</div>
      <ul class="pr-issues"></ul>`,p.querySelector(".pname").textContent=m.name;let _=p.querySelector(".pr-issues"),S=x.issues.length?x.issues:[{level:"ok",text:"Keine Probleme gefunden."}];for(let v of S.concat(x.rules?x.rules.findings.map(b=>({...b,rule:!0})):[])){let b=document.createElement("li");b.className=v.level+(v.rule?" rule":""),b.textContent=v.text,_.appendChild(b)}p.querySelector(".pr-head").onclick=()=>{In(m)},d.appendChild(p)}}function im(){for(let n of W.parts){fm(n,"ruleMarks");let e=n.print&&n.print.rules;ot.showRules!==!1&&e&&e.seg.length&&n.visible&&(n.ruleMarks=Ty(n,e.seg,16749824))}for(let n of W.parts){if(n.overhang&&(n.mesh.remove(n.overhang),n.overhang.geometry.dispose(),n.overhang.material.dispose(),n.overhang=null),!ot.showOverhang||!n.print||!n.visible)continue;let e=n.print.overhangMask,t=n.mesh.geometry,i=t.index.array,s=[];for(let a=0;a<e.length;a++)e[a]&&s.push(i[a*3],i[a*3+1],i[a*3+2]);if(!s.length)continue;let r=new Ct;r.setAttribute("position",t.attributes.position),r.setIndex(s);let o=new ar({color:16726832,side:hn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,clippingPlanes:W.section.on?[wl]:[]});n.overhang=new zn(r,o),n.overhang.raycast=()=>{},n.mesh.add(n.overhang)}Tt()}function ZA(n){let e=U("#pr-geo");if(n.length<2){e.innerHTML="";return}let t=n.slice(0,40),i=[],s=0;for(let l=0;l<t.length;l++)for(let c=0;c<t.length;c++){if(l===c)continue;let h=t[l],u=t[c];if(!h.r.facts.box.intersectsBox(u.r.facts.box)||(c>l&&s++,u.r.facts.openEdges>0))continue;let f=Q_(h.p.mesh.geometry,h.r.facts,u.p.mesh.geometry,300);f.share>.01&&i.push({a:h.p,b:u.p,share:f.share})}let r=new Map;for(let l of i){let c=[W.parts.indexOf(l.a),W.parts.indexOf(l.b)].sort((h,u)=>h-u).join("-");(!r.has(c)||r.get(c).share<l.share)&&r.set(c,l)}let o=[...r.values()];if(Pn&&(Pn.interference={pairsChecked:s,overlaps:o.map(l=>({a:l.a.name,b:l.b.name,surfaceShare:+l.share.toFixed(3)}))}),!o.length){e.innerHTML=`<div class="pr-geo-box ok">\u2713 Keine \xDCberschneidungen zwischen den Teilen (${s} Paare gepr\xFCft).</div>`;return}e.innerHTML='<div class="pr-geo-box warn"><b>Teile \xFCberschneiden sich:</b><ul></ul><small>Bei Steck-/Pressverbindungen evtl. gewollt, sonst Toleranz einplanen.</small></div>';let a=e.querySelector("ul");for(let l of o){let c=document.createElement("li");c.textContent=`${l.a.name} \u2194 ${l.b.name} (ca. ${Math.max(1,Math.round(l.share*100))} % der Oberfl\xE4che)`,c.onclick=()=>{In(l.a)},a.appendChild(c)}}var hy="0.9.6",Pn=null;function sm(){let{results:n,mat:e,printer:t,interference:i}=Pn,s=new Map;for(let{p:r}of n){if(!r.compilerCheck)try{r.compilerCheck=gs(r.mesh.geometry,{tol:.01})}catch(o){console.error(o)}r.compilerCheck&&s.set(r,r.compilerCheck)}return Sx({results:n,mat:e,printer:t,ruleProfile:Pn.prof,infill:ot.infill,interference:i,appVersion:hy,sourceFile:Bn+(Ku()?ui==="rep"?" (repariert, Compiler)":" (Original)":""),designBox:Zp(),compilerResults:s})}var $s=null;async function KA(){let n=Pn&&(Pn.shown.length!==Ms().length||Pn.shown.some(t=>!t.visible));if(!Pn||n){n&&Lr(),st("Auswertung l\xE4uft noch \u2026");return}Pi("Erstelle Auswertung \u2026"),await new Promise(t=>setTimeout(t,30));let e;try{e=sm()}finally{Ss()}$s={data:e,md:Mx(e),json:JSON.stringify(e,null,2)},U("#export-preview").textContent=$s.md.slice(0,1500)+($s.md.length>1500?`
\u2026`:""),Fr("export")}var xs=()=>window.AndroidBridge;function Hr(){return(Bn||"modell").replace(/\.[^.]+$/,"")}U("#btn-export").onclick=KA;U("#ex-share").onclick=async()=>{let n=$s.md;if(xs()&&xs().shareText){xs().shareText(`Druck-Auswertung ${Bn}`,n);return}if(navigator.share){try{await navigator.share({title:`Druck-Auswertung ${Bn}`,text:n})}catch{}return}uy(n)};function uy(n){if(xs()&&xs().copyText){xs().copyText(n),st("In die Zwischenablage kopiert");return}navigator.clipboard.writeText(n).then(()=>st("In die Zwischenablage kopiert"),()=>st("Kopieren nicht m\xF6glich"))}U("#ex-copy").onclick=()=>uy($s.md);function rm(n,e,t){if(xs()&&xs().saveFile){xs().saveFile(n,e,t);return}fy(n,new Blob([t],{type:e}))}var Du;async function fy(n,e){try{if(Du===void 0&&(Du=window.claude&&window.claude.use?await window.claude.use("downloads"):null),Du){await Du.save({filename:n,data:e}),st("Gespeichert: "+n);return}}catch(i){console.warn("downloads",i)}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}U("#ex-save-md").onclick=()=>rm(`${Hr()}_druck-auswertung.md`,"text/markdown",$s.md);U("#ex-save-json").onclick=()=>rm(`${Hr()}_druck-auswertung.json`,"application/json",$s.json);window.onNativeToast=n=>st(n);window.__cad.buildReportData=()=>sm();var Ox=[["#1b1f26","Dunkel (Standard)"],["#000000","Schwarz"],["#2b3240","Schiefer"],["#5a6372","Mittelgrau"],["#c9ced6","Hellgrau"],["#ffffff","Wei\xDF"],["#1d2b44","Nachtblau"],["#e8f0fa","Hellblau"]];function Nu(n){Mn.background=new Oe(n),Vt.domElement.style.background=n;let e=Mn.background.getHSL({h:0,s:0,l:0}).l>.5;bt&&(bt.material.color=new Oe(e?13883615:2764858)),document.body.classList.toggle("light-bg",e);try{localStorage.setItem("background",n)}catch{}Or(),Tt()}var om="#1b1f26",Xo=om;function dy(n){Mn.background=new Oe(n),Vt.domElement.style.background=n;let e=Mn.background.getHSL({h:0,s:0,l:0}).l>.5;document.body.classList.toggle("light-bg",e),Or(),Tt()}function Bx(n,e,t){let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=(o,a)=>o>>a&255;return"#"+[16,8,0].map(o=>Math.round(r(i,o)*(1-t)+r(s,o)*t).toString(16).padStart(2,"0")).join("")}function Or(){let n=window.AndroidBridge;if(!n||!n.setBars)return;if(!W.parts.length){n.setBars("","");return}let e="#"+Mn.background.getHexString(),t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-alpha"))||.62,i=document.body.classList.contains("show-mode"),s=i?e:Bx(e,"#14171c",Math.min(1,t+.1)),r=i?e:Bx(e,"#1e232b",Math.min(1,t+.15));n.setBars(s,r)}(()=>{let n=U("#sel-bg"),e="#1b1f26";try{e=localStorage.getItem("background")||e}catch{}let t=()=>{let i=Ox.some(([s])=>s===e);n.innerHTML=Ox.map(([s,r])=>`<option value="${s}">${r}</option>`).join("")+(i?"":`<option value="${e}">Eigene (${e})</option>`)+'<option value="custom">Eigene Farbe \u2026</option>',n.value=e};t(),Xo=e,dy(om),n.onchange=()=>{if(n.value==="custom"){U("#bg-pick").value=e,U("#bg-pick").click(),n.value=e;return}e=n.value,Xo=e,Nu(e)},U("#bg-pick").onchange=i=>{e=i.target.value,Xo=e,t(),Nu(e)},window.__applyChosenBg=()=>{Mn.background.getHexString()!==Xo.slice(1)?Nu(Xo):Or()}})();function qu(){let n=ut===it;U("#fab-ortho").innerHTML=n?jA:JA,U("#fab-ortho").setAttribute("aria-label",n?"Orthografisch (tippen f\xFCr Perspektive)":"Perspektive (tippen f\xFCr orthografisch)"),U("#tg-ortho").checked=n}var JA='<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10"/></svg><small>3D</small>',jA='<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z M5 12h14 M12 5v14"/></svg><small>2D</small>';function py(){W.parts.length&&(Ou=new D(.61,-.61,.5).normalize(),Ks(Fu(),Ou))}U("#fab-center").onclick=py;U("#spin-center").onclick=()=>{py(),am()};U("#fab-ortho").onclick=()=>{Jp(ut!==it),qu()};U("#tg-ortho").addEventListener("change",qu);qu();var Ri=!1;function Rl(n){Ri=n,document.body.classList.toggle("show-mode",n),Ln(),In(null);let e=window.AndroidBridge;Lt.autoRotate=n,Lt.autoRotateSpeed=Ti,n?(am(),my(),Sl=0,Ws=0,Yu()):(W.units||[]).forEach(t=>{t.paused=!1}),Ur(),Or(),!n&&document.body.classList.contains("clean")&&lm(!1),Tt()}U("#fab-spin").onclick=()=>{W.parts.length&&Rl(!0)};var Ti=2;try{Ti=+(localStorage.getItem("spinSpeed")||2)}catch{}U("#sl-spin").value=Ti;function Yu(){U("#v-spin").textContent=`${nt(60/Ti,1)} s`,U("#v-osc").textContent=`${nt(60/Yi,1)} s`,U("#v-hold").textContent=`${nt(Sn,1)} s`,U("#v-zoom").textContent=`${Math.round(gy())} %`}U("#sl-spin").oninput=n=>{Ti=+n.target.value,Lt.autoRotateSpeed=Ti;try{localStorage.setItem("spinSpeed",String(Ti))}catch{}Yu()};U("#sl-osc").value=Yi;U("#sl-hold").value=Sn;function Zu(n,e){let t=bl(),i=(Ws%t+t)%t,s=i<Sn,r=s?Sn?i/Sn:0:(i-Sn)/ku();Yi=n,Sn=e,Ws=s?r*Sn:Sn+r*ku();try{localStorage.setItem("oscSpeed",String(Yi)),localStorage.setItem("oscHold",String(Sn))}catch{}Yu(),Ur()}U("#sl-osc").oninput=n=>Zu(+n.target.value,Sn);U("#sl-hold").oninput=n=>Zu(Yi,+n.target.value);U("#spin-exit").onclick=()=>Rl(!1);function QA(n){let e=Math.round(n/100*.92*255);return"#"+[e,e,e].map(t=>t.toString(16).padStart(2,"0")).join("")}U("#sl-grey2").oninput=n=>{U("#sl-grey").value=n.target.value,U("#sl-grey").oninput({target:U("#sl-grey")})};U("#sl-grey").oninput=n=>{U("#sl-grey2").value=n.target.value;let e=QA(+n.target.value);Xo=e,Nu(e);let t=U("#sel-bg");[...t.options].some(i=>i.value===e)||t.insertAdjacentHTML("afterbegin",`<option value="${e}">Grau (${e})</option>`),t.value=e};function my(){let n=Mn.background.getHSL({h:0,s:0,l:0}).l;U("#sl-grey").value=U("#sl-grey2").value=Math.round(Math.min(1,n/.92)*100)}my();var Xs=null;function am(){Xs={dist:It.position.distanceTo(Lt.target),zoom:it.zoom},U("#sl-zoom").value=0}function gy(){return Xs?ut===it?it.zoom/Xs.zoom*100:Xs.dist/ut.position.distanceTo(Lt.target)*100:100}U("#sl-zoom").oninput=n=>{Xs||am();let e=Math.pow(4,+n.target.value/100);if(ut===it)it.zoom=Xs.zoom*e,it.updateProjectionMatrix();else{let t=ut.position.clone().sub(Lt.target).normalize();ut.position.copy(Lt.target).addScaledVector(t,Xs.dist/e)}Lt.update(),Tt(),Yu()};var kx=!0;function lm(n){document.body.classList.toggle("clean",n),Or(),bt&&(n?(kx=bt.visible,bt.visible=!1):bt.visible=kx&&U("#tg-grid").checked,Tl()),Tt()}U("#spin-clean").onclick=()=>lm(!0);Vt.domElement.addEventListener("pointerdown",()=>{document.body.classList.contains("clean")&&lm(!1)},!0);var eC=window.handleBack;window.handleBack=()=>Ri?(Rl(!1),!0):eC();function zx(n){document.documentElement.style.setProperty("--ui-alpha",(n/100).toFixed(2)),typeof Or=="function"&&Or();try{localStorage.setItem("uiAlpha",String(n))}catch{}}(()=>{let n=62;try{n=+(localStorage.getItem("uiAlpha")||62)}catch{}U("#sl-ui-alpha").value=n,zx(n),U("#sl-ui-alpha").oninput=e=>zx(+e.target.value)})();function Hu(n){return"view:"+n}function tC(){let n=e=>({id:e.id,name:e.name});return{camera:{ortho:ut===it,pos:ut.position.toArray(),target:Lt.target.toArray(),zoom:it.zoom,orthoHalf:Nr},parts:W.parts.map(e=>({name:e.name,visible:e.visible,transparent:e.transparent,color:"#"+e.color.getHexString()})),explode:W.explode,explodeModes:(W.units||[]).map(e=>[e.name,e.explodeMode||"auto",!!e.animate]),splits:ey().filter(e=>e.split).map(e=>e.name),section:{...W.section},edges:W.edges,xray:W.xray,grid:U("#tg-grid").checked}}function nC(n){if(!n)return;n.camera.ortho!==(ut===it)&&(Jp(n.camera.ortho),qu()),Nr=n.camera.orthoHalf||Nr,Cl(),ut.position.fromArray(n.camera.pos),Lt.target.fromArray(n.camera.target),it.zoom=n.camera.zoom||1,it.updateProjectionMatrix(),ut.lookAt(Lt.target),Lt.update();let e=new Map(n.parts.map(s=>[s.name,s]));for(let s of W.parts){let r=e.get(s.name);r&&(s.visible=r.visible,s.transparent=r.transparent,nm(s,r.color))}let t=new Set(n.splits||[]);for(let s of ey())s.isUnit&&(s.split=t.has(s.name));Yp();let i=new Map((n.explodeModes||[]).map(s=>[s[0],s]));for(let s of W.units||[])i.has(s.name)&&(s.explodeMode=i.get(s.name)[1],s.animate=!!i.get(s.name)[2]);W.explode=n.explode||0,U("#sl-explode2").value=W.explode,Object.assign(W.section,n.section||{}),U("#tg-section").checked=W.section.on,U("#sl-section").value=Math.round(W.section.t*1e3),U("#tg-section-flip").checked=W.section.flip,document.querySelectorAll("#section-axis button").forEach(s=>s.classList.toggle("on",s.dataset.axis===W.section.axis)),W.edges=n.edges!==!1,U("#tg-edges").checked=W.edges,W.edges&&Gu(),W.xray=!!n.xray,U("#tg-xray").checked=W.xray,U("#tg-grid").checked=n.grid!==!1,bt&&(bt.visible=U("#tg-grid").checked),Tl(),kr(),jo(),Al(),ei(),zr(),vs()}function _y(){try{return!!localStorage.getItem(Hu(Bn))}catch{return!1}}function cm(){let n=!!Bn&&_y();U("#fab-lock").classList.toggle("on",n),U("#fab-lock").innerHTML=n?sC:iC}var iC='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',sC='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';U("#fab-lock").onclick=()=>{if(W.parts.length){try{_y()?(localStorage.removeItem(Hu(Bn)),st("Ansicht entsperrt")):(localStorage.setItem(Hu(Bn),JSON.stringify(tC())),st("Ansicht gespeichert \u2013 wird beim n\xE4chsten \xD6ffnen dieser Datei wiederhergestellt",3e3))}catch{st("Speichern nicht m\xF6glich")}cm()}};function rC(){cm();try{let n=JSON.parse(localStorage.getItem(Hu(Bn))||"null");n&&(nC(n),st("Gesperrte Ansicht geladen"))}catch{}}cm();var oC=12,aC=200*1024*1024;function lC(){return new Promise((n,e)=>{let t=indexedDB.open("jannis-cad",1);t.onupgradeneeded=()=>t.result.createObjectStore("recent",{keyPath:"name"}),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function El(n,e){let t=await lC();return new Promise((i,s)=>{let r=t.transaction("recent",n),o=e(r.objectStore("recent"));r.oncomplete=()=>i(o&&o.result!==void 0?o.result:o),r.onerror=()=>s(r.error)})}async function xy(){try{return(await El("readonly",e=>e.getAll())||[]).sort((e,t)=>t.time-e.time)}catch{return[]}}async function cC(n,e,t){try{await El("readwrite",o=>o.put({name:n,time:Date.now(),size:e?e.byteLength:0,data:e,url:t}));let i=await xy(),s=0,r=[];i.forEach((o,a)=>{s+=o.size,(a>=oC||a>0&&s>aC)&&r.push(o.name)}),r.length&&await El("readwrite",o=>r.forEach(a=>o.delete(a)))}catch(i){console.warn("recent",i)}Pl()}async function hC(n){Pi(`Lade ${n} \u2026`);try{let e=await El("readonly",t=>t.get(n));if(!e)throw new Error("nicht mehr gespeichert");if(e.url){await Xu(e.url,n,!0);return}await Vu(n,e.data.slice(0),null)}catch(e){Ss(),st("Konnte Datei nicht laden: "+e.message,4e3)}}function uC(n){let e=Math.round((Date.now()-n)/6e4);if(e<1)return"gerade eben";if(e<60)return`vor ${e} min`;let t=Math.round(e/60);return t<24?`vor ${t} h`:new Date(n).toLocaleDateString("de-DE")}function fC(n){return n?n>1048576?nt(n/1048576,1)+" MB":Math.max(1,Math.round(n/1024))+" KB":"Beispiel"}async function Pl(){let n=await xy();for(let e of[U("#recent-start"),U("#recent-open")]){e.innerHTML="";for(let t of n){let i=document.createElement("li");i.innerHTML=`<svg viewBox="0 0 24 24" class="ficon"><path d="M6 2h8l4 4v16H6z M14 2v4h4"/></svg>
        <div class="rmeta"><span class="rname"></span><small>${uC(t.time)} \xB7 ${fC(t.size)}</small></div>
        <button class="rdel" aria-label="Aus Liste entfernen">\u2715</button>`,i.querySelector(".rname").textContent=t.name,i.onclick=()=>{Ln(),hC(t.name)},i.querySelector(".rdel").onclick=async s=>{s.stopPropagation(),await El("readwrite",r=>r.delete(t.name)),Pl()},e.appendChild(i)}e.previousElementSibling.hidden=!n.length}}document.body.classList.add("no-model");Pl();var Js=!1,$p=!1,Kt=null,Hx={gif:[[360,"Klein (360 px)"],[480,"Mittel (480 px)"],[640,"Gro\xDF (640 px)"]],mp4:[[720,"720 px"],[1080,"1080 px"]]},qs="mp4",Yo="loop",Br=10;try{Yo=localStorage.getItem("recMode")||"loop",Br=+(localStorage.getItem("recSeconds")||10)}catch{}function yy(){let n=qs==="gif"?15:60,e=qs==="gif"?40:120,t=U("#rec-rotate").checked,i=60/Ti,s=sy();if(Yo==="free"){let u=Math.min(Br,e),f=Math.round(u*n);return{mode:"free",period:i,fps:n,frames:f,seconds:f/n,turns:t?u/i:0,swings:s?u/bl():0,scale:1,anim:s,rotate:t,capped:Br>e}}let r=1,o=0,a=1,l=i;if(!t)l=s?bl():2,r=0,o=s?1:0;else if(s){let u=bl(),f=null;for(let d=1;d<=6&&d*i<=e+1e-6;d++){let m=Math.max(1,Math.round(d*i/u)),x=d*i/(m*u);if(Math.abs(x-1)<=.04){f={k:d,n:m,sc:x};break}(!f||Math.abs(x-1)<Math.abs(f.sc-1))&&(f={k:d,n:m,sc:x,approx:!0})}if(f.approx){let d=Math.max(1,Math.round(i/u));f={k:1,n:d,sc:i/(d*u)}}r=f.k,o=f.n,a=f.sc}let c=t?r*i:l,h=Math.min(Math.round(c*n),Math.round(e*n));return{mode:"loop",period:i,fps:n,frames:h,seconds:h/n,turns:r,swings:o,scale:a,anim:s,rotate:t,capped:h<Math.round(c*n)}}function vy(){U("#rec-size").innerHTML=Hx[qs].map(([n,e])=>`<option value="${n}">${e}</option>`).join(""),U("#rec-size").value=String(Hx[qs][qs==="gif"?1:0][0]),js()}function js(){let n=yy();U("#rec-len-row").hidden=Yo!=="free",U("#rec-seconds").max=qs==="gif"?40:120,U("#v-seconds").textContent=`${Math.min(Br,+U("#rec-seconds").max)} s`,document.querySelectorAll("#rec-mode button").forEach(t=>t.classList.toggle("on",t.dataset.m===Yo));let e;n.mode==="free"?(e=`${nt(n.seconds,0)} s, ${n.fps} fps, ${n.frames} Bilder.`,n.rotate&&(e+=` Kamera: ${nt(n.turns,2)} Umdrehungen.`),n.anim&&(e+=` ${nt(n.swings,1)} Bewegungen.`),n.capped&&(e+=" GIF h\xF6chstens 40 s.")):(e=n.rotate?`${n.turns===1?"Eine Umdrehung":n.turns+" Umdrehungen"} = ${nt(n.seconds,1)} s, ${n.fps} fps, ${n.frames} Bilder.`:`Ohne Drehung: ${nt(n.seconds,1)} s, ${n.fps} fps.`,n.anim&&n.rotate&&(e+=` ${n.swings} Bewegung${n.swings===1?"":"en"} im Loop`,e+=Math.abs(n.scale-1)>.002?` (Bewegung f\xFCr nahtlosen Loop um ${nt(Math.abs(n.scale-1)*100,1)} % ${n.scale>1?"verlangsamt":"beschleunigt"}).`:"."),!n.anim&&!n.rotate&&(e+=" Nichts bewegt sich \u2013 Kamera drehen oder Bewegung einschalten."),n.capped&&(e+=" Auf Maximall\xE4nge gek\xFCrzt, Loop dadurch nicht nahtlos.")),U("#rec-meta").textContent=e,U("#v-spin2").textContent=`${nt(60/Ti,1)} s`,U("#v-osc2").textContent=`${nt(60/Yi,1)} s`,U("#v-hold2").textContent=`${nt(Sn,1)} s`}document.querySelectorAll("#rec-format button").forEach(n=>n.onclick=()=>{qs=n.dataset.f,document.querySelectorAll("#rec-format button").forEach(e=>e.classList.toggle("on",e===n)),vy()});document.querySelectorAll("#rec-mode button").forEach(n=>n.onclick=()=>{Yo=n.dataset.m;try{localStorage.setItem("recMode",Yo)}catch{}js()});U("#rec-seconds").value=Br;U("#rec-seconds").oninput=n=>{Br=+n.target.value;try{localStorage.setItem("recSeconds",String(Br))}catch{}js()};U("#rec-rotate").onchange=js;U("#sl-spin2").oninput=n=>{U("#sl-spin").value=n.target.value,U("#sl-spin").oninput({target:U("#sl-spin")}),js()};U("#sl-osc2").oninput=n=>{U("#sl-osc").value=n.target.value,Zu(+n.target.value,Sn),js()};U("#sl-hold2").oninput=n=>{U("#sl-hold").value=n.target.value,Zu(Yi,+n.target.value),js()};function Sy(){Js||(U("#rec-progress").hidden=!0,U("#rec-start").hidden=!1),Kt||(U("#rec-done").hidden=!0),U("#rec-size").options.length||vy(),U("#sl-spin2").value=Ti,U("#sl-osc2").value=Yi,U("#sl-hold2").value=Sn,U("#rec-grid").checked=(()=>{try{let n=localStorage.getItem("recGrid");if(n!==null)return n==="1"}catch{}return!!bt&&U("#tg-grid").checked})(),js(),U("#rec-preview").textContent=Ri?"Schlie\xDFen":"Vorschau"}U("#spin-rec").onclick=()=>{Sy(),Fr("video")};U("#rec-preview").onclick=()=>{if(Ri){Ln();return}W.parts.length&&Rl(!0)};U("#rec-grid").onchange=n=>{try{localStorage.setItem("recGrid",n.target.checked?"1":"0")}catch{}};U("#rec-cancel").onclick=()=>{Js&&($p=!0)};U("#rec-start").onclick=()=>{Kt=null,U("#rec-done").hidden=!0,by(qs,+U("#rec-size").value).catch(n=>{console.error(n),st("Rendern fehlgeschlagen: "+n.message,5e3),My()})};function My(){Js=!1,U("#rec-start").hidden=!1,U("#rec-progress").hidden=!0}var Vx=()=>new Promise(n=>setTimeout(n,0));async function by(n,e){if(n==="mp4"&&typeof VideoEncoder>"u")throw new Error("MP4-Export wird von diesem Ger\xE4t nicht unterst\xFCtzt \u2013 bitte GIF w\xE4hlen");let t=yy(),i=Vt.domElement.getBoundingClientRect(),s=Math.round(e/2)*2,r=Math.round(s*i.height/i.width/2)*2,o=null;if(n==="mp4"){for(let C of["avc1.640033","avc1.4d0033","avc1.42003e","avc1.42001f"])try{if((await VideoEncoder.isConfigSupported({codec:C,width:s,height:r,bitrate:8e6,framerate:t.fps})).supported){o=C;break}}catch{}if(!o)throw new Error("kein passender H.264-Encoder gefunden \u2013 bitte GIF oder kleinere Gr\xF6\xDFe w\xE4hlen")}Js=!0,$p=!1,U("#rec-start").hidden=!0,U("#rec-done").hidden=!0,U("#rec-progress").hidden=!1;let a=U("#rec-bar"),l=U("#rec-label"),c=Vt.getPixelRatio(),h=Vt.getSize(new Ce),u=Lt.target.clone(),f=ut.position.clone(),d=Sl,m=Ws,x=f.clone().sub(u),g=bt?bt.visible:!1;bt&&(bt.visible=U("#rec-grid").checked),Ml=t.scale;let p=0;Vt.setPixelRatio(1),Vt.setSize(s,r,!1);for(let C of[It,it])C.clearViewOffset();It.aspect=s/r,It.updateProjectionMatrix();let _=s/r,S=Nr;it.left=-S*_,it.right=S*_,it.top=S,it.bottom=-S,it.updateProjectionMatrix();let v=document.createElement("canvas");v.width=s,v.height=r;let b=v.getContext("2d",{willReadFrequently:!0}),T=null,y=null,M=null,A=null,E=null;n==="gif"?T=(0,Ko.GIFEncoder)():(A=new o_({target:new jd,video:{codec:"avc",width:s,height:r,frameRate:t.fps},fastStart:"in-memory"}),M=new VideoEncoder({output:(C,L)=>A.addVideoChunk(C,L),error:C=>{E=C}}),M.configure({codec:o,width:s,height:r,bitrate:s>=1e3?16e6:8e6,framerate:t.fps}));let w=new D(0,0,1);try{for(let L=0;L<t.frames;L++){if($p)throw new Error("abgebrochen");if(E)throw E;let R=L/t.fps,F=t.rotate?t.mode==="loop"?2*Math.PI*t.turns*L/t.frames:2*Math.PI*R/t.period:0;if(ut.position.copy(u).add(x.clone().applyAxisAngle(w,-F)),ut.lookAt(u),Sl=d+F,Ws=p+R,Ur(),Vt.render(Mn,ut),n==="gif"){b.drawImage(Vt.domElement,0,0);let B=b.getImageData(0,0,s,r).data;y||(y=(0,Ko.quantize)(B,256,{format:"rgb565"}));let z=(0,Ko.applyPalette)(B,y,"rgb565");T.writeFrame(z,s,r,{palette:L===0?y:void 0,delay:Math.round(1e3/t.fps),repeat:0})}else{let B=new VideoFrame(Vt.domElement,{timestamp:Math.round(L*1e6/t.fps),duration:Math.round(1e6/t.fps)});for(M.encode(B,{keyFrame:L%(t.fps*2)===0}),B.close();M.encodeQueueSize>6;)await new Promise(z=>setTimeout(z,5))}L%3===0&&(a.style.width=`${Math.round(L/t.frames*100)}%`,l.textContent=`Rendere Bild ${L+1} von ${t.frames} \u2026`,await Vx())}l.textContent="Speichere \u2026",await Vx();let C;n==="gif"?(T.finish(),C=new Blob([T.bytes()],{type:"image/gif"})):(await M.flush(),A.finalize(),C=new Blob([A.target.buffer],{type:"video/mp4"})),Kt={blob:C,name:`${Hr()}_${t.mode==="loop"?"loop":Math.round(t.seconds)+"s"}.${n}`,mime:C.type},U("#rec-done-meta").textContent=`${n.toUpperCase()}, ${s} \xD7 ${r} px, ${nt(t.seconds,1)} s, ${nt(C.size/1048576,1)} MB`,U("#rec-done").hidden=!1}catch(C){if(C.message!=="abgebrochen")throw C;st("Rendern abgebrochen")}finally{if(M&&M.state!=="closed")try{M.close()}catch{}Vt.setPixelRatio(c),Vt.setSize(h.x,h.y),It.aspect=h.x/h.y,It.updateProjectionMatrix(),Cl(),$u(),ut.position.copy(f),ut.lookAt(u),Lt.update(),Sl=d,Ml=1,Ws=m,bt&&(bt.visible=g),Ur(),My(),Xx.getDelta()}}async function wy(n,e,t,i){n.fileBegin(e,t);let s=3*256*1024;for(let r=0;r<i.size;r+=s){let o=await new Promise((a,l)=>{let c=new FileReader;c.onload=()=>a(c.result),c.onerror=l,c.readAsDataURL(i.slice(r,r+s))});n.fileChunk(o.slice(o.indexOf(",")+1))}}async function Il(n,e,t){let i=window.AndroidBridge;if(i&&i.fileBegin){await wy(i,n,e,t),i.fileEnd();return}fy(n,t)}U("#rec-save").onclick=()=>{Kt&&Il(Kt.name,Kt.mime,Kt.blob)};U("#rec-share").onclick=()=>{let n=window.AndroidBridge;if(Kt){if(n&&n.fileShareLast){wy(n,Kt.name,Kt.mime,Kt.blob).then(()=>n.fileShareLast());return}navigator.canShare&&navigator.canShare({files:[new File([Kt.blob],Kt.name,{type:Kt.mime})]})?navigator.share({files:[new File([Kt.blob],Kt.name,{type:Kt.mime})]}).catch(()=>{}):st("Teilen nicht verf\xFCgbar \u2013 bitte speichern")}};window.__cad.renderLoop=by;window.__cad.getRec=()=>Kt;function hm(){Ln(),U("#welcome").hidden=!1,U("#welcome .welcome-card").scrollTop=0,U("#welcome-ok").focus({preventScroll:!0})}function um(){U("#welcome").hidden=!0;try{localStorage.setItem("welcomeSeen","1")}catch{}}U("#welcome-ok").onclick=um;U("#welcome").addEventListener("click",n=>{n.target.id==="welcome"&&um()});U("#btn-help-empty").onclick=hm;U("#btn-help-view").onclick=hm;{let n=window.handleBack;window.handleBack=()=>U("#welcome").hidden?n():(um(),!0);let e=!1;try{e=localStorage.getItem("welcomeSeen")==="1"}catch{}e||hm()}var qo=Object.fromEntries(Ru.map(([n])=>[n,!0]));try{Object.assign(qo,JSON.parse(localStorage.getItem("cpSteps")||"{}"))}catch{}var Gx=0,_s=[],dC={ok:["ok","In Ordnung"],warn:["warn","Fehler gefunden"],bad:["bad","Nicht druckfertig"]};function pC(){U("#cp-steps").innerHTML=Ru.map(([n,e,t],i)=>`<li><label><input type="checkbox" data-k="${n}" ${qo[n]?"checked":""}><span><b>${i+1}. ${e}</b><small>${t}</small></span></label></li>`).join(""),U("#cp-steps").querySelectorAll("input").forEach(n=>n.onchange=()=>{qo[n.dataset.k]=n.checked;try{localStorage.setItem("cpSteps",JSON.stringify(qo))}catch{}})}pC();var Ys=()=>+U("#cp-tol").value;function Ms(){return W.parts.filter(n=>n.visible)}function Ey(){let n=W.parts.length-Ms().length;return n?`<p class="hint">${n} ausgeblendete${n===1?"s Teil wird":" Teile werden"} ignoriert.</p>`:""}function mC(){W.parts.length&&(Ms().some(n=>!n.compilerCheck)?Ll():ys())}function Ll(n){let e=++Gx,t=Ms();n&&t.forEach(r=>{r.compilerCheck=null});let i=0,s=()=>{if(e!==Gx)return;let r=performance.now();for(;i<t.length&&performance.now()-r<60;){let o=t[i++];if(!o.compilerCheck)try{o.compilerCheck=gs(o.mesh.geometry,{tol:Ys(),selfIntersect:U("#cp-self").checked,collectEdges:!0})}catch(a){console.error(a)}Zo(o)}if(U("#cp-summary").innerHTML=`<p class="hint">Pr\xFCfe Teile \u2026 ${i}/${t.length}</p>`,i<t.length){setTimeout(s,0);return}ys()};setTimeout(s,20)}var Zs=()=>U("#cp-form").checked;function Zo(n){if(!Zs())return null;let e=n.mesh.geometry;if(!e.userData.formCheck)try{e.userData.formCheck=lx(e,n.brepFaces)}catch(t){console.error(t),e.userData.formCheck=null}return e.userData.formCheck}function Xp(){for(let n of W.parts){fm(n,"formMarks");let e=Zs()&&n.visible?Zo(n):null;U("#cp-marks").checked&&e&&e.seg.length&&(n.formMarks=Ty(n,e.seg,16749824))}for(let n of W.parts){n.cpMarks&&(n.mesh.remove(n.cpMarks),n.cpMarks.geometry.dispose(),n.cpMarks=null);let e=n.compilerCheck;if(!U("#cp-marks").checked||!e||!e.markSegments||!e.markSegments.length)continue;let t=new Ct;t.setAttribute("position",new at(e.markSegments,3)),n.cpMarks=new Is(t,new Ui({color:16726843,depthTest:!1,transparent:!0})),n.cpMarks.renderOrder=5,n.cpMarks.raycast=()=>{},n.mesh.add(n.cpMarks)}Tt()}function fm(n,e){n[e]&&(n.mesh.remove(n[e]),n[e].geometry.dispose(),n[e].material.dispose(),n[e]=null,Tt())}function Ty(n,e,t){let i=new Ct;i.setAttribute("position",new at(e,3));let s=new Is(i,new Ui({color:t,depthTest:!1,transparent:!0}));return s.renderOrder=5,s.raycast=()=>{},n.mesh.add(s),s}function ys(){let n=Ms(),e=n.filter(o=>o.compilerCheck&&o.compilerCheck.level!=="ok"),t=n.filter(o=>o.repaired).length;if(!n.length){U("#cp-summary").innerHTML='<p class="hint">Alle Teile sind ausgeblendet.</p>',U("#cp-list").innerHTML="",Xp();return}let i=Zs()?n.reduce((o,a)=>{let l=Zo(a);return o+(l?l.findings.filter(c=>!c.more).length:0)},0):0,s=Zs()?n.filter(o=>{let a=Zo(o);return a&&!a.brep}).length:0;U("#cp-summary").innerHTML=`${Zs()?`<p class="hint">Formfehler: ${i?`${i} Stelle(n) gefunden, orange markiert`:"keine gefunden"}${s?`, ${s} Teil(e) ohne B-rep-Fl\xE4chen nicht pr\xFCfbar`:""}. Nur erkannt, nichts ge\xE4ndert.</p>`:""}<div class="pr-badge ${e.length?"warn":"ok"}">${e.length?`${e.length} von ${n.length} Teilen mit Fehlern`:`Alle ${n.length} Teile in Ordnung`}</div>${Ey()}${t?`<p class="hint">${t} Teil(e) repariert \u2013 Anzeige und Export nutzen das reparierte Netz.</p>`:""}`;let r=U("#cp-list");r.innerHTML="";for(let o of n){let a=o.compilerCheck,l=document.createElement("li"),c=a?dC[a.level]:["","\u2026"];l.innerHTML=`<div class="prow"><span class="swatch" style="background:#${o.color.getHexString()}"></span><span class="pname"></span><span class="pr-badge mini-badge ${c[0]}">${o.repaired?"Repariert \xB7 ":""}${c[1]}</span></div>
      <ul class="cp-issues">${a?a.issues.map(f=>`<li class="${f.level}">${f.text}</li>`).join(""):""}${_C(o)}</ul>
      <div class="cp-meta">${a?`${a.tris.toLocaleString("de-DE")} Dreiecke \xB7 ${a.shells} K\xF6rper \xB7 ${nt(a.volume/1e3,2)} cm\xB3`:""}</div>
      <div class="cp-btns"><button class="mini show">Zeigen</button>${a&&a.level!=="ok"?'<button class="mini fix">Reparieren</button>':""}${o.repaired?'<button class="mini undo">Original</button>':""}</div>`,l.querySelector(".pname").textContent=o.name,l.querySelector(".show").onclick=()=>{In(o),Ks(Jo([o]))};let h=l.querySelector(".fix");h&&(h.onclick=()=>{pm(o),ys()});let u=l.querySelector(".undo");u&&(u.onclick=()=>{mm(o),ys()}),r.appendChild(l)}U("#cp-log").textContent=_s.length?_s.join(`
`):"Noch nichts repariert.",Xp()}function gC(n,e,t){n.edges&&(n.mesh.remove(n.edges),n.edges.geometry.dispose(),n.edges.material.dispose(),n.edges=null),n.mesh.geometry=e,t&&(n.mesh.material=t),n.print=null,Ai(n),W.edges&&Gu(),Tt()}var ui="rep",Ku=()=>W.parts.some(n=>n.repGeometry);function Ju(n){if(!n.repGeometry)return;let e=ui==="rep",t=Array.isArray(n.origMaterial)?n.origMaterial[0]:n.origMaterial;gC(n,e?n.repGeometry:n.origGeometry,e?t:n.origMaterial),n.brepFaces=e?n.repBrepFaces:n.origBrepFaces,n.compilerCheck=e?n.checkRep:n.checkOrig,n.repaired=e?n.repInfo:null}function dm(n){ui=n,W.parts.forEach(Ju),Qo(),Rn==="compiler"&&ys(),Rn==="print"?Lr():Pn=null,vs()}function Qo(){let n=Ku();document.querySelectorAll(".variant-seg").forEach(e=>{e.hidden=!n,e.querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===ui))})}document.querySelectorAll(".variant-seg button").forEach(n=>n.onclick=()=>dm(n.dataset.v));function pm(n){let e=n.origGeometry||n.mesh.geometry,t=n.checkOrig||n.compilerCheck||gs(e,{tol:Ys()}),i;try{i=xl(e,qo,{tol:Ys(),brepFaces:n.origBrepFaces||n.brepFaces})}catch(o){console.error(o),st("Reparatur fehlgeschlagen: "+o.message,5e3);return}n.origGeometry||(n.origGeometry=n.mesh.geometry,n.origMaterial=n.mesh.material,n.origBrepFaces=n.brepFaces,n.checkOrig=t),n.repGeometry&&n.repGeometry.dispose(),n.repGeometry=i.geometry,n.repBrepFaces=null,n.checkRep=gs(i.geometry,{tol:Ys(),selfIntersect:U("#cp-self").checked,collectEdges:!0}),n.repInfo={log:i.log},ui="rep",Ju(n),_s.push(`# ${n.name}`);for(let o of i.log)_s.push(`${o.cmd.padEnd(42)} \u2192 ${o.res}`);let s=t,r=n.checkRep;_s.push(`check()${" ".repeat(35)} \u2192 offene Kanten ${s.openEdges}\u2192${r.openEdges}, nicht-mannigfaltig ${s.nonManifold}\u2192${r.nonManifold}, umgedreht ${s.flippedEdges}\u2192${r.flippedEdges}, Splitter ${s.slivers}\u2192${r.slivers}`),_s.push(""),Qo()}function mm(n){if(!n.repGeometry)return;let e=n.repGeometry;ui="orig",Ju(n),ui="rep",e.dispose(),n.repGeometry=null,n.repBrepFaces=null,n.checkRep=null,n.repInfo=null,n.repaired=null,n.compilerCheck=n.checkOrig,n.origGeometry=null,n.origMaterial=null,n.checkOrig=null,_s.push(`# ${n.name}
restore_original()${" ".repeat(25)} \u2192 Reparatur verworfen
`),Qo()}U("#cp-check").onclick=()=>Ll(!0);U("#cp-tol").onchange=()=>Ll(!0);U("#cp-self").onchange=()=>Ll(!0);U("#cp-marks").onchange=Xp;try{U("#cp-form").checked=localStorage.getItem("cpForm")==="1"}catch{}U("#cp-form").onchange=()=>{try{localStorage.setItem("cpForm",Zs()?"1":"0")}catch{}ys()};function _C(n){let e=Zo(n);return e?e.brep?e.findings.map(t=>`<li class="form">${t.text.replace(/[&<>]/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[i])}</li>`).join(""):'<li class="form">Formfehler: nur mit B-rep-Fl\xE4chen pr\xFCfbar (Original-STEP, nicht das Compiler-Netz).</li>':""}U("#cp-fix-all").onclick=async()=>{ui==="orig"&&Ku()&&dm("rep");let n=Ms().filter(t=>{let i=t.checkOrig||t.compilerCheck;return i&&i.level!=="ok"});if(!n.length){st("Keine Fehler zu reparieren");return}Pi("Repariere \u2026");for(let t=0;t<n.length;t++)tm(`Repariere ${t+1}/${n.length}: ${n[t].name}`),await new Promise(i=>setTimeout(i,0)),pm(n[t]);Ss(),ys();let e=n.filter(t=>t.compilerCheck.level!=="ok").length;st(e?`${n.length-e} von ${n.length} Teilen fehlerfrei, Rest siehe Liste`:`${n.length} Teile repariert`,4e3)};U("#cp-restore-all").onclick=()=>{W.parts.filter(n=>n.repaired).forEach(mm),ys()};function ju(){let n=new Map;return W.parts.filter(e=>e.visible).map(e=>{let t=(n.get(e.name)||0)+1;return n.set(e.name,t),{part:e,name:t>1?`${e.name} (${t})`:e.name,geometry:e.mesh.geometry,color:e.color.getHexString(),closed:!e.compilerCheck||e.compilerCheck.openEdges===0}})}function Qu(){return`${Hr().replace(/_repariert$/,"")}${W.parts.some(n=>n.repaired)?"_repariert":""}`}async function Ay(){let n=ju();if(!n.length)return null;Pi("Schreibe STEP \u2026"),await new Promise(e=>setTimeout(e,30));try{let e={weld:!0,degenerate:!0,duplicates:!0};for(let t of n)t.part.repGeometry&&ui==="rep"||(t.geometry=xl(t.geometry,e,{tol:Ys()}).geometry);return Fp(n,Qu())}finally{Ss()}}U("#cp-step").onclick=async()=>{let n=await Ay();n&&Il(`${Qu()}.step`,"model/step",new Blob([n],{type:"model/step"}))};U("#cp-reload").onclick=async()=>{ui==="orig"&&Ku()&&dm("rep");let n=ju();if(!n.length)return;let e=await Ay();if(e){Pi("OpenCascade liest die reparierte STEP-Datei \u2026");try{let t=await Yx("step",new TextEncoder().encode(e).buffer,U("#sel-quality").value),i=new Map;for(let a of Zx(t))i.has(a.name)||i.set(a.name,[]),i.get(a.name).push(a);let s=n.map(a=>{let l=i.get(a.name);if(!l)throw new Error(`Teil \u201E${a.name}\u201C fehlt in der STEP-Datei`);let c=l.length===1?l[0].geometry:Nd(l.map(h=>(h.geometry.clearGroups(),h.geometry)));return{p:a.part,geometry:c,brepFaces:l.length===1?l[0].brepFaces:null}}),r=s.filter(a=>!(a.geometry.index?a.geometry.index.count:a.geometry.attributes.position.count));if(r.length)throw new Error(`OpenCascade konnte ${r.length} K\xF6rper nicht vernetzen (Datei zu gro\xDF). Die Ansicht bleibt beim Compiler-Netz.`);let o=0;s.forEach(a=>{let l=a.p;{let c=Up(a.geometry,a.brepFaces);a.geometry.dispose(),a.geometry=c}l.origGeometry||(l.origGeometry=l.mesh.geometry,l.origMaterial=l.mesh.material,l.origBrepFaces=l.brepFaces,l.checkOrig=l.checkOrig||l.compilerCheck),l.repGeometry&&l.repGeometry!==a.geometry&&l.repGeometry.dispose(),l.repGeometry=a.geometry,l.repBrepFaces=a.brepFaces||null,l.checkRep=gs(a.geometry,{tol:Ys(),collectEdges:!0}),l.repInfo=Object.assign({},l.repInfo||{log:[]},{fromStep:!0}),o++}),ui="rep",W.parts.forEach(Ju),_s.push(`# alle sichtbaren Teile
export_step() + read_step(OpenCascade)${" ".repeat(4)} \u2192 ${o} K\xF6rper neu eingelesen, Ansicht zeigt jetzt die STEP-Fassung
`),Qo(),ys(),vs(),st(`${o} Teile aus der reparierten STEP-Datei eingelesen`,3500)}catch(t){console.error(t),st("Neu einlesen fehlgeschlagen: "+t.message,5e3)}finally{Ss()}}};async function xC(){if(!Pn||!Pn.results.length)return null;let n=Iu(Pn.results),e=Pn.results.filter(({p:t})=>n.get(t)!=="reference");if(!e.length)return null;Pi("Schreibe STEP in Drucklage \u2026"),await new Promise(t=>setTimeout(t,30));try{let t=new Map,i={weld:!0,degenerate:!0,duplicates:!0},s=[],r=0;for(let{p:o,r:a}of e){let l=xl(o.mesh.geometry,i,{tol:Ys()}).geometry,c=a.bestOrientation,u=c.overhangShare<a.overhangShare*.6&&a.overhangShare>.02?Pu[c.up.join(",")]:null;u&&l.applyMatrix4(u.axis==="X"?new ke().makeRotationX(Vn.degToRad(u.deg)):new ke().makeRotationY(Vn.degToRad(u.deg))),l.computeBoundingBox();let f=l.boundingBox;l.translate(r-f.min.x,-(f.min.y+f.max.y)/2,-f.min.z),r+=f.max.x-f.min.x+6;let d=(t.get(o.name)||0)+1;t.set(o.name,d),s.push({part:o,name:d>1?`${o.name} (${d})`:o.name,geometry:l,color:o.color.getHexString(),closed:a.facts.openEdges===0,turned:!!u})}return{text:Fp(s,`${Hr()} Druckteile in Drucklage`),items:s,width:r-6}}finally{Ss()}}U("#btn-step-print").onclick=async()=>{if(!Pn){st("Auswertung l\xE4uft noch \u2026");return}let n;try{n=await xC()}catch(t){console.error(t),st("Export fehlgeschlagen: "+t.message,5e3);return}if(!n){st("Keine Druckteile sichtbar");return}Il(`${Hr()}_Drucklage.step`,"model/step",new Blob([n.text],{type:"model/step"}));let e=n.items.filter(t=>t.turned).length;st(`${n.items.length} Teile, ${e} gedreht \xB7 Platte ca. ${nt(n.width,0)} mm breit`,4e3)};U("#cp-3mf").onclick=()=>{let n=ju();n.length&&Il(`${Qu()}.3mf`,"model/3mf",gx(n))};U("#cp-stl").onclick=()=>{let n=ju();n.length&&Il(`${Qu()}.stl`,"model/stl",mx(n))};function Cy(){W.parts.length&&(Ri&&Rl(!1),Ln(),W.measuring&&em(!1),Kx(),Bn="",Pn=null,$s=null,Kt=null,U("#file-name").textContent="Keine Datei ge\xF6ffnet",vs(),U("#empty-state").hidden=!1,document.body.classList.add("no-model"),Qo(),dy(om),Pl(),Tt(),st("Ansicht geleert"))}U("#btn-close-file").onclick=Cy;U("#btn-close-top").onclick=Cy;function Ry(){let n=Ys(),e=o=>{if(!o)return null;let{markSegments:a,issues:l,...c}=o;return{...c,issues:(l||[]).map(h=>({level:h.level,code:h.code,text:h.text}))}},t=Ms().map(o=>{let a=o.origGeometry||o.mesh.geometry,l=o.checkOrig||(o.repGeometry?null:o.compilerCheck)||gs(a,{tol:n}),c={name:o.name,step_path:(o.path||[]).join(" / "),visible:o.visible!==!1,original:{check:e(l),defects:l.level==="ok"?null:Op(a,{tol:n})}};if(o.repGeometry){let u=o.checkRep||gs(o.repGeometry,{tol:n});c.repaired={from_step_reload:!!(o.repInfo&&o.repInfo.fromStep),log:(o.repInfo&&o.repInfo.log||[]).map(f=>`${f.cmd} \u2192 ${f.res}`),check:e(u),defects:u.level==="ok"?null:Op(o.repGeometry,{tol:n})}}c.status=c.repaired?c.repaired.check.level:c.original.check.level;let h=Zo(o);return h&&(c.form_defects=h.brep?cx(h):"nicht pr\xFCfbar (keine B-rep-Fl\xE4chen)"),c}),i={schema:"jannis-cad/compiler-analysis@1",app_version:hy,created:new Date().toISOString(),source_file:Bn||null,units:"mm (Koordinaten wie in der STEP-Datei)",settings:{form_check:Zs()?{enabled:!0,...Pp,note:"Nur erkannt und markiert, nichts ge\xE4ndert. Beulen an Rundung/Aussparung werden noch nicht gepr\xFCft."}:{enabled:!1},weld_tolerance_mm:n,repair_steps:Object.fromEntries(Ru.map(([o,a])=>[o,{enabled:!!qo[o],name:a}])),self_intersection_check:U("#cp-self").checked},summary:{parts:t.length,hidden_parts_ignored:W.parts.length-t.length,with_errors_original:t.filter(o=>o.original.check.level!=="ok").length,repaired:t.filter(o=>o.repaired).length,with_errors_now:t.filter(o=>o.status!=="ok").length},legend:{open_edge_loops:"R\xE4nder von L\xF6chern im Netz (Kante geh\xF6rt nur zu 1 Fl\xE4che). center_mm/size_mm = Lage und Ausdehnung des Lochs.",non_manifold_clusters:"Kanten mit mehr als 2 Fl\xE4chen (z. B. zwei K\xF6rper ber\xFChren sich an einer Kante, innere W\xE4nde), in 1-mm-Zellen gruppiert.",slivers:"Winzige lose Teilk\xF6rper (Bruchst\xFCcke) im Teil.",inverted_bodies:"Geschlossene K\xF6rper, deren Normalen nach innen zeigen.",issues:"level bad = verhindert sauberes Slicen, warn = pr\xFCfen, info = harmlos.",form_defects:"Formfehler (nur wenn eingeschaltet): THIN_RIDGE = d\xFCnner Grat (sliver_face = schmaler Fl\xE4chenstreifen, knife_edge = spitze konvexe Kante), MINI_STEP = parallele ebene Fl\xE4chen mit kleinem Versatz (offset_seam < 0,01 mm, mini_step bis 0,3 mm). brep_face_index wie TopExp_Explorer / CadQuery shape.Faces()."},parts:t},s=t.filter(o=>o.status!=="ok"||Array.isArray(o.form_defects)&&o.form_defects.length),r=[];r.push(`# Compiler-Auswertung: ${Bn||"Modell"}`,""),r.push("## Auftrag an Claude",""),r.push("Du bekommst die Netzpr\xFCfung meines Jannis-CAD-Compilers f\xFCr ein 3D-Druck-Modell (Bambu Lab A1, PLA, 0,4-mm-D\xFCse). Die Original-STEP-Datei h\xE4nge ich an."),r.push("1. Erkl\xE4re f\xFCr jedes Teil mit Status `bad` oder `warn`, was der Fehler konstruktiv bedeutet und ob er den Druck st\xF6rt."),r.push("2. Korrigiere die Ursachen direkt in der STEP-Geometrie (B-Rep, z. B. mit OCP/CadQuery), nicht nur im Dreiecksnetz. Nutze die Orte in `defects` (mm, Koordinaten der STEP-Datei)."),r.push("3. \xC4ndere keine Ma\xDFe, Radien oder Lochkanten, die nicht betroffen sind. Teile mit Status `ok` bleiben unver\xE4ndert."),r.push("4. Liefere eine neue STEP-Datei mit gleicher Baugruppenstruktur und Namen, plus eine kurze Liste, was du wo ge\xE4ndert hast. Pr\xFCfe vorher: 0 offene Kanten, 0 nicht-mannigfaltige Kanten pro Druckteil."),Zs()&&r.push("5. Formfehler (`form_defects`): schmale Fl\xE4chenstreifen und spitze Grate entfernen bzw. verschmelzen, versetzte Fl\xE4chen b\xFCndig machen (z. B. ShapeUpgrade_UnifySameDomain, Toleranz 1e-4). Pr\xFCfe je Stelle, ob sie gewollt ist (Fase, Absatz), und frag nach, bevor du gewollte Formen \xE4nderst."),r.push(""),r.push("## \xDCbersicht",""),r.push(`Teile: ${i.summary.parts} \xB7 mit Fehlern (Original): ${i.summary.with_errors_original} \xB7 repariert: ${i.summary.repaired} \xB7 mit Fehlern jetzt: ${i.summary.with_errors_now} \xB7 Verschwei\xDF-Toleranz ${n} mm`,""),s.length||r.push("Alle Teile sind wasserdicht und mannigfaltig.","");for(let o of s){let a=o.repaired||o.original;r.push(`### ${o.name} \u2013 ${o.status}${o.repaired?" (nach Reparatur)":""}`),o.step_path&&r.push(`STEP-Pfad: ${o.step_path}`);for(let c of a.check.issues)c.level!=="ok"&&r.push(`- [${c.level}] ${c.text}`);let l=a.defects;if(l){for(let c of l.open_edge_loops.items.slice(0,5))r.push(`  - Loch bei (${c.center_mm.join(", ")}) mm, Gr\xF6\xDFe ${c.size_mm.join(" \xD7 ")} mm, ${c.edges} Kanten`);for(let c of l.non_manifold_clusters.items.slice(0,5))r.push(`  - Nicht-mannigfaltig bei (${c.center_mm.join(", ")}) mm, ${c.edges} Kanten, bis ${c.faces_at_edge} Fl\xE4chen je Kante`);for(let c of l.slivers.items.slice(0,3))r.push(`  - Splitter bei (${c.center_mm.join(", ")}) mm, ${c.triangles} Dreiecke`);for(let c of l.inverted_bodies.items.slice(0,3))r.push(`  - Umgedrehter K\xF6rper bei (${c.center_mm.join(", ")}) mm`)}if(Array.isArray(o.form_defects))for(let c of o.form_defects)r.push(`- [Form] ${c.text}${c.center_mm?` bei (${c.center_mm.join(", ")}) mm`:""}${c.brep_face_index!==null&&c.brep_face_index!==void 0?`, Fl\xE4che ${[].concat(c.brep_face_index).join("/")}`:""}`);if(o.repaired&&o.repaired.log.length){r.push("  Reparaturprotokoll:");for(let c of o.repaired.log)r.push(`    ${c}`)}r.push("")}return r.push("## Daten (JSON)","","```json",JSON.stringify(i,null,1),"```",""),r.join(`
`)}U("#cp-claude").onclick=()=>{if(!W.parts.length){st("Keine Datei ge\xF6ffnet");return}if(!Ms().length){st("Alle Teile sind ausgeblendet");return}Pi("Erstelle Compiler-Auswertung \u2026"),setTimeout(()=>{try{rm(`${Hr()}_compiler-auswertung.md`,"text/markdown",Ry())}catch(n){console.error(n),st("Export fehlgeschlagen: "+n.message,5e3)}finally{Ss()}},30)};window.__cad.compilerExport=Ry;window.__cad.compiler={inspectGeometry:gs,repairGeometry:xl,repairPart:pm,restorePart:mm,runCompilerCheck:Ll,buildReportData:()=>sm()};function ef(){let n=!Gs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));for(let e of[U("#fab-explode"),U("#spin-explode")])e.classList.toggle("on",n),e.setAttribute("aria-label",n?"Explosion ausschalten":"Explosion einschalten")}function Py(){if(!W.parts.length)return;let n=!Gs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));n?(W.explode>0&&(Gp=W.explode),Gs=!0,W.explode=0):(Gs=!1,W.explode=Gp||50),U("#sl-explode2").value=W.explode,kr(),ef(),st(n?"Explosion aus":"Explosion an",1200)}U("#fab-explode").onclick=Py;U("#spin-explode").onclick=Py;for(let n of["#sl-explode2"])U(n).addEventListener("input",()=>{Gs=!1,ef()});window.__cad.getRec=()=>Kt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
