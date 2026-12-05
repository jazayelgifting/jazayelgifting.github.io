(()=>{function gi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function qu(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Sn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ws={duration:.5,overwrite:!1,delay:0},lc,nn,ye,zn=1e8,xe=1/zn,Kl=Math.PI*2,e0=Kl/4,n0=0,Yu=Math.sqrt,i0=Math.cos,s0=Math.sin,Be=function(t){return typeof t=="string"},Le=function(t){return typeof t=="function"},xi=function(t){return typeof t=="number"},io=function(t){return typeof t>"u"},li=function(t){return typeof t=="object"},bn=function(t){return t!==!1},cc=function(){return typeof window<"u"},$a=function(t){return Le(t)||Be(t)},$u=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},sn=Array.isArray,jl=/(?:-?\.?\d|\.)+/gi,hc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ds=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Wl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,uc=/[+-]=-?[.\d]+/,Zu=/[^,'"\[\]\s]+/gi,r0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ee,ai,Ql,fc,In={},ja={},Ju,Ku=function(t){return(ja=fs(t,In))&&rn},so=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Zr=function(t,e){return!e&&console.warn(t)},ju=function(t,e){return t&&(In[t]=e)&&ja&&(ja[t]=e)||In},Jr=function(){return 0},a0={suppressEvents:!0,isStart:!0,kill:!1},Za={suppressEvents:!0,kill:!1},o0={suppressEvents:!0},dc={},Oi=[],tc={},Qu,yn={},Xl={},zu=30,Ja=[],pc="",mc=function(t){var e=t[0],n,s;if(li(e)||Le(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Ja.length;s--&&!Ja[s].targetTest(e););n=Ja[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new xc(t[s],n)))||t.splice(s,1);return t},Fi=function(t){return t._gsap||mc(kn(t))[0]._gsap},gc=function(t,e,n){return(n=t[e])&&Le(n)?t[e]():io(n)&&t.getAttribute&&t.getAttribute(e)||n},dn=function(t,e){return(t=t.split(",")).forEach(e)||t},De=function(t){return Math.round(t*1e5)/1e5||0},We=function(t){return Math.round(t*1e7)/1e7||0},ps=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},l0=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},Qa=function(){var t=Oi.length,e=Oi.slice(0),n,s;for(tc={},Oi.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},tf=function(t,e,n,s){Oi.length&&!nn&&Qa(),t.render(e,n,s||nn&&e<0&&(t._initted||t._startAt)),Oi.length&&!nn&&Qa()},ef=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Zu).length<2?e:Be(t)?t.trim():t},nf=function(t){return t},Hn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},c0=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},fs=function(t,e){for(var n in e)t[n]=e[n];return t},ku=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=li(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},to=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},qr=function(t){var e=t.parent||Ee,n=t.keyframes?c0(sn(t.keyframes)):Hn;if(bn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},h0=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},sf=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=a,e.parent=e._dp=t,e},ro=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},Bi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},cs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},u0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ec=function(t,e,n,s){return t._startAt&&(nn?t._startAt.revert(Za):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},f0=function i(t){return!t||t._ts&&i(t.parent)},Hu=function(t){return t._repeat?Xs(t._tTime,t=t.duration()+t._rDelay)*t:0},Xs=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},eo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ao=function(t){return t._end=We(t._start+(t._tDur/Math.abs(t._ts||t._rts||xe)||0))},oo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=We(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ao(t),n._dirty||cs(n,t)),t},rf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=eo(t.rawTime(),e),(!e._dur||Qr(0,e.totalDuration(),n)-e._tTime>xe)&&e.render(n,!0)),cs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-xe}},oi=function(t,e,n,s){return e.parent&&Bi(e),e._start=We((xi(n)?n:n||t!==Ee?Bn(t,n,e):t._time)+e._delay),e._end=We(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),sf(t,e,"_first","_last",t._sort?"_start":0),nc(e)||(t._recent=e),s||rf(t,e),t._ts<0&&oo(t,t._tTime),t},af=function(t,e){return(In.ScrollTrigger||so("scrollTrigger",e))&&In.ScrollTrigger.create(e,t)},of=function(t,e,n,s,r){if(Mc(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!nn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Qu!==Mn.frame)return Oi.push(t),t._lazy=[r,s],1},d0=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},nc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},p0=function(t,e,n,s){var r=t.ratio,a=e<0||!e&&(!t._start&&d0(t)&&!(!t._initted&&nc(t))||(t._ts<0||t._dp._ts<0)&&!nc(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=Qr(0,t._tDur,e),h=Xs(l,o),t._yoyo&&h&1&&(a=1-a),h!==Xs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||nn||s||t._zTime===xe||!e&&t._zTime){if(!t._initted&&of(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?xe:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&ec(t,e,n,!0),t._onUpdate&&!n&&Pn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Pn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Bi(t,1),!n&&!nn&&(Pn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},m0=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},qs=function(t,e,n,s){var r=t._repeat,a=We(e)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:We(a*(r+1)+t._rDelay*r):a,o>0&&!s&&oo(t,t._tTime=t._tDur*o),t.parent&&ao(t),n||cs(t.parent,t),t},Vu=function(t){return t instanceof Je?cs(t):qs(t,t._dur)},g0={_start:0,endTime:Jr,totalDuration:Jr},Bn=function i(t,e,n){var s=t.labels,r=t._recent||g0,a=t.duration()>=zn?r.endTime(!1):t._dur,o,l,c;return Be(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in s||(s[e]=a),s[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(sn(n)?n[0]:n).totalDuration()),o>1?i(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Yr=function(t,e,n){var s=xi(e[1]),r=(s?2:1)+(t<2?0:1),a=e[r],o,l;if(s&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=bn(l.vars.inherit)&&l.parent;a.immediateRender=bn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new Ne(e[0],a,e[r+1])},zi=function(t,e){return t||t===0?e(t):e},Qr=function(t,e,n){return n<t?t:n>e?e:n},Ke=function(t,e){return!Be(t)||!(e=r0.exec(t))?"":e[1]},_0=function(t,e,n){return zi(n,function(s){return Qr(t,e,s)})},ic=[].slice,lf=function(t,e){return t&&li(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&li(t[0]))&&!t.nodeType&&t!==ai},x0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return Be(s)&&!e||lf(s,1)?(r=n).push.apply(r,kn(s)):n.push(s)})||n},kn=function(t,e,n){return ye&&!e&&ye.selector?ye.selector(t):Be(t)&&!n&&(Ql||!Ys())?ic.call((e||fc).querySelectorAll(t),0):sn(t)?x0(t,n):lf(t)?ic.call(t,0):t?[t]:[]},sc=function(t){return t=kn(t)[0]||Zr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return kn(e,n.querySelectorAll?n:n===t?Zr("Invalid scope")||fc.createElement("div"):t)}},cf=function(t){return t.sort(function(){return .5-Math.random()})},hf=function(t){if(Le(t))return t;var e=li(t)?t:{each:t},n=hs(e.ease),s=e.from||0,r=parseFloat(e.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,c=e.axis,h=s,u=s;return Be(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(h=s[0],u=s[1]),function(f,d,p){var _=(p||e).length,m=a[_],g,v,x,M,E,S,w,I,y;if(!m){if(y=e.grid==="auto"?0:(e.grid||[1,zn])[1],!y){for(w=-zn;w<(w=p[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(m=a[_]=[],g=l?Math.min(y,_)*h-.5:s%y,v=y===zn?0:l?_*u/y-.5:s/y|0,w=0,I=zn,S=0;S<_;S++)x=S%y-g,M=v-(S/y|0),m[S]=E=c?Math.abs(c==="y"?M:x):Yu(x*x+M*M),E>w&&(w=E),E<I&&(I=E);s==="random"&&cf(m),m.max=w-I,m.min=I,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(s==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Ke(e.amount||e.each)||0,n=n&&_<0?vf(n):n}return _=(m[f]-m.min)/m.max||0,We(m.b+(n?n(_):_)*m.v)+m.u}},rc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=We(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(xi(n)?0:Ke(n))}},uf=function(t,e){var n=sn(t),s,r;return!n&&li(t)&&(s=n=t.radius||zn,t.values?(t=kn(t.values),(r=!xi(t[0]))&&(s*=s)):t=rc(t.increment)),zi(e,n?Le(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=zn,h=0,u=t.length,f,d;u--;)r?(f=t[u].x-o,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-o),f<c&&(c=f,h=u);return h=!s||c<=s?t[h]:a,r||h===a||xi(a)?h:h+Ke(a)}:rc(t))},ff=function(t,e,n,s){return zi(sn(t)?!e:n===!0?!!(n=0):!s,function(){return sn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},v0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,a){return a(r)},s)}},y0=function(t,e){return function(n){return t(parseFloat(n))+(e||Ke(n))}},M0=function(t,e,n){return pf(t,e,0,1,n)},df=function(t,e,n){return zi(n,function(s){return t[~~e(s)]})},b0=function i(t,e,n){var s=e-t;return sn(t)?df(t,i(0,t.length),e):zi(n,function(r){return(s+(r-t)%s)%s+t})},S0=function i(t,e,n){var s=e-t,r=s*2;return sn(t)?df(t,i(0,t.length-1),e):zi(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},$s=function(t){for(var e=0,n="",s,r,a,o;~(s=t.indexOf("random(",e));)a=t.indexOf(")",s),o=t.charAt(s+7)==="[",r=t.substr(s+7,a-s-7).match(o?Zu:jl),n+=t.substr(e,s-e)+ff(o?r:+r[0],o?0:+r[1],+r[2]||1e-5),e=a+1;return n+t.substr(e,t.length-e)},pf=function(t,e,n,s,r){var a=e-t,o=s-n;return zi(r,function(l){return n+((l-t)/a*o||0)})},E0=function i(t,e,n,s){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var a=Be(t),o={},l,c,h,u,f;if(n===!0&&(s=1)&&(n=null),a)t={p:t},e={p:e};else if(sn(t)&&!sn(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(p){p*=u;var _=Math.min(f,~~p);return h[_](p-_)},n=e}else s||(t=fs(sn(t)?[]:{},t));if(!h){for(l in e)vc.call(o,t,l,"get",e[l]);r=function(p){return Ec(p,o)||(a?t.p:t)}}}return zi(n,r)},Gu=function(t,e,n){var s=t.labels,r=zn,a,o,l;for(a in s)o=s[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Pn=function(t,e,n){var s=t.vars,r=s[e],a=ye,o=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Oi.length&&Qa(),o&&(ye=o),h=l?r.apply(c,l):r.call(c),ye=a,h},Wr=function(t){return Bi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!nn),t.progress()<1&&Pn(t,"onInterrupt"),t},Gs,mf=[],gf=function(t){if(t)if(t=!t.name&&t.default||t,cc()||t.headless){var e=t.name,n=Le(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Jr,render:Ec,add:vc,kill:k0,modifier:z0,rawVars:0},a={targetTest:0,get:0,getSetter:lo,aliases:{},register:0};if(Ys(),t!==s){if(yn[e])return;Hn(s,Hn(to(t,r),a)),fs(s.prototype,fs(r,to(t,a))),yn[s.prop=e]=s,t.targetTest&&(Ja.push(s),dc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ju(e,s),t.register&&t.register(rn,s,pn)}else mf.push(t)},pe=255,Xr={aqua:[0,pe,pe],lime:[0,pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,pe],navy:[0,0,128],white:[pe,pe,pe],olive:[128,128,0],yellow:[pe,pe,0],orange:[pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[pe,0,0],pink:[pe,192,203],cyan:[0,pe,pe],transparent:[pe,pe,pe,0]},ql=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*pe+.5|0},_f=function(t,e,n){var s=t?xi(t)?[t>>16,t>>8&pe,t&pe]:0:Xr.black,r,a,o,l,c,h,u,f,d,p;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Xr[t])s=Xr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&pe,s&pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&pe,t&pe]}else if(t.substr(0,3)==="hsl"){if(s=p=t.match(jl),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,s.length>3&&(s[3]*=1),s[0]=ql(l+1/3,r,a),s[1]=ql(l,r,a),s[2]=ql(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(hc),n&&s.length<4&&(s[3]=1),s}else s=t.match(jl)||Xr.transparent;s=s.map(Number)}return e&&!p&&(r=s[0]/pe,a=s[1]/pe,o=s[2]/pe,u=Math.max(r,a,o),f=Math.min(r,a,o),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===r?(a-o)/d+(a<o?6:0):u===a?(o-r)/d+2:(r-a)/d+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},xf=function(t){var e=[],n=[],s=-1;return t.split(_i).forEach(function(r){var a=r.match(ds)||[];e.push.apply(e,a),n.push(s+=a.length+1)}),e.c=n,e},Wu=function(t,e,n){var s="",r=(t+s).match(_i),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!r)return t;if(r=r.map(function(f){return(f=_f(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=xf(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(_i,"1").split(ds),u=c.length-1;o<u;o++)s+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(_i),u=c.length-1;o<u;o++)s+=c[o]+r[o];return s+c[u]},_i=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Xr)i+="|"+t+"\\b";return new RegExp(i+")","gi")}(),T0=/hsl[a]?\(/,_c=function(t){var e=t.join(" "),n;if(_i.lastIndex=0,_i.test(e))return n=T0.test(e),t[1]=Wu(t[1],n),t[0]=Wu(t[0],n,xf(t[1])),!0},Kr,Mn=function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,a=r,o=[],l,c,h,u,f,d,p=function _(m){var g=i()-s,v=m===!0,x,M,E,S;if((g>t||g<0)&&(n+=g-e),s+=g,E=s-n,x=E-a,(x>0||v)&&(S=++u.frame,f=E-u.time*1e3,u.time=E=E/1e3,a+=x+(x>=r?4:r-x),M=1),v||(l=c(_)),M)for(d=0;d<o.length;d++)o[d](E,f,S,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Ju&&(!Ql&&cc()&&(ai=Ql=window,fc=ai.document||{},In.gsap=rn,(ai.gsapVersions||(ai.gsapVersions=[])).push(rn.version),Ku(ja||ai.GreenSockGlobals||!ai.gsap&&ai||{}),mf.forEach(gf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,a-u.time*1e3+1|0)},Kr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Kr=0,c=Jr},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),a=u.time*1e3+r},add:function(m,g,v){var x=g?function(M,E,S,w){m(M,E,S,w),u.remove(x)}:m;return u.remove(m),o[v?"unshift":"push"](x),Ys(),x},remove:function(m,g){~(g=o.indexOf(m))&&o.splice(g,1)&&d>=g&&d--},_listeners:o},u}(),Ys=function(){return!Kr&&Mn.wake()},oe={},w0=/^[\d.\-M][\d.\-,\s]/,A0=/["']/g,R0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[s]=isNaN(c)?c.replace(A0,"").trim():+c,s=l.substr(o+1).trim();return e},C0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},P0=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[R0(e[1])]:C0(t).split(",").map(ef)):oe._CE&&w0.test(t)?oe._CE("",t):n},vf=function(t){return function(e){return 1-t(1-e)}},yf=function i(t,e){for(var n=t._first,s;n;)n instanceof Je?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(s=n._ease,n._ease=n._yEase,n._yEase=s,n._yoyo=e)),n=n._next},hs=function(t,e){return t&&(Le(t)?t:oe[t]||P0(t))||e},ms=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},a;return dn(t,function(o){oe[o]=In[o]=r,oe[a=o.toLowerCase()]=n;for(var l in r)oe[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=oe[o+"."+l]=r[l]}),r},Mf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Yl=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/Kl*(Math.asin(1/s)||0),o=function(h){return h===1?1:s*Math.pow(2,-10*h)*s0((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Mf(o);return r=Kl/r,l.config=function(c,h){return i(t,c,h)},l},$l=function i(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Mf(n);return s.config=function(r){return i(t,r)},s};dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;ms(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;ms("Elastic",Yl("in"),Yl("out"),Yl());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(o){return o<e?i*o*o:o<n?i*Math.pow(o-1.5/t,2)+.75:o<s?i*(o-=2.25/t)*o+.9375:i*Math.pow(o-2.625/t,2)+.984375};ms("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ms("Expo",function(i){return i?Math.pow(2,10*(i-1)):0});ms("Circ",function(i){return-(Yu(1-i*i)-1)});ms("Sine",function(i){return i===1?1:-i0(i*e0)+1});ms("Back",$l("in"),$l("out"),$l());oe.SteppedEase=oe.steps=In.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,a=1-xe;return function(o){return((s*Qr(0,a,o)|0)+r)*n}}};Ws.ease=oe["quad.out"];dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return pc+=i+","+i+"Params,"});var xc=function(t,e){this.id=n0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:gc,this.set=e?e.getSetter:lo},jr=function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,qs(this,+e.duration,1,1),this.data=e.data,ye&&(this._ctx=ye,ye.data.push(this)),Kr||Mn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,qs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Ys(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(oo(this,n),!r._dp||r.parent||rf(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===xe||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tf(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Hu(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Hu(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Xs(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-xe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?eo(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-xe?0:this._rts,this.totalTime(Qr(-Math.abs(this._delay),this._tDur,r),s!==!1),ao(this),u0(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ys(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==xe&&(this._tTime-=xe)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&oi(s,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(bn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?eo(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=o0);var s=nn;return nn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),nn=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Vu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,Vu(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(Bn(this,n),bn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,bn(s))},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-xe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xe,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-xe)},t.eventCallback=function(n,s,r){var a=this.vars;return arguments.length>1?(s?(a[n]=s,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete a[n],this):a[n]},t.then=function(n){var s=this;return new Promise(function(r){var a=Le(n)?n:nf,o=function(){var c=s.then;s.then=null,Le(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=c),r(a),s.then=c};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?o():s._prom=o})},t.kill=function(){Wr(this)},i}();Hn(jr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xe,_prom:0,_ps:!1,_rts:1});var Je=function(i){qu(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=bn(n.sortChildren),Ee&&oi(n.parent||Ee,gi(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&af(gi(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,a){return Yr(0,arguments,this),this},e.from=function(s,r,a){return Yr(1,arguments,this),this},e.fromTo=function(s,r,a,o){return Yr(2,arguments,this),this},e.set=function(s,r,a){return r.duration=0,r.parent=this,qr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ne(s,r,Bn(this,a),1),this},e.call=function(s,r,a){return oi(this,Ne.delayedCall(0,s,r),a)},e.staggerTo=function(s,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ne(s,a,Bn(this,l)),this},e.staggerFrom=function(s,r,a,o,l,c,h){return a.runBackwards=1,qr(a).immediateRender=bn(a.immediateRender),this.staggerTo(s,r,a,o,l,c,h)},e.staggerFromTo=function(s,r,a,o,l,c,h,u){return o.startAt=a,qr(o).immediateRender=bn(o.immediateRender),this.staggerTo(s,r,o,l,c,h,u)},e.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:We(s),u=this._zTime<0!=s<0&&(this._initted||!c),f,d,p,_,m,g,v,x,M,E,S,w;if(this!==Ee&&h>l&&s>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,s+=this._time-o),f=h,M=this._start,x=this._ts,g=!x,u&&(c||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(m*100+s,r,a);if(f=We(h%m),h===l?(_=this._repeat,f=c):(_=~~(h/m),_&&_===h/m&&(f=c,_--),f>c&&(f=c)),E=Xs(this._tTime,m),!o&&this._tTime&&E!==_&&this._tTime-E*m-this._dur<=0&&(E=_),S&&_&1&&(f=c-f,w=1),_!==E&&!this._lock){var I=S&&E&1,y=I===(S&&_&1);if(_<E&&(I=!I),o=I?0:h%c?c:h,this._lock=1,this.render(o||(w?0:We(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Pn(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=I?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!g)return this;yf(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=m0(this,We(o),We(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&f&&!r&&!_&&(Pn(this,"onStart"),this._tTime!==h))return this;if(f>=o&&s>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,a),f!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=-xe);break}}d=p}else{d=this._last;for(var A=s<0?s:f;d;){if(p=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,r,a||nn&&(d._initted||d._startAt)),f!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=A?-xe:xe);break}}d=p}}if(v&&!r&&(this.pause(),v.render(f>=o?0:-xe)._zTime=f>=o?1:-1,this._ts))return this._start=M,ao(this),this.render(s,r,a);this._onUpdate&&!r&&Pn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Bi(this,1),!r&&!(s<0&&!o)&&(h||o||!l)&&(Pn(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var a=this;if(xi(r)||(r=Bn(this,r,s)),!(s instanceof jr)){if(sn(s))return s.forEach(function(o){return a.add(o,r)}),this;if(Be(s))return this.addLabel(s,r);if(Le(s))s=Ne.delayedCall(0,s);else return this}return this!==s?oi(this,s,r):this},e.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-zn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ne?r&&l.push(c):(a&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},e.remove=function(s){return Be(s)?this.removeLabel(s):Le(s)?this.killTweensOf(s):(ro(this,s),s===this._recent&&(this._recent=this._last),cs(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=We(Mn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=Bn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,a){var o=Ne.delayedCall(0,r||Jr,a);return o.data="isPause",this._hasPause=1,oi(this,o,Bn(this,s))},e.removePause=function(s){var r=this._first;for(s=Bn(this,s);r;)r._start===s&&r.data==="isPause"&&Bi(r),r=r._next},e.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)Ni!==o[l]&&o[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var a=[],o=kn(s),l=this._first,c=xi(r),h;l;)l instanceof Ne?l0(l._targets,o)&&(c?(!Ni||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(s,r){r=r||{};var a=this,o=Bn(a,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,p=Ne.to(a,Hn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||xe,onStart:function(){if(a.pause(),!d){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&qs(p,m,0,1).render(p._time,!0,!0),d=1}h&&h.apply(p,u||[])}},r));return f?p.render(0):p},e.tweenFromTo=function(s,r,a){return this.tweenTo(r,Hn({startAt:{time:Bn(this,s)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Gu(this,Bn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Gu(this,Bn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+xe)},e.shiftChildren=function(s,r,a){a===void 0&&(a=0);for(var o=this._first,l=this.labels,c;o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=s);return cs(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),cs(this)},e.totalDuration=function(s){var r=0,a=this,o=a._last,l=zn,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,oi(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=h/a._ts,a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;qs(a,a===Ee&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(Ee._ts&&(tf(Ee,eo(s,Ee)),Qu=Mn.frame),Mn.frame>=zu){zu+=Sn.autoSleep||120;var r=Ee._first;if((!r||!r._ts)&&Sn.autoSleep&&Mn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Mn.sleep()}}},t}(jr);Hn(Je.prototype,{_lock:0,_hasPause:0,_forcing:0});var I0=function(t,e,n,s,r,a,o){var l=new pn(this._pt,t,e,0,1,Sc,null,r),c=0,h=0,u,f,d,p,_,m,g,v;for(l.b=n,l.e=s,n+="",s+="",(g=~s.indexOf("random("))&&(s=$s(s)),a&&(v=[n,s],a(v,t,e),n=v[0],s=v[1]),f=n.match(Wl)||[];u=Wl.exec(s);)p=u[0],_=s.substring(c,u.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?ps(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=Wl.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=o,(uc.test(s)||g)&&(l.e=0),this._pt=l,l},vc=function(t,e,n,s,r,a,o,l,c,h){Le(s)&&(s=s(r||0,t,a));var u=t[e],f=n!=="get"?n:Le(u)?c?t[e.indexOf("set")||!Le(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=Le(u)?c?O0:Ef:bc,p;if(Be(s)&&(~s.indexOf("random(")&&(s=$s(s)),s.charAt(1)==="="&&(p=ps(f,s)+(Ke(f)||0),(p||p===0)&&(s=p))),!h||f!==s||ac)return!isNaN(f*s)&&s!==""?(p=new pn(this._pt,t,e,+f||0,s-(f||0),typeof u=="boolean"?B0:Tf,0,d),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!u&&!(e in t)&&so(e,s),I0.call(this,t,e,f,s,d,l||Sn.stringFilter,c))},L0=function(t,e,n,s,r){if(Le(t)&&(t=$r(t,r,e,n,s)),!li(t)||t.style&&t.nodeType||sn(t)||$u(t))return Be(t)?$r(t,r,e,n,s):t;var a={},o;for(o in t)a[o]=$r(t[o],r,e,n,s);return a},yc=function(t,e,n,s,r,a){var o,l,c,h;if(yn[t]&&(o=new yn[t]).init(r,o.rawVars?e[t]:L0(e[t],s,r,a,n),n,s,a)!==!1&&(n._pt=l=new pn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Gs))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Ni,ac,Mc=function i(t,e,n){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,f=s.keyframes,d=s.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,x=t._overwrite==="auto"&&!lc,M=t.timeline,E,S,w,I,y,A,N,V,K,D,F,H,J;if(M&&(!f||!r)&&(r="none"),t._ease=hs(r,Ws.ease),t._yEase=u?vf(hs(u===!0?r:u,Ws.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!M&&!!s.runBackwards,!M||f&&!s.stagger){if(V=m[0]?Fi(m[0]).harness:0,H=V&&s[V.prop],E=to(s,dc),_&&(_._zTime<0&&_.progress(1),e<0&&h&&o&&!d?_.render(-1,!0):_.revert(h&&p?Za:a0),_._lazy=0),a){if(Bi(t._startAt=Ne.set(m,Hn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&bn(l),startAt:null,delay:0,onUpdate:c&&function(){return Pn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn||!o&&!d)&&t._startAt.revert(Za),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(o=!1),w=Hn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&bn(l),immediateRender:o,stagger:0,parent:g},E),H&&(w[V.prop]=H),Bi(t._startAt=Ne.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn?t._startAt.revert(Za):t._startAt.render(-1,!0)),t._zTime=e,!o)i(t._startAt,xe,xe);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&bn(l)||l&&!p,S=0;S<m.length;S++){if(y=m[S],N=y._gsap||mc(m)[S]._gsap,t._ptLookup[S]=D={},tc[N.id]&&Oi.length&&Qa(),F=v===m?S:v.indexOf(y),V&&(K=new V).init(y,H||E,t,F,v)!==!1&&(t._pt=I=new pn(t._pt,y,K.name,0,1,K.render,K,0,K.priority),K._props.forEach(function(Q){D[Q]=I}),K.priority&&(A=1)),!V||H)for(w in E)yn[w]&&(K=yc(w,E,t,F,y,v))?K.priority&&(A=1):D[w]=I=vc.call(t,y,w,"get",E[w],F,v,0,s.stringFilter);t._op&&t._op[S]&&t.kill(y,t._op[S]),x&&t._pt&&(Ni=t,Ee.killTweensOf(y,D,t.globalTime(e)),J=!t.parent,Ni=0),t._pt&&l&&(tc[N.id]=1)}A&&Tc(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!J,f&&e<=0&&M.render(zn,!0,!0)},D0=function(t,e,n,s,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return ac=1,t.vars[e]="+=0",Mc(t,o),ac=0,l?Zr(e+" not eligible for reset"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=De(n)+Ke(u.e)),u.b&&(u.b=h.s+Ke(u.b))},U0=function(t,e){var n=t[0]?Fi(t[0]).harness:0,s=n&&n.aliases,r,a,o,l;if(!s)return e;r=fs({},e);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},N0=function(t,e,n,s){var r=e.ease||s||"power1.inOut",a,o;if(sn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},$r=function(t,e,n,s,r){return Le(t)?t.call(e,n,s,r):Be(t)&&~t.indexOf("random(")?$s(t):t},bf=pc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Sf={};dn(bf+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Sf[i]=1});var Ne=function(i){qu(t,i);function t(n,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=i.call(this,a?s:qr(s))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=l.yoyoEase,v=s.parent||Ee,x=(sn(n)||$u(n)?xi(n[0]):"length"in s)?[n]:kn(n),M,E,S,w,I,y,A,N;if(o._targets=x.length?mc(x):Zr("GSAP target "+n+" not found. https://gsap.com",!Sn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,p||f||$a(c)||$a(h)){if(s=o.vars,M=o.timeline=new Je({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:x}),M.kill(),M.parent=M._dp=gi(o),M._start=0,f||$a(c)||$a(h)){if(w=x.length,A=f&&hf(f),li(f))for(I in f)~bf.indexOf(I)&&(N||(N={}),N[I]=f[I]);for(E=0;E<w;E++)S=to(s,Sf),S.stagger=0,g&&(S.yoyoEase=g),N&&fs(S,N),y=x[E],S.duration=+$r(c,gi(o),E,y,x),S.delay=(+$r(h,gi(o),E,y,x)||0)-o._delay,!f&&w===1&&S.delay&&(o._delay=h=S.delay,o._start+=h,S.delay=0),M.to(y,S,A?A(E,y,x):0),M._ease=oe.none;M.duration()?c=h=0:o.timeline=0}else if(p){qr(Hn(M.vars.defaults,{ease:"none"})),M._ease=hs(p.ease||s.ease||"none");var V=0,K,D,F;if(sn(p))p.forEach(function(H){return M.to(x,H,">")}),M.duration();else{S={};for(I in p)I==="ease"||I==="easeEach"||N0(I,p[I],S,p.easeEach);for(I in S)for(K=S[I].sort(function(H,J){return H.t-J.t}),V=0,E=0;E<K.length;E++)D=K[E],F={ease:D.e,duration:(D.t-(E?K[E-1].t:0))/100*c},F[I]=D.v,M.to(x,F,V),V+=F.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return d===!0&&!lc&&(Ni=gi(o),Ee.killTweensOf(x),Ni=0),oi(v,gi(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(u||!c&&!p&&o._start===We(v._time)&&bn(u)&&f0(gi(o))&&v.data!=="nested")&&(o._tTime=-xe,o.render(Math.max(0,-h)||0)),m&&af(gi(o),m),o}var e=t.prototype;return e.render=function(s,r,a){var o=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-xe&&!h?l:s<xe?0:s,f,d,p,_,m,g,v,x,M;if(!c)p0(this,s,r,a);else if(u!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(f=u,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,a);if(f=We(u%_),u===l?(p=this._repeat,f=c):(p=~~(u/_),p&&p===We(u/_)&&(f=c,p--),f>c&&(f=c)),g=this._yoyo&&p&1,g&&(M=this._yEase,f=c-f),m=Xs(this._tTime,_),f===o&&!a&&this._initted&&p===m)return this._tTime=u,this;p!==m&&(x&&this._yEase&&yf(x,g),this.vars.repeatRefresh&&!g&&!this._lock&&this._time!==_&&this._initted&&(this._lock=a=1,this.render(We(_*p),!0).invalidate()._lock=0))}if(!this._initted){if(of(this,h?s:f,a,r,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(s,r,a)}if(this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(M||this._ease)(f/c),this._from&&(this.ratio=v=1-v),f&&!o&&!r&&!p&&(Pn(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;x&&x.render(s<0?s:x._dur*x._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&ec(this,s,r,a),Pn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Pn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ec(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Bi(this,1),!r&&!(h&&!o)&&(u||o||g)&&(Pn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,a,o,l){Kr||Mn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Mc(this,c),h=this._ease(c/this._dur),D0(this,s,r,a,o,h,c,l)?this.resetTo(s,r,a,o,1):(oo(this,0),this.parent||sf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Wr(this):this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Ni&&Ni.vars.overwrite!==!0)._first||Wr(this),this.parent&&a!==this.timeline.totalDuration()&&qs(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?kn(s):o,c=this._ptLookup,h=this._pt,u,f,d,p,_,m,g;if((!r||r==="all")&&h0(o,l))return r==="all"&&(this._pt=0),Wr(this);for(u=this._op=this._op||[],r!=="all"&&(Be(r)&&(_={},dn(r,function(v){return _[v]=1}),r=_),r=U0(o,r)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],r==="all"?(u[g]=r,p=f,d={}):(d=u[g]=u[g]||{},p=r);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&ro(this,m,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&Wr(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Yr(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return Yr(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return Ee.killTweensOf(s,r,a)},t}(jr);Hn(Ne.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dn("staggerTo,staggerFrom,staggerFromTo",function(i){Ne[i]=function(){var t=new Je,e=ic.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var bc=function(t,e,n){return t[e]=n},Ef=function(t,e,n){return t[e](n)},O0=function(t,e,n,s){return t[e](s.fp,n)},F0=function(t,e,n){return t.setAttribute(e,n)},lo=function(t,e){return Le(t[e])?Ef:io(t[e])&&t.setAttribute?F0:bc},Tf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},B0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Sc=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},Ec=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},z0=function(t,e,n,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,e,n),r=a},k0=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?ro(this,e,"_pt"):e.dep||(n=1),e=s;return!n},H0=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},Tc=function(t){for(var e=t._pt,n,s,r,a;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:a)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:a=e,e=n}t._pt=r},pn=function(){function i(e,n,s,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=s,this.r=o||Tf,this.d=l||this,this.set=c||bc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=H0,this.m=n,this.mt=r,this.tween=s},i}();dn(pc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return dc[i]=1});In.TweenMax=In.TweenLite=Ne;In.TimelineLite=In.TimelineMax=Je;Ee=new Je({sortChildren:!1,defaults:Ws,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Sn.stringFilter=_c;var us=[],Ka={},V0=[],Xu=0,G0=0,Zl=function(t){return(Ka[t]||V0).map(function(e){return e()})},oc=function(){var t=Date.now(),e=[];t-Xu>2&&(Zl("matchMediaInit"),us.forEach(function(n){var s=n.queries,r=n.conditions,a,o,l,c;for(o in s)a=ai.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Zl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Xu=t,Zl("matchMedia"))},wf=function(){function i(e,n){this.selector=n&&sc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=G0++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Le(n)&&(r=s,s=n,n=Le);var a=this,o=function(){var c=ye,h=a.selector,u;return c&&c!==a&&c.data.push(a),r&&(a.selector=sc(r)),ye=a,u=s.apply(a,arguments),Le(u)&&a._r.push(u),ye=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===Le?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var s=ye;ye=null,n(this),ye=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Ne&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Je?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ne)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s)for(var a=us.length;a--;)us[a].id===this.id&&us.splice(a,1)},t.revert=function(n){this.kill(n||{})},i}(),W0=function(){function i(e){this.contexts=[],this.scope=e,ye&&ye.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){li(n)||(n={matches:n});var a=new wf(0,r||this.scope),o=a.conditions={},l,c,h;ye&&!a.selector&&(a.selector=ye.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=n;for(c in n)c==="all"?h=1:(l=ai.matchMedia(n[c]),l&&(us.indexOf(a)<0&&us.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(oc):l.addEventListener("change",oc)));return h&&s(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i}(),no={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return gf(s)})},timeline:function(t){return new Je(t)},getTweensOf:function(t,e){return Ee.getTweensOf(t,e)},getProperty:function(t,e,n,s){Be(t)&&(t=kn(t)[0]);var r=Fi(t||{}).get,a=n?nf:ef;return n==="native"&&(n=""),t&&(e?a((yn[e]&&yn[e].get||r)(t,e,n,s)):function(o,l,c){return a((yn[o]&&yn[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=kn(t),t.length>1){var s=t.map(function(h){return rn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var a=yn[e],o=Fi(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;Gs._pt=0,u.init(t,n?h+n:h,Gs,0,[t]),u.render(1,u),Gs._pt&&Ec(1,Gs)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var s,r=rn.to(t,fs((s={},s[e]="+=0.1",s.paused=!0,s),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Ee.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=hs(t.ease,Ws.ease)),ku(Ws,t||{})},config:function(t){return ku(Sn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!yn[o]&&!In[o]&&Zr(e+" effect requires "+o+" plugin.")}),Xl[e]=function(o,l,c){return n(kn(o),Hn(l||{},r),c)},a&&(Je.prototype[e]=function(o,l,c){return this.add(Xl[e](o,li(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){oe[t]=hs(e)},parseEase:function(t,e){return arguments.length?hs(t,e):oe},getById:function(t){return Ee.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Je(t),s,r;for(n.smoothChildTiming=bn(t.smoothChildTiming),Ee.remove(n),n._dp=0,n._time=n._tTime=Ee._time,s=Ee._first;s;)r=s._next,(e||!(!s._dur&&s instanceof Ne&&s.vars.onComplete===s._targets[0]))&&oi(n,s,s._start-s._delay),s=r;return oi(Ee,n,0),n},context:function(t,e){return t?new wf(t,e):ye},matchMedia:function(t){return new W0(t)},matchMediaRefresh:function(){return us.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||oc()},addEventListener:function(t,e){var n=Ka[t]||(Ka[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ka[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:b0,wrapYoyo:S0,distribute:hf,random:ff,snap:uf,normalize:M0,getUnit:Ke,clamp:_0,splitColor:_f,toArray:kn,selector:sc,mapRange:pf,pipe:v0,unitize:y0,interpolate:E0,shuffle:cf},install:Ku,effects:Xl,ticker:Mn,updateRoot:Je.updateRoot,plugins:yn,globalTimeline:Ee,core:{PropTween:pn,globals:ju,Tween:Ne,Timeline:Je,Animation:jr,getCache:Fi,_removeLinkedListItem:ro,reverting:function(){return nn},context:function(t){return t&&ye&&(ye.data.push(t),t._ctx=ye),ye},suppressOverwrites:function(t){return lc=t}}};dn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return no[i]=Ne[i]});Mn.add(Je.updateRoot);Gs=no.to({},{duration:0});var X0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},q0=function(t,e){var n=t._targets,s,r,a;for(s in e)for(r=n.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=X0(a,s)),a&&a.modifier&&a.modifier(e[s],t,n[r],s))},Jl=function(t,e){return{name:t,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,c;if(Be(r)&&(l={},dn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}q0(o,r)}}}},rn=no.registerPlugin({name:"attr",init:function(t,e,n,s,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)nn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Jl("roundProps",rc),Jl("modifiers"),Jl("snap",uf))||no;Ne.version=Je.version=rn.version="3.12.5";Ju=1;cc()&&Ys();var Y0=oe.Power0,$0=oe.Power1,Z0=oe.Power2,J0=oe.Power3,K0=oe.Power4,j0=oe.Linear,Q0=oe.Quad,tg=oe.Cubic,eg=oe.Quart,ng=oe.Quint,ig=oe.Strong,sg=oe.Elastic,rg=oe.Back,ag=oe.SteppedEase,og=oe.Bounce,lg=oe.Sine,cg=oe.Expo,hg=oe.Circ;var Af,ki,Js,Lc,vs,ug,Rf,Dc,fg=function(){return typeof window<"u"},yi={},xs=180/Math.PI,Ks=Math.PI/180,Zs=Math.atan2,Cf=1e8,Uc=/([A-Z])/g,dg=/(left|right|width|margin|padding|x)/i,pg=/[\s,\(]\S/,ci={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Rc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},mg=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},gg=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},_g=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Of=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Ff=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},xg=function(t,e,n){return t.style[e]=n},vg=function(t,e,n){return t.style.setProperty(e,n)},yg=function(t,e,n){return t._gsap[e]=n},Mg=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},bg=function(t,e,n,s,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Sg=function(t,e,n,s,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},Te="transform",En=Te+"Origin",Eg=function i(t,e){var n=this,s=this.target,r=s.style,a=s._gsap;if(t in yi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ci[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=vi(s,o)}):this.tfm[t]=a.x?a[t]:vi(s,t),t===En&&(this.tfm.zOrigin=a.zOrigin);else return ci.transform.split(",").forEach(function(o){return i.call(n,o,e)});if(this.props.indexOf(Te)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(En,e,"")),t=Te}(r||e)&&this.props.push(t,e,r[t])},Bf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Tg=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Uc,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Dc(),(!r||!r.isStart)&&!n[Te]&&(Bf(n),s.zOrigin&&n[En]&&(n[En]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},zf=function(t,e){var n={target:t,props:[],revert:Tg,save:Eg};return t._gsap||rn.core.getCache(t),e&&e.split(",").forEach(function(s){return n.save(s)}),n},kf,Cc=function(t,e){var n=ki.createElementNS?ki.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ki.createElement(t);return n&&n.style?n:ki.createElement(t)},hi=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Uc,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,js(e)||e,1)||""},Pf="O,Moz,ms,Ms,Webkit".split(","),js=function(t,e,n){var s=e||vs,r=s.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Pf[a]+t in r););return a<0?null:(a===3?"ms":a>=0?Pf[a]:"")+t},Pc=function(){fg()&&window.document&&(Af=window,ki=Af.document,Js=ki.documentElement,vs=Cc("div")||{style:{}},ug=Cc("div"),Te=js(Te),En=Te+"Origin",vs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",kf=!!js("perspective"),Dc=rn.core.reverting,Lc=1)},wc=function i(t){var e=Cc("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,s=this.nextSibling,r=this.style.cssText,a;if(Js.appendChild(e),e.appendChild(this),this.style.display="block",t)try{a=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=i}catch{}else this._gsapBBox&&(a=this._gsapBBox());return n&&(s?n.insertBefore(this,s):n.appendChild(this)),Js.removeChild(e),this.style.cssText=r,a},If=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Hf=function(t){var e;try{e=t.getBBox()}catch{e=wc.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===wc||(e=wc.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+If(t,["x","cx","x1"])||0,y:+If(t,["y","cy","y1"])||0,width:0,height:0}:e},Vf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Hf(t))},ys=function(t,e){if(e){var n=t.style,s;e in yi&&e!==En&&(e=Te),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Uc,"-$1").toLowerCase())):n.removeAttribute(e)}},Hi=function(t,e,n,s,r,a){var o=new pn(t._pt,e,n,0,1,a?Ff:Of);return t._pt=o,o.b=s,o.e=r,t._props.push(n),o},Lf={deg:1,rad:1,turn:1},wg={grid:1,flex:1},Vi=function i(t,e,n,s){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=vs.style,l=dg.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=s==="px",d=s==="%",p,_,m,g;if(s===a||!r||Lf[s]||Lf[a])return r;if(a!=="px"&&!f&&(r=i(t,e,n,"px")),g=t.getCTM&&Vf(t),(d||a==="%")&&(yi[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],De(d?r/p*u:r/100*p);if(o[l?"width":"height"]=u+(f?a:s),_=~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===ki||!_.appendChild)&&(_=ki.body),m=_._gsap,m&&d&&m.width&&l&&m.time===Mn.time&&!m.uncache)return De(r/m.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+s,p=t[h],v?t.style[e]=v:ys(t,e)}else(d||a==="%")&&!wg[hi(_,"display")]&&(o.position=hi(t,"position")),_===t&&(o.position="static"),_.appendChild(vs),p=vs[h],_.removeChild(vs),o.position="absolute";return l&&d&&(m=Fi(_),m.time=Mn.time,m.width=_[h]),De(f?p*r/u:p&&r?u/p*r:0)},vi=function(t,e,n,s){var r;return Lc||Pc(),e in ci&&e!=="transform"&&(e=ci[e],~e.indexOf(",")&&(e=e.split(",")[0])),yi[e]&&e!=="transform"?(r=na(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:ho(hi(t,En))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=co[e]&&co[e](t,e,n)||hi(t,e)||gc(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Vi(t,e,r,n)+n:r},Ag=function(t,e,n,s){if(!n||n==="none"){var r=js(e,t,1),a=r&&hi(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var o=new pn(this._pt,t.style,e,0,1,Sc),l=0,c=0,h,u,f,d,p,_,m,g,v,x,M,E;if(o.b=n,o.e=s,n+="",s+="",s==="auto"&&(_=t.style[e],t.style[e]=s,s=hi(t,e)||s,_?t.style[e]=_:ys(t,e)),h=[n,s],_c(h),n=h[0],s=h[1],f=n.match(ds)||[],E=s.match(ds)||[],E.length){for(;u=ds.exec(s);)m=u[0],v=s.substring(l,u.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(d=parseFloat(_)||0,M=_.substr((d+"").length),m.charAt(1)==="="&&(m=ps(d,m)+M),g=parseFloat(m),x=m.substr((g+"").length),l=ds.lastIndex-x.length,x||(x=x||Sn.units[e]||M,l===s.length&&(s+=x,o.e+=x)),M!==x&&(d=Vi(t,e,_,x)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:g-d,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=e==="display"&&s==="none"?Ff:Of;return uc.test(s)&&(o.e=0),this._pt=o,o},Df={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Rg=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=Df[n]||n,e[1]=Df[s]||s,e.join(" ")},Cg=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],yi[o]&&(l=1,o=o==="transformOrigin"?En:Te),ys(n,o);l&&(ys(n,Te),a&&(a.svg&&n.removeAttribute("transform"),na(n,1),a.uncache=1,Bf(s)))}},co={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var a=t._pt=new pn(t._pt,e,n,0,0,Cg);return a.u=s,a.pr=-10,a.tween=r,t._props.push(n),1}}},ea=[1,0,0,1,0,0],Gf={},Wf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Uf=function(t){var e=hi(t,Te);return Wf(e)?ea:e.substr(7).match(hc).map(De)},Nc=function(t,e){var n=t._gsap||Fi(t),s=t.style,r=Uf(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ea:r):(r===ea&&!t.offsetParent&&t!==Js&&!n.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent)&&(c=1,o=t.nextElementSibling,Js.appendChild(t)),r=Uf(t),l?s.display=l:ys(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Js.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Ic=function(t,e,n,s,r,a){var o=t._gsap,l=r||Nc(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,f=o.yOffset||0,d=l[0],p=l[1],_=l[2],m=l[3],g=l[4],v=l[5],x=e.split(" "),M=parseFloat(x[0])||0,E=parseFloat(x[1])||0,S,w,I,y;n?l!==ea&&(w=d*m-p*_)&&(I=M*(m/w)+E*(-_/w)+(_*v-m*g)/w,y=M*(-p/w)+E*(d/w)-(d*v-p*g)/w,M=I,E=y):(S=Hf(t),M=S.x+(~x[0].indexOf("%")?M/100*S.width:M),E=S.y+(~(x[1]||x[0]).indexOf("%")?E/100*S.height:E)),s||s!==!1&&o.smooth?(g=M-c,v=E-h,o.xOffset=u+(g*d+v*_)-g,o.yOffset=f+(g*p+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=E,o.smooth=!!s,o.origin=e,o.originIsAbsolute=!!n,t.style[En]="0px 0px",a&&(Hi(a,o,"xOrigin",c,M),Hi(a,o,"yOrigin",h,E),Hi(a,o,"xOffset",u,o.xOffset),Hi(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+E)},na=function(t,e){var n=t._gsap||new xc(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=hi(t,En)||"0",h,u,f,d,p,_,m,g,v,x,M,E,S,w,I,y,A,N,V,K,D,F,H,J,Q,j,st,O,et,B,$,X;return h=u=f=_=m=g=v=x=M=0,d=p=1,n.svg=!!(t.getCTM&&Vf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Te]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Te]!=="none"?l[Te]:"")),s.scale=s.rotate=s.translate="none"),w=Nc(t,n.svg),n.svg&&(n.uncache?(Q=t.getBBox(),c=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",J=""):J=!e&&t.getAttribute("data-svg-origin"),Ic(t,J||c,!!J||n.originIsAbsolute,n.smooth!==!1,w)),E=n.xOrigin||0,S=n.yOrigin||0,w!==ea&&(N=w[0],V=w[1],K=w[2],D=w[3],h=F=w[4],u=H=w[5],w.length===6?(d=Math.sqrt(N*N+V*V),p=Math.sqrt(D*D+K*K),_=N||V?Zs(V,N)*xs:0,v=K||D?Zs(K,D)*xs+_:0,v&&(p*=Math.abs(Math.cos(v*Ks))),n.svg&&(h-=E-(E*N+S*K),u-=S-(E*V+S*D))):(X=w[6],B=w[7],st=w[8],O=w[9],et=w[10],$=w[11],h=w[12],u=w[13],f=w[14],I=Zs(X,et),m=I*xs,I&&(y=Math.cos(-I),A=Math.sin(-I),J=F*y+st*A,Q=H*y+O*A,j=X*y+et*A,st=F*-A+st*y,O=H*-A+O*y,et=X*-A+et*y,$=B*-A+$*y,F=J,H=Q,X=j),I=Zs(-K,et),g=I*xs,I&&(y=Math.cos(-I),A=Math.sin(-I),J=N*y-st*A,Q=V*y-O*A,j=K*y-et*A,$=D*A+$*y,N=J,V=Q,K=j),I=Zs(V,N),_=I*xs,I&&(y=Math.cos(I),A=Math.sin(I),J=N*y+V*A,Q=F*y+H*A,V=V*y-N*A,H=H*y-F*A,N=J,F=Q),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),d=De(Math.sqrt(N*N+V*V+K*K)),p=De(Math.sqrt(H*H+X*X)),I=Zs(F,H),v=Math.abs(I)>2e-4?I*xs:0,M=$?1/($<0?-$:$):0),n.svg&&(J=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Wf(hi(t,Te)),J&&t.setAttribute("transform",J))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=De(d),n.scaleY=De(p),n.rotation=De(_)+o,n.rotationX=De(m)+o,n.rotationY=De(g)+o,n.skewX=v+o,n.skewY=x+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[En]=ho(c)),n.xOffset=n.yOffset=0,n.force3D=Sn.force3D,n.renderTransform=n.svg?Ig:kf?Xf:Pg,n.uncache=0,n},ho=function(t){return(t=t.split(" "))[0]+" "+t[1]},Ac=function(t,e,n){var s=Ke(e);return De(parseFloat(e)+parseFloat(Vi(t,"x",n+"px",s)))+s},Pg=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Xf(t,e)},gs="0deg",ta="0px",_s=") ",Xf=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,x=n.zOrigin,M="",E=g==="auto"&&t&&t!==1||g===!0;if(x&&(u!==gs||h!==gs)){var S=parseFloat(h)*Ks,w=Math.sin(S),I=Math.cos(S),y;S=parseFloat(u)*Ks,y=Math.cos(S),a=Ac(v,a,w*y*-x),o=Ac(v,o,-Math.sin(S)*-x),l=Ac(v,l,I*y*-x+x)}m!==ta&&(M+="perspective("+m+_s),(s||r)&&(M+="translate("+s+"%, "+r+"%) "),(E||a!==ta||o!==ta||l!==ta)&&(M+=l!==ta||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+_s),c!==gs&&(M+="rotate("+c+_s),h!==gs&&(M+="rotateY("+h+_s),u!==gs&&(M+="rotateX("+u+_s),(f!==gs||d!==gs)&&(M+="skew("+f+", "+d+_s),(p!==1||_!==1)&&(M+="scale("+p+", "+_+_s),v.style[Te]=M||"translate(0, 0)"},Ig=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,x=parseFloat(a),M=parseFloat(o),E,S,w,I,y;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ks,c*=Ks,E=Math.cos(l)*u,S=Math.sin(l)*u,w=Math.sin(l-c)*-f,I=Math.cos(l-c)*f,c&&(h*=Ks,y=Math.tan(c-h),y=Math.sqrt(1+y*y),w*=y,I*=y,h&&(y=Math.tan(h),y=Math.sqrt(1+y*y),E*=y,S*=y)),E=De(E),S=De(S),w=De(w),I=De(I)):(E=u,I=f,S=w=0),(x&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(x=Vi(d,"x",a,"px"),M=Vi(d,"y",o,"px")),(p||_||m||g)&&(x=De(x+p-(p*E+_*w)+m),M=De(M+_-(p*S+_*I)+g)),(s||r)&&(y=d.getBBox(),x=De(x+s/100*y.width),M=De(M+r/100*y.height)),y="matrix("+E+","+S+","+w+","+I+","+x+","+M+")",d.setAttribute("transform",y),v&&(d.style[Te]=y)},Lg=function(t,e,n,s,r){var a=360,o=Be(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?xs:1),c=l-s,h=s+c+"deg",u,f;return o&&(u=r.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*Cf)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*Cf)%a-~~(c/a)*a)),t._pt=f=new pn(t._pt,e,n,s,c,mg),f.e=h,f.u="deg",t._props.push(n),f},Nf=function(t,e){for(var n in e)t[n]=e[n];return t},Dg=function(t,e,n){var s=Nf({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,u,f,d,p;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Te]=e,o=na(n,1),ys(n,Te),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Te],a[Te]=e,o=na(n,1),a[Te]=c);for(l in yi)c=s[l],h=o[l],c!==h&&r.indexOf(l)<0&&(d=Ke(c),p=Ke(h),u=d!==p?Vi(n,l,c,p):parseFloat(c),f=parseFloat(h),t._pt=new pn(t._pt,o,l,u,f-u,Rc),t._pt.u=p||0,t._props.push(l));Nf(o,s)};dn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",a=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(o){return t<2?i+o:"border"+o+i});co[t>1?"border"+i:i]=function(o,l,c,h,u){var f,d;if(arguments.length<4)return f=a.map(function(p){return vi(o,p,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},a.forEach(function(p,_){return d[p]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,d,u)}});var Oc={name:"css",register:Pc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,u,f,d,p,_,m,g,v,x,M,E,S,w,I;Lc||Pc(),this.styles=this.styles||zf(t),I=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(yn[_]&&yc(_,e,n,s,t,r)))){if(d=typeof h,p=co[_],d==="function"&&(h=h.call(n,s,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=$s(h)),p)p(this,t,_,h,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",_i.lastIndex=0,_i.test(c)||(m=Ke(c),g=Ke(h)),g?m!==g&&(c=Vi(t,_,c,g)+g):m&&(h+=m),this.add(o,"setProperty",c,h,s,r,0,0,_),a.push(_),I.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],Be(c)&&~c.indexOf("random(")&&(c=$s(c)),Ke(c+"")||c==="auto"||(c+=Sn.units[_]||Ke(vi(t,_))||""),(c+"").charAt(1)==="="&&(c=vi(t,_))):c=vi(t,_),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),_ in ci&&(_==="autoAlpha"&&(f===1&&vi(t,"visibility")==="hidden"&&u&&(f=0),I.push("visibility",0,o.visibility),Hi(this,o,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=ci[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in yi,x){if(this.styles.save(_),M||(E=t._gsap,E.renderTransform&&!e.parseTransform||na(t,e.parseTransform),S=e.smoothOrigin!==!1&&E.smooth,M=this._pt=new pn(this._pt,o,Te,0,1,E.renderTransform,E,0,-1),M.dep=1),_==="scale")this._pt=new pn(this._pt,E,"scaleY",E.scaleY,(v?ps(E.scaleY,v+u):u)-E.scaleY||0,Rc),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){I.push(En,0,o[En]),h=Rg(h),E.svg?Ic(t,h,0,S,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==E.zOrigin&&Hi(this,E,"zOrigin",E.zOrigin,g),Hi(this,o,_,ho(c),ho(h)));continue}else if(_==="svgOrigin"){Ic(t,h,1,S,0,this);continue}else if(_ in Gf){Lg(this,E,_,f,v?ps(f,v+h):h);continue}else if(_==="smoothOrigin"){Hi(this,E,"smooth",E.smooth,h);continue}else if(_==="force3D"){E[_]=h;continue}else if(_==="transform"){Dg(this,h,t);continue}}else _ in o||(_=js(_)||_);if(x||(u||u===0)&&(f||f===0)&&!pg.test(h)&&_ in o)m=(c+"").substr((f+"").length),u||(u=0),g=Ke(h)||(_ in Sn.units?Sn.units[_]:m),m!==g&&(f=Vi(t,_,c,g)),this._pt=new pn(this._pt,x?E:o,_,f,(v?ps(f,v+u):u)-f,!x&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?_g:Rc),this._pt.u=g||0,m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=gg);else if(_ in o)Ag.call(this,t,_,c,v?v+h:h);else if(_ in t)this.add(t,_,c||t[_],v?v+h:h,s,r);else if(_!=="parseTransform"){so(_,h);continue}x||(_ in o?I.push(_,0,o[_]):I.push(_,1,c||t[_])),a.push(_)}}w&&Tc(this)},render:function(t,e){if(e.tween._time||!Dc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:vi,aliases:ci,getSetter:function(t,e,n){var s=ci[e];return s&&s.indexOf(",")<0&&(e=s),e in yi&&e!==En&&(t._gsap.x||vi(t,"x"))?n&&Rf===n?e==="scale"?Mg:yg:(Rf=n||{})&&(e==="scale"?bg:Sg):t.style&&!io(t.style[e])?xg:~e.indexOf("-")?vg:lo(t,e)},core:{_removeProperty:ys,_getMatrix:Nc}};rn.utils.checkPrefix=js;rn.core.getStyleSaver=zf;(function(i,t,e,n){var s=dn(i+","+t+","+e,function(r){yi[r]=1});dn(t,function(r){Sn.units[r]="deg",Gf[r]=1}),ci[s[13]]=i+","+t,dn(n,function(r){var a=r.split(":");ci[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Sn.units[i]="px"});rn.registerPlugin(Oc);var he=rn.registerPlugin(Oc)||rn,lS=he.core.Tween;var au="160";var Ug=0,qf=1,Ng=2;var Rp=1,Og=2,wi=3,fi=0,Fe=1,je=2;var Ji=0,vr=1,Yf=2,$f=3,Zf=4,Fg=5,ws=100,Bg=101,zg=102,Jf=103,Kf=104,kg=200,Hg=201,Vg=202,Gg=203,vh=204,yh=205,Wg=206,Xg=207,qg=208,Yg=209,$g=210,Zg=211,Jg=212,Kg=213,jg=214,Qg=0,t_=1,e_=2,Vo=3,n_=4,i_=5,s_=6,r_=7,Cp=0,a_=1,o_=2,Ki=0,l_=1,c_=2,h_=3,ou=4,u_=5,f_=6;var Pp=300,Sr=301,Er=302,Mh=303,bh=304,bl=306,pa=1e3,Kn=1001,ma=1002,_n=1003,jf=1004;var Fc=1005;var Gn=1006,d_=1007;var ga=1008;var ji=1009,p_=1010,m_=1011,lu=1012,Ip=1013,$i=1014,Zi=1015,_a=1016,Lp=1017,Dp=1018,Cs=1020,g_=1021,jn=1023,__=1024,x_=1025,Ps=1026,Tr=1027,v_=1028,Up=1029,y_=1030,Np=1031,Op=1033,Bc=33776,zc=33777,kc=33778,Hc=33779,Qf=35840,td=35841,ed=35842,nd=35843,Fp=36196,id=37492,sd=37496,rd=37808,ad=37809,od=37810,ld=37811,cd=37812,hd=37813,ud=37814,fd=37815,dd=37816,pd=37817,md=37818,gd=37819,_d=37820,xd=37821,Vc=36492,vd=36494,yd=36495,M_=36283,Md=36284,bd=36285,Sd=36286;var Go=2300,Wo=2301,Gc=2302,Ed=2400,Td=2401,wd=2402;var Bp=3e3,Is=3001,b_=3200,S_=3201,zp=0,E_=1,Wn="",we="srgb",Ci="srgb-linear",cu="display-p3",Sl="display-p3-linear",Xo="linear",ve="srgb",qo="rec709",Yo="p3";var Qs=7680;var Ad=519,T_=512,w_=513,A_=514,kp=515,R_=516,C_=517,P_=518,I_=519,Rd=35044;var Cd="300 es",Sh=1035,Ri=2e3,$o=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,yr=Math.PI/180,xa=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function L_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function D_(i,t,e){return i!==t?(e-i)/(t-i):0}function la(i,t,e){return(1-e)*i+e*t}function U_(i,t,e,n){return la(i,t,1-Math.exp(-e*n))}function N_(i,t=1){return t-Math.abs(hu(i,t*2)-t)}function O_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function F_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function B_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function z_(i,t){return i+Math.random()*(t-i)}function k_(i){return i*(.5-Math.random())}function H_(i){i!==void 0&&(Pd=i);let t=Pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V_(i){return i*yr}function G_(i){return i*xa}function Eh(i){return(i&i-1)===0&&i!==0}function W_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X_(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var An={DEG2RAD:yr,RAD2DEG:xa,generateUUID:Fs,clamp:qe,euclideanModulo:hu,mapLinear:L_,inverseLerp:D_,lerp:la,damp:U_,pingpong:N_,smoothstep:O_,smootherstep:F_,randInt:B_,randFloat:z_,randFloatSpread:k_,seededRandom:H_,degToRad:V_,radToDeg:G_,isPowerOfTwo:Eh,ceilPowerOfTwo:W_,floorPowerOfTwo:Zo,setQuaternionFromProperEuler:X_,normalize:mn,denormalize:mr},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],x=s[4],M=s[7],E=s[2],S=s[5],w=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*x+l*S,r[6]=a*g+o*M+l*w,r[1]=c*_+h*v+u*E,r[4]=c*m+h*x+u*S,r[7]=c*g+h*M+u*w,r[2]=f*_+d*v+p*E,r[5]=f*m+d*x+p*S,r[8]=f*g+d*M+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new ne;function Hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function q_(){let i=va("canvas");return i.style.display="block",i}var Id={};function ca(i){i in Id||(Id[i]=!0,console.warn(i))}var Ld=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dd=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),uo={[Ci]:{transfer:Xo,primaries:qo,toReference:i=>i,fromReference:i=>i},[we]:{transfer:ve,primaries:qo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Sl]:{transfer:Xo,primaries:Yo,toReference:i=>i.applyMatrix3(Dd),fromReference:i=>i.applyMatrix3(Ld)},[cu]:{transfer:ve,primaries:Yo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Dd),fromReference:i=>i.applyMatrix3(Ld).convertLinearToSRGB()}},Y_=new Set([Ci,Sl]),de={enabled:!0,_workingColorSpace:Ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Y_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=uo[t].toReference,s=uo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return uo[i].primaries},getTransfer:function(i){return i===Wn?Xo:uo[i].transfer}};function Mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Jo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=va("canvas")),tr.width=t.width,tr.height=t.height;let n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mr(e[n]/255)*255):e[n]=Mr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$_=0,Ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Fs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z_=0,Un=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Gn,a=ga,o=jn,l=ji,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Fs(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Is?we:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===we?Is:Bp}set encoding(t){ca("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Is?we:Wn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Pp;Un.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,M=(d+1)/2,E=(g+1)/2,S=(h+f)/4,w=(u+_)/4,I=(p+m)/4;return x>M&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=w/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(ca("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Is?we:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wh=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==p){let m=1-o,g=l*f+c*d+h*p+u*_,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let E=Math.sqrt(x),S=Math.atan2(E,g*v);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let M=o*v;if(l=l*m+f*M,c=c*m+d*M,h=h*m+p*M,u=u*m+_*M,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new P,Ud=new ts,Qe=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),po.subVectors(this.max,ia),er.subVectors(t.a,ia),nr.subVectors(t.b,ia),ir.subVectors(t.c,ia),Gi.subVectors(nr,er),Wi.subVectors(ir,nr),Ms.subVectors(er,ir);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-Ms.z,Ms.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,Ms.z,0,-Ms.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-Ms.y,Ms.x,0];return!$c(e,er,nr,ir,po)||(e=[1,0,0,0,1,0,0,0,1],!$c(e,er,nr,ir,po))?!1:(mo.crossVectors(Gi,Wi),e=[mo.x,mo.y,mo.z],$c(e,er,nr,ir,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,fo=new Qe,er=new P,nr=new P,ir=new P,Gi=new P,Wi=new P,Ms=new P,ia=new P,po=new P,mo=new P,bs=new P;function $c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var J_=new Qe,sa=new P,Zc=new P,es=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):J_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(Zc)),this.expandByPoint(sa.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new P,Jc=new P,go=new P,Xi=new P,Kc=new P,_o=new P,jc=new P,ya=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(go),o=Xi.dot(this.direction),l=-Xi.dot(go),c=Xi.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(go,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){Kc.subVectors(e,t),_o.subVectors(n,t),jc.crossVectors(Kc,_o);let a=this.direction.dot(jc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,t);let l=o*this.direction.dot(_o.crossVectors(Xi,_o));if(l<0)return null;let c=o*this.direction.dot(Kc.cross(Xi));if(c<0||l+c>a)return null;let h=-o*Xi.dot(jc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(K_,t,j_)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),qi.crossVectors(n,Ln),qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),qi.crossVectors(n,Ln)),qi.normalize(),xo.crossVectors(Ln,qi),s[0]=qi.x,s[4]=xo.x,s[8]=Ln.x,s[1]=qi.y,s[5]=xo.y,s[9]=Ln.y,s[2]=qi.z,s[6]=xo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],x=n[7],M=n[11],E=n[15],S=s[0],w=s[4],I=s[8],y=s[12],A=s[1],N=s[5],V=s[9],K=s[13],D=s[2],F=s[6],H=s[10],J=s[14],Q=s[3],j=s[7],st=s[11],O=s[15];return r[0]=a*S+o*A+l*D+c*Q,r[4]=a*w+o*N+l*F+c*j,r[8]=a*I+o*V+l*H+c*st,r[12]=a*y+o*K+l*J+c*O,r[1]=h*S+u*A+f*D+d*Q,r[5]=h*w+u*N+f*F+d*j,r[9]=h*I+u*V+f*H+d*st,r[13]=h*y+u*K+f*J+d*O,r[2]=p*S+_*A+m*D+g*Q,r[6]=p*w+_*N+m*F+g*j,r[10]=p*I+_*V+m*H+g*st,r[14]=p*y+_*K+m*J+g*O,r[3]=v*S+x*A+M*D+E*Q,r[7]=v*w+x*N+M*F+E*j,r[11]=v*I+x*V+M*H+E*st,r[15]=v*y+x*K+M*J+E*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15];return p*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+g*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=u*m*c-_*f*c+_*l*d-o*m*d-u*l*g+o*f*g,x=p*f*c-h*m*c-p*l*d+a*m*d+h*l*g-a*f*g,M=h*_*c-p*u*c+p*o*d-a*_*d-h*o*g+a*u*g,E=p*u*l-h*_*l-p*o*f+a*_*f+h*o*m-a*u*m,S=e*v+n*x+s*M+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*g-n*f*g)*w,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*g+n*l*g)*w,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*w,t[4]=x*w,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*g+e*f*g)*w,t[6]=(p*l*r-a*m*r-p*s*c+e*m*c+a*s*g-e*l*g)*w,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*w,t[8]=M*w,t[9]=(p*u*r-h*_*r-p*n*d+e*_*d+h*n*g-e*u*g)*w,t[10]=(a*_*r-p*o*r+p*n*c-e*_*c-a*n*g+e*o*g)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*w,t[12]=E*w,t[13]=(h*_*s-p*u*s+p*n*f-e*_*f-h*n*m+e*u*m)*w,t[14]=(p*o*s-a*_*s-p*n*l+e*_*l+a*n*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,x=l*h,M=l*u,E=n.x,S=n.y,w=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+M)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+x)*w,s[9]=(m-v)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),o=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/a,u=1/o;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Ri)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===$o)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ri){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,p,_;if(o===Ri)p=(a+r)*u,_=-2*u;else if(o===$o)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new P,Zn=new Re,K_=new P(0,0,0),j_=new P(1,1,1),qi=new P,xo=new P,Ln=new P,Nd=new Re,Od=new ts,Qo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Od.setFromEuler(this),this.setFromQuaternion(Od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qo.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q_=0,Fd=new P,rr=new ts,Si=new Re,vo=new P,ra=new P,tx=new P,ex=new ts,Bd=new P(1,0,0),zd=new P(0,1,0),kd=new P(0,0,1),nx={type:"added"},ix={type:"removed"},cn=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Qo,n=new ts,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ne}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Bd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ra,vo,this.up):Si.lookAt(vo,ra,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Si),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(nx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ix)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new P(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new P,Ei=new P,Qc=new P,Ti=new P,ar=new P,or=new P,Hd=new P,th=new P,eh=new P,nh=new P,yo=!1,Rs=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ei.subVectors(n,e),Qc.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Ei),l=Jn.dot(Qc),c=Ei.dot(Ei),h=Ei.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getUV(t,e,n,s,r,a,o,l){return yo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yo=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return yo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),yo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),th.subVectors(t,n);let l=ar.dot(th),c=or.dot(th);if(l<=0&&c<=0)return e.copy(n);eh.subVectors(t,s);let h=ar.dot(eh),u=or.dot(eh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ar,a);nh.subVectors(t,r);let d=ar.dot(nh),p=or.dot(nh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(or,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Hd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Hd,o);let g=1/(m+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=hu(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ih(a,r,t+1/3),this.g=ih(a,r,t),this.b=ih(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}copyLinearToSRGB(t){return this.r=Xc(t.r),this.g=Xc(t.g),this.b=Xc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return de.fromWorkingColorSpace(on.copy(this),t),Math.round(qe(on.r*255,0,255))*65536+Math.round(qe(on.g*255,0,255))*256+Math.round(qe(on.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=we){de.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Mo);let n=la(Yi.h,Mo.h,e),s=la(Yi.s,Mo.s,e),r=la(Yi.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new zt;zt.NAMES=Vp;var sx=0,ns=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=vr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vh&&(n.blendSrc=this.blendSrc),this.blendDst!==yh&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new P,bo=new mt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rd&&(t.usage=this.usage),t}};var tl=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var el=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}};var rx=0,Vn=new Re,sh=new cn,lr=new P,Dn=new Qe,aa=new Qe,Xe=new P,$e=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?el:tl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Dn.min,aa.min),Dn.expandByPoint(Xe),Xe.addVectors(Dn.max,aa.max),Dn.expandByPoint(Xe)):(Dn.expandByPoint(aa.min),Dn.expandByPoint(aa.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),Xe.add(lr)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<o;A++)c[A]=new P,h[A]=new P;let u=new P,f=new P,d=new P,p=new mt,_=new mt,m=new mt,g=new P,v=new P;function x(A,N,V){u.fromArray(s,A*3),f.fromArray(s,N*3),d.fromArray(s,V*3),p.fromArray(a,A*2),_.fromArray(a,N*2),m.fromArray(a,V*2),f.sub(u),d.sub(u),_.sub(p),m.sub(p);let K=1/(_.x*m.y-m.x*_.y);isFinite(K)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(K),v.copy(d).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(K),c[A].add(g),c[N].add(g),c[V].add(g),h[A].add(v),h[N].add(v),h[V].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,N=M.length;A<N;++A){let V=M[A],K=V.start,D=V.count;for(let F=K,H=K+D;F<H;F+=3)x(n[F+0],n[F+1],n[F+2])}let E=new P,S=new P,w=new P,I=new P;function y(A){w.fromArray(r,A*3),I.copy(w);let N=c[A];E.copy(N),E.sub(w.multiplyScalar(w.dot(N))).normalize(),S.crossVectors(I,N);let K=S.dot(h[A])<0?-1:1;l[A*4]=E.x,l[A*4+1]=E.y,l[A*4+2]=E.z,l[A*4+3]=K}for(let A=0,N=M.length;A<N;++A){let V=M[A],K=V.start,D=V.count;for(let F=K,H=K+D;F<H;F+=3)y(n[F+0]),y(n[F+1]),y(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Re,Ss=new ya,So=new es,Gd=new P,cr=new P,hr=new P,ur=new P,rh=new P,Eo=new P,To=new mt,wo=new mt,Ao=new mt,Wd=new P,Xd=new P,qd=new P,Ro=new P,Co=new P,Pt=class extends cn{constructor(t=new $e,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rh.fromBufferAttribute(u,t),a?Eo.addScaledVector(rh,h):Eo.addScaledVector(rh.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(So.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(So,Gd)===null||Ss.origin.distanceToSquared(Gd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,E=x;M<E;M+=3){let S=o.getX(M),w=o.getX(M+1),I=o.getX(M+2);s=Po(this,g,t,n,c,h,u,S,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),x=o.getX(m+1),M=o.getX(m+2);s=Po(this,a,t,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,E=x;M<E;M+=3){let S=M,w=M+1,I=M+2;s=Po(this,g,t,n,c,h,u,S,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,x=m+1,M=m+2;s=Po(this,a,t,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ax(i,t,e,n,s,r,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,cr),i.getVertexPosition(l,hr),i.getVertexPosition(c,ur);let h=ax(i,t,e,n,cr,hr,ur,Ro);if(h){s&&(To.fromBufferAttribute(s,o),wo.fromBufferAttribute(s,l),Ao.fromBufferAttribute(s,c),h.uv=Rs.getInterpolation(Ro,cr,hr,ur,To,wo,Ao,new mt)),r&&(To.fromBufferAttribute(r,o),wo.fromBufferAttribute(r,l),Ao.fromBufferAttribute(r,c),h.uv1=Rs.getInterpolation(Ro,cr,hr,ur,To,wo,Ao,new mt),h.uv2=h.uv1),a&&(Wd.fromBufferAttribute(a,o),Xd.fromBufferAttribute(a,l),qd.fromBufferAttribute(a,c),h.normal=Rs.getInterpolation(Ro,cr,hr,ur,Wd,Xd,qd,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Rs.getNormal(cr,hr,ur,u.normal),h.face=u}return h}var Qn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function p(_,m,g,v,x,M,E,S,w,I,y){let A=M/w,N=E/I,V=M/2,K=E/2,D=S/2,F=w+1,H=I+1,J=0,Q=0,j=new P;for(let st=0;st<H;st++){let O=st*N-K;for(let et=0;et<F;et++){let B=et*A-V;j[_]=B*v,j[m]=O*x,j[g]=D,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(et/w),u.push(1-st/I),J+=1}}for(let st=0;st<I;st++)for(let O=0;O<w;O++){let et=f+O+F*st,B=f+O+F*(st+1),$=f+(O+1)+F*(st+1),X=f+(O+1)+F*st;l.push(et,B,X),l.push(B,$,X),Q+=6}o.addGroup(d,Q,y),d+=Q,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=wr(i[e]);for(let s in n)t[s]=n[s]}return t}function ox(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gp(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var lx={clone:wr,merge:gn},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=ox(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},nl=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends nl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,Ah=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new ln(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new ln(fr,dr,t,e);a.layers=this.layers,this.add(a);let o=new ln(fr,dr,t,e);o.layers=this.layers,this.add(o);let l=new ln(fr,dr,t,e);l.layers=this.layers,this.add(l);let c=new ln(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends Un{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rh=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ca("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Is?we:Wn),this.texture=new il(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Ji});r.uniforms.tEquirect.value=e;let a=new Pt(s,r),o=e.minFilter;return e.minFilter===ga&&(e.minFilter=Gn),new Ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ah=new P,ux=new P,fx=new ne,Ai=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ah.subVectors(n,e).cross(ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fx.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new es,Io=new P,ba=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],_=s[10],m=s[11],g=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-d,M-g).normalize(),n[1].setComponents(l+r,f+c,m+d,M+g).normalize(),n[2].setComponents(l+a,f+h,m+p,M+v).normalize(),n[3].setComponents(l-a,f-h,m-p,M-v).normalize(),n[4].setComponents(l-o,f-u,m-_,M-x).normalize(),e===Ri)n[5].setComponents(l+o,f+u,m+_,M+x).normalize();else if(e===$o)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dx(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,p=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&p.length===0&&i.bufferSubData(u,0,f),p.length!==0){for(let _=0,m=p.length;_<m;_++){let g=p[_];e?i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count):i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var wn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let x=0;x<c;x++){let M=x*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;d.push(x,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Bx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,nv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,av=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,ov=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,yv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ov=`#ifdef USE_NORMALMAP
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
#endif`,Fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,jv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ly=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,My=`#define DISTANCE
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
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ny=`#define PHONG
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
}`,Oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fy=`#define STANDARD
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
}`,By=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,zy=`#define TOON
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
}`,ky=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,qy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:_x,alphatest_fragment:xx,alphatest_pars_fragment:vx,aomap_fragment:yx,aomap_pars_fragment:Mx,batching_pars_vertex:bx,batching_vertex:Sx,begin_vertex:Ex,beginnormal_vertex:Tx,bsdfs:wx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Ux,color_pars_vertex:Nx,color_vertex:Ox,common:Fx,cube_uv_reflection_fragment:Bx,defaultnormal_vertex:zx,displacementmap_pars_vertex:kx,displacementmap_vertex:Hx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:qx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:$x,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:ov,envmap_vertex:Jx,fog_vertex:Kx,fog_pars_vertex:jx,fog_fragment:Qx,fog_pars_fragment:tv,gradientmap_pars_fragment:ev,lightmap_fragment:nv,lightmap_pars_fragment:iv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:rv,lights_pars_begin:av,lights_toon_fragment:lv,lights_toon_pars_fragment:cv,lights_phong_fragment:hv,lights_phong_pars_fragment:uv,lights_physical_fragment:fv,lights_physical_pars_fragment:dv,lights_fragment_begin:pv,lights_fragment_maps:mv,lights_fragment_end:gv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:xv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:yv,map_fragment:Mv,map_pars_fragment:bv,map_particle_fragment:Sv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:wv,morphcolor_vertex:Av,morphnormal_vertex:Rv,morphtarget_pars_vertex:Cv,morphtarget_vertex:Pv,normal_fragment_begin:Iv,normal_fragment_maps:Lv,normal_pars_fragment:Dv,normal_pars_vertex:Uv,normal_vertex:Nv,normalmap_pars_fragment:Ov,clearcoat_normal_fragment_begin:Fv,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:zv,iridescence_pars_fragment:kv,opaque_fragment:Hv,packing:Vv,premultiplied_alpha_fragment:Gv,project_vertex:Wv,dithering_fragment:Xv,dithering_pars_fragment:qv,roughnessmap_fragment:Yv,roughnessmap_pars_fragment:$v,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Jv,shadowmap_vertex:Kv,shadowmask_pars_fragment:jv,skinbase_vertex:Qv,skinning_pars_vertex:ty,skinning_vertex:ey,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:hy,uv_vertex:uy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:_y,cube_frag:xy,depth_vert:vy,depth_frag:yy,distanceRGBA_vert:My,distanceRGBA_frag:by,equirect_vert:Sy,equirect_frag:Ey,linedashed_vert:Ty,linedashed_frag:wy,meshbasic_vert:Ay,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Py,meshmatcap_vert:Iy,meshmatcap_frag:Ly,meshnormal_vert:Dy,meshnormal_frag:Uy,meshphong_vert:Ny,meshphong_frag:Oy,meshphysical_vert:Fy,meshphysical_frag:By,meshtoon_vert:zy,meshtoon_frag:ky,points_vert:Hy,points_frag:Vy,shadow_vert:Gy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},dt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ui={basic:{uniforms:gn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:gn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:gn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:gn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:gn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:gn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:gn([dt.points,dt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:gn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:gn([dt.common,dt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:gn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:gn([dt.sprite,dt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:gn([dt.common,dt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:gn([dt.lights,dt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Lo={r:0,b:0,g:0};function Yy(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(m,g){let v=!1,x=g.isScene===!0?g.background:null;x&&x.isTexture&&(x=(g.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===bl)?(h===void 0&&(h=new Pt(new Qn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:wr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=de.getTransfer(x.colorSpace)!==ve,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Pt(new wn(2,2),new Ii({name:"BackgroundMaterial",uniforms:wr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,g){m.getRGB(Lo,Gp(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:p}}function $y(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(D,F,H,J,Q){let j=!1;if(a){let st=_(J,H,F);c!==st&&(c=st,d(c.object)),j=g(D,J,H,Q),j&&v(D,J,H,Q)}else{let st=F.wireframe===!0;(c.geometry!==J.id||c.program!==H.id||c.wireframe!==st)&&(c.geometry=J.id,c.program=H.id,c.wireframe=st,j=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,I(D,F,H,J),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function p(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,F,H){let J=H.wireframe===!0,Q=o[D.id];Q===void 0&&(Q={},o[D.id]=Q);let j=Q[F.id];j===void 0&&(j={},Q[F.id]=j);let st=j[J];return st===void 0&&(st=m(f()),j[J]=st),st}function m(D){let F=[],H=[],J=[];for(let Q=0;Q<s;Q++)F[Q]=0,H[Q]=0,J[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:J,object:D,attributes:{},index:null}}function g(D,F,H,J){let Q=c.attributes,j=F.attributes,st=0,O=H.getAttributes();for(let et in O)if(O[et].location>=0){let $=Q[et],X=j[et];if(X===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),$===void 0||$.attribute!==X||X&&$.data!==X.data)return!0;st++}return c.attributesNum!==st||c.index!==J}function v(D,F,H,J){let Q={},j=F.attributes,st=0,O=H.getAttributes();for(let et in O)if(O[et].location>=0){let $=j[et];$===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let X={};X.attribute=$,$&&$.data&&(X.data=$.data),Q[et]=X,st++}c.attributes=Q,c.attributesNum=st,c.index=J}function x(){let D=c.newAttributes;for(let F=0,H=D.length;F<H;F++)D[F]=0}function M(D){E(D,0)}function E(D,F){let H=c.newAttributes,J=c.enabledAttributes,Q=c.attributeDivisors;H[D]=1,J[D]===0&&(i.enableVertexAttribArray(D),J[D]=1),Q[D]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,F),Q[D]=F)}function S(){let D=c.newAttributes,F=c.enabledAttributes;for(let H=0,J=F.length;H<J;H++)F[H]!==D[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function w(D,F,H,J,Q,j,st){st===!0?i.vertexAttribIPointer(D,F,H,Q,j):i.vertexAttribPointer(D,F,H,J,Q,j)}function I(D,F,H,J){if(n.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Q=J.attributes,j=H.getAttributes(),st=F.defaultAttributeValues;for(let O in j){let et=j[O];if(et.location>=0){let B=Q[O];if(B===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let $=B.normalized,X=B.itemSize,ut=e.get(B);if(ut===void 0)continue;let ht=ut.buffer,St=ut.type,Rt=ut.bytesPerElement,nt=n.isWebGL2===!0&&(St===i.INT||St===i.UNSIGNED_INT||B.gpuType===Ip);if(B.isInterleavedBufferAttribute){let bt=B.data,C=bt.stride,q=B.offset;if(bt.isInstancedInterleavedBuffer){for(let Z=0;Z<et.locationSize;Z++)E(et.location+Z,bt.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Z=0;Z<et.locationSize;Z++)M(et.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Z=0;Z<et.locationSize;Z++)w(et.location+Z,X/et.locationSize,St,$,C*Rt,(q+X/et.locationSize*Z)*Rt,nt)}else{if(B.isInstancedBufferAttribute){for(let bt=0;bt<et.locationSize;bt++)E(et.location+bt,B.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let bt=0;bt<et.locationSize;bt++)M(et.location+bt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let bt=0;bt<et.locationSize;bt++)w(et.location+bt,X/et.locationSize,St,$,X*Rt,X/et.locationSize*bt*Rt,nt)}}else if(st!==void 0){let $=st[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(et.location,$);break;case 3:i.vertexAttrib3fv(et.location,$);break;case 4:i.vertexAttrib4fv(et.location,$);break;default:i.vertexAttrib1fv(et.location,$)}}}}S()}function y(){V();for(let D in o){let F=o[D];for(let H in F){let J=F[H];for(let Q in J)p(J[Q].object),delete J[Q];delete F[H]}delete o[D]}}function A(D){if(o[D.id]===void 0)return;let F=o[D.id];for(let H in F){let J=F[H];for(let Q in J)p(J[Q].object),delete J[Q];delete F[H]}delete o[D.id]}function N(D){for(let F in o){let H=o[F];if(H[D.id]===void 0)continue;let J=H[D.id];for(let Q in J)p(J[Q].object),delete J[Q];delete H[D.id]}}function V(){K(),h=!0,c!==l&&(c=l,d(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:K,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:M,disableUnusedAttributes:S}}function Zy(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,p;if(s)d=i,p="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f;p++)this.render(h[p],u[p]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];e.update(p,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Jy(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=a||t.has("OES_texture_float"),E=x&&M,S=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:S}}function Ky(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ai,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,M=g.clippingState||null;l.value=M,M=h(p,f,x,d);for(let E=0;E!==x;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,M=d;x!==_;++x,M+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function jy(i){let t=new WeakMap;function e(a,o){return o===Mh?a.mapping=Sr:o===bh&&(a.mapping=Er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mh||o===bh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var sl=class extends nl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gr=4,Yd=[.125,.215,.35,.446,.526,.582],As=20,oh=new sl,$d=new zt,lh=null,ch=0,hh=0,Ts=(1+Math.sqrt(5))/2,pr=1/Ts,Zd=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Ts,pr),new P(0,Ts,-pr),new P(pr,0,Ts),new P(-pr,0,Ts),new P(Ts,pr,0),new P(-Ts,pr,0)],Ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lh,ch,hh),t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:_a,format:jn,colorSpace:Ci,depthBuffer:!1},s=Jd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,oh)}_sceneToCubeUV(t,e,n,s){let o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($d),h.toneMapping=Ki,h.autoClear=!1;let d=new Tn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),p=new Pt(new Qn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy($d),_=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):v===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let x=this._cubeSize;Do(s,v*x,g>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Sr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Do(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,oh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zd[(s-1)%Zd.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let g=[],v=0;for(let w=0;w<As;++w){let I=w/_,y=Math.exp(-I*I/2);g.push(y),w===0?v+=y:w<m&&(v+=2*y)}for(let w=0;w<g.length;w++)g[w]=g[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;let M=this._sizeLods[s],E=3*M*(s>x-gr?s-x+gr:0),S=4*(this._cubeSize-M);Do(e,E,S,3*M,2*M),l.setRenderTarget(e),l.render(u,oh)}};function Qy(i){let t=[],e=[],n=[],s=i,r=i-gr+1+Yd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-gr?l=Yd[a-i+gr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,m=2,g=1,v=new Float32Array(_*p*d),x=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,I=S>2?0:-1,y=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];v.set(y,_*p*S),x.set(f,m*p*S);let A=[S,S,S,S,S,S];M.set(A,g*p*S)}let E=new $e;E.setAttribute("position",new Ye(v,_)),E.setAttribute("uv",new Ye(x,m)),E.setAttribute("faceIndex",new Ye(M,g)),t.push(E),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jd(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t1(i,t,e){let n=new Float32Array(As),s=new P(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kd(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function jd(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function uu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function e1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Mh||l===bh,h=l===Sr||l===Er;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ar(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ar(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let _=f.morphAttributes[p];for(let m=0,g=_.length;m<g;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let _=d[p];for(let m=0,g=_.length;m<g;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){let E=v[x+0],S=v[x+1],w=v[x+2];f.push(E,S,S,w,w,E)}}else if(p!==void 0){let v=p.array;_=p.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let E=x+0,S=x+1,w=x+2;f.push(E,S,S,w,w,E)}}else return;let m=new(Hp(f)?el:tl)(f,1);m.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s1(i,t,e,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,p){i.drawElements(r,p,o,d*l),e.update(p,r,1)}function u(d,p,_){if(_===0)return;let m,g;if(s)m=i,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,p,o,d*l,_),e.update(p,r,_)}function f(d,p,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<_;g++)this.render(d[g]/l,p[g]);else{m.multiDrawElementsWEBGL(r,p,0,o,d,0,_);let g=0;for(let v=0;v<_;v++)g+=p[v];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a1(i,t){return i[0]-t[0]}function o1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function l1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new be,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==p){let D=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],I=0;v===!0&&(I=1),x===!0&&(I=2),M===!0&&(I=3);let y=h.attributes.position.count*I,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*A*4*p),V=new jo(N,y,A,p);V.type=Zi,V.needsUpdate=!0;let K=I*4;for(let F=0;F<p;F++){let H=E[F],J=S[F],Q=w[F],j=y*A*4*F;for(let st=0;st<H.count;st++){let O=st*K;v===!0&&(a.fromBufferAttribute(H,st),N[j+O+0]=a.x,N[j+O+1]=a.y,N[j+O+2]=a.z,N[j+O+3]=0),x===!0&&(a.fromBufferAttribute(J,st),N[j+O+4]=a.x,N[j+O+5]=a.y,N[j+O+6]=a.z,N[j+O+7]=0),M===!0&&(a.fromBufferAttribute(Q,st),N[j+O+8]=a.x,N[j+O+9]=a.y,N[j+O+10]=a.z,N[j+O+11]=Q.itemSize===4?a.w:1)}}_={count:p,texture:V,size:new mt(y,A)},r.set(h,_),h.addEventListener("dispose",D)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];let g=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",g),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,p=n[h.id];if(p===void 0||p.length!==d){p=[];for(let x=0;x<d;x++)p[x]=[x,0];n[h.id]=p}for(let x=0;x<d;x++){let M=p[x];M[0]=x,M[1]=f[x]}p.sort(o1);for(let x=0;x<8;x++)x<d&&p[x][1]?(o[x][0]=p[x][0],o[x][1]=p[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(a1);let _=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let x=0;x<8;x++){let M=o[x],E=M[0],S=M[1];E!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+x)!==_[E]&&h.setAttribute("morphTarget"+x,_[E]),m&&h.getAttribute("morphNormal"+x)!==m[E]&&h.setAttribute("morphNormal"+x,m[E]),s[x]=S,g+=S):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function c1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var rl=class extends Un{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ps,h!==Ps&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=$i),n===void 0&&h===Tr&&(n=Cs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xp=new Un,qp=new rl(1,1);qp.compareFunction=kp;var Yp=new jo,$p=new wh,Zp=new il,Qd=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),ke(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),ke(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),ke(e,n)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?qp:Xp;e.setTexture2D(t||r,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$p,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zp,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yp,s)}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function P1(i,t){i.uniform1fv(this.addr,t)}function I1(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function U1(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N1(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O1(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function z1(i,t){i.uniform3iv(this.addr,t)}function k1(i,t){i.uniform4iv(this.addr,t)}function H1(i,t){i.uniform1uiv(this.addr,t)}function V1(i,t){i.uniform2uiv(this.addr,t)}function G1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function X1(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xp,r[a])}function q1(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$p,r[a])}function Y1(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zp,r[a])}function $1(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yp,r[a])}function Z1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return U1;case 35675:return N1;case 35676:return O1;case 5124:case 35670:return F1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return H1;case 36294:return V1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z1(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function sp(i,t){i.seq.push(t),i.map[t.id]=t}function J1(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sp(e,c===void 0?new Ch(o,i,t):new Ph(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ih(o),sp(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);J1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,j1=0;function Q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function tM(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===Yo&&e===qo?n="LinearDisplayP3ToLinearSRGB":t===qo&&e===Yo&&(n="LinearSRGBToLinearDisplayP3"),i){case Ci:case Sl:return[n,"LinearTransferOETF"];case we:case cu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q1(i.getShaderSource(t),a)}else return s}function eM(i,t){let e=tM(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function nM(i,t){let e;switch(t){case l_:e="Linear";break;case c_:e="Reinhard";break;case h_:e="OptimizedCineon";break;case ou:e="ACESFilmic";break;case f_:e="AgX";break;case u_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function iM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_r).join(`
`)}function sM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_r).join(`
`)}function rM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(oM,cM)}var lM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function cM(i,t){let e=jt[t];if(e===void 0){let n=lM.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lh(e)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(hM,uM)}function uM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Og?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function dM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case Er:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function mM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cp:t="ENVMAP_BLENDING_MULTIPLY";break;case a_:t="ENVMAP_BLENDING_MIX";break;case o_:t="ENVMAP_BLENDING_ADD";break}return t}function gM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _M(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fM(e),c=dM(e),h=pM(e),u=mM(e),f=gM(e),d=e.isWebGL2?"":iM(e),p=sM(e),_=rM(r),m=s.createProgram(),g,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),g.length>0&&(g+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),v.length>0&&(v+=`
`)):(g=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),v=[d,hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,eM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=Lh(a),a=op(a,e),a=lp(a,e),o=Lh(o),o=op(o,e),o=lp(o,e),a=cp(a),o=cp(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+g+a,E=x+v+o,S=rp(s,s.VERTEX_SHADER,M),w=rp(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(V){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(S).trim(),F=s.getShaderInfoLog(w).trim(),H=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,w);else{let Q=ap(s,S,"vertex"),j=ap(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+Q+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(D===""||F==="")&&(J=!1);J&&(V.diagnostics={runnable:H,programLog:K,vertexShader:{log:D,prefix:g},fragmentShader:{log:F,prefix:v}})}s.deleteShader(S),s.deleteShader(w),y=new br(s,m),A=aM(s,m)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,K1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var xM=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}};function vM(i,t,e,n,s,r,a){let o=new Ma,l=new Dh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function m(y,A,N,V,K){let D=V.fog,F=K.geometry,H=y.isMeshStandardMaterial?V.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),Q=J&&J.mapping===bl?J.image.height:null,j=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=st!==void 0?st.length:0,et=0;F.morphAttributes.position!==void 0&&(et=1),F.morphAttributes.normal!==void 0&&(et=2),F.morphAttributes.color!==void 0&&(et=3);let B,$,X,ut;if(j){let un=ui[j];B=un.vertexShader,$=un.fragmentShader}else B=y.vertexShader,$=y.fragmentShader,l.update(y),X=l.getVertexShaderID(y),ut=l.getFragmentShaderID(y);let ht=i.getRenderTarget(),St=K.isInstancedMesh===!0,Rt=K.isBatchedMesh===!0,nt=!!y.map,bt=!!y.matcap,C=!!J,q=!!y.aoMap,Z=!!y.lightMap,ct=!!y.bumpMap,tt=!!y.normalMap,Tt=!!y.displacementMap,gt=!!y.emissiveMap,T=!!y.metalnessMap,b=!!y.roughnessMap,z=y.anisotropy>0,at=y.clearcoat>0,ot=y.iridescence>0,it=y.sheen>0,wt=y.transmission>0,pt=z&&!!y.anisotropyMap,yt=at&&!!y.clearcoatMap,Lt=at&&!!y.clearcoatNormalMap,Wt=at&&!!y.clearcoatRoughnessMap,lt=ot&&!!y.iridescenceMap,re=ot&&!!y.iridescenceThicknessMap,qt=it&&!!y.sheenColorMap,Yt=it&&!!y.sheenRoughnessMap,Dt=!!y.specularMap,Ct=!!y.specularColorMap,Kt=!!y.specularIntensityMap,ue=wt&&!!y.transmissionMap,Pe=wt&&!!y.thicknessMap,te=!!y.gradientMap,ft=!!y.alphaMap,U=y.alphaTest>0,_t=!!y.alphaHash,xt=!!y.extensions,kt=!!F.attributes.uv1,Ft=!!F.attributes.uv2,me=!!F.attributes.uv3,ge=Ki;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:h,shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:B,fragmentShader:$,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Rt,instancing:St,instancingColor:St&&K.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ci,map:nt,matcap:bt,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:Q,aoMap:q,lightMap:Z,bumpMap:ct,normalMap:tt,displacementMap:f&&Tt,emissiveMap:gt,normalMapObjectSpace:tt&&y.normalMapType===E_,normalMapTangentSpace:tt&&y.normalMapType===zp,metalnessMap:T,roughnessMap:b,anisotropy:z,anisotropyMap:pt,clearcoat:at,clearcoatMap:yt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Wt,iridescence:ot,iridescenceMap:lt,iridescenceThicknessMap:re,sheen:it,sheenColorMap:qt,sheenRoughnessMap:Yt,specularMap:Dt,specularColorMap:Ct,specularIntensityMap:Kt,transmission:wt,transmissionMap:ue,thicknessMap:Pe,gradientMap:te,opaque:y.transparent===!1&&y.blending===vr,alphaMap:ft,alphaTest:U,alphaHash:_t,combine:y.combine,mapUv:nt&&_(y.map.channel),aoMapUv:q&&_(y.aoMap.channel),lightMapUv:Z&&_(y.lightMap.channel),bumpMapUv:ct&&_(y.bumpMap.channel),normalMapUv:tt&&_(y.normalMap.channel),displacementMapUv:Tt&&_(y.displacementMap.channel),emissiveMapUv:gt&&_(y.emissiveMap.channel),metalnessMapUv:T&&_(y.metalnessMap.channel),roughnessMapUv:b&&_(y.roughnessMap.channel),anisotropyMapUv:pt&&_(y.anisotropyMap.channel),clearcoatMapUv:yt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&_(y.sheenRoughnessMap.channel),specularMapUv:Dt&&_(y.specularMap.channel),specularColorMapUv:Ct&&_(y.specularColorMap.channel),specularIntensityMapUv:Kt&&_(y.specularIntensityMap.channel),transmissionMapUv:ue&&_(y.transmissionMap.channel),thicknessMapUv:Pe&&_(y.thicknessMap.channel),alphaMapUv:ft&&_(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Ft,vertexUv3s:me,pointsUvs:K.isPoints===!0&&!!F.attributes.uv&&(nt||ft),fog:!!D,useFog:y.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:et,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===je,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:xt&&y.extensions.derivatives===!0,extensionFragDepth:xt&&y.extensions.fragDepth===!0,extensionDrawBuffers:xt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)A.push(N),A.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(A,y),x(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function v(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function x(y,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function M(y){let A=p[y.type],N;if(A){let V=ui[A];N=lx.clone(V.uniforms)}else N=y.uniforms;return N}function E(y,A){let N;for(let V=0,K=c.length;V<K;V++){let D=c[V];if(D.cacheKey===A){N=D,++N.usedTimes;break}}return N===void 0&&(N=new _M(i,A,y,r),c.push(N)),N}function S(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),y.destroy()}}function w(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:I}}function yM(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function up(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,_,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=_,g.group=m),t++,g}function o(u,f,d,p,_,m){let g=a(u,f,d,p,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(u,f,d,p,_,m){let g=a(u,f,d,p,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||MM),n.length>1&&n.sort(f||up),s.length>1&&s.sort(f||up)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fp,i.set(n,[a])):s>=r.length?(a=new fp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function EM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var TM=0;function wM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function AM(i,t){let e=new SM,n=EM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new Re,o=new Re;function l(h,u){let f=0,d=0,p=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let _=0,m=0,g=0,v=0,x=0,M=0,E=0,S=0,w=0,I=0,y=0;h.sort(wM);let A=u===!0?Math.PI:1;for(let V=0,K=h.length;V<K;V++){let D=h[V],F=D.color,H=D.intensity,J=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=F.r*H*A,d+=F.g*H*A,p+=F.b*H*A;else if(D.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(D.sh.coefficients[j],H);y++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){let st=D.shadow,O=n.get(D);O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,s.directionalShadow[_]=O,s.directionalShadowMap[_]=Q,s.directionalShadowMatrix[_]=D.shadow.matrix,M++}s.directional[_]=j,_++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(H*A),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,s.spot[g]=j;let st=D.shadow;if(D.map&&(s.spotLightMap[w]=D.map,w++,st.updateMatrices(D),D.castShadow&&I++),s.spotLightMatrix[g]=st.matrix,D.castShadow){let O=n.get(D);O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,s.spotShadow[g]=O,s.spotShadowMap[g]=Q,S++}g++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),s.rectArea[v]=j,v++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*A),j.distance=D.distance,j.decay=D.decay,D.castShadow){let st=D.shadow,O=n.get(D);O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,O.shadowCameraNear=st.camera.near,O.shadowCameraFar=st.camera.far,s.pointShadow[m]=O,s.pointShadowMap[m]=Q,s.pointShadowMatrix[m]=D.shadow.matrix,E++}s.point[m]=j,m++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(H*A),j.groundColor.copy(D.groundColor).multiplyScalar(H*A),s.hemi[x]=j,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=p;let N=s.hash;(N.directionalLength!==_||N.pointLength!==m||N.spotLength!==g||N.rectAreaLength!==v||N.hemiLength!==x||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==S||N.numSpotMaps!==w||N.numLightProbes!==y)&&(s.directional.length=_,s.spot.length=g,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=S+w-I,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=y,N.directionalLength=_,N.pointLength=m,N.spotLength=g,N.rectAreaLength=v,N.hemiLength=x,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=S,N.numSpotMaps=w,N.numLightProbes=y,s.version=TM++)}function c(h,u){let f=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let M=h[v];if(M.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=s.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=s.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),a.copy(M.matrixWorld),a.premultiply(g),o.extractRotation(a),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=s.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:s}}function dp(i,t){let e=new AM(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RM(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new dp(i,t),e.set(r,[l])):a>=o.length?(l=new dp(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Nh=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oh=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IM(i,t,e){let n=new ba,s=new mt,r=new mt,a=new be,o=new Nh({depthPacking:S_}),l=new Oh,c={},h=e.maxTextureSize,u={[fi]:Fe,[Fe]:fi,[je]:je},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:CM,fragmentShader:PM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let g=this.type;this.render=function(S,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ji),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=g!==wi&&this.type===wi,D=g===wi&&this.type!==wi;for(let F=0,H=S.length;F<H;F++){let J=S[F],Q=J.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let j=Q.getFrameExtents();if(s.multiply(j),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,Q.mapSize.y=r.y)),Q.map===null||K===!0||D===!0){let O=this.type!==wi?{minFilter:_n,magFilter:_n}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Pi(s.x,s.y,O),Q.map.texture.name=J.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let st=Q.getViewportCount();for(let O=0;O<st;O++){let et=Q.getViewport(O);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a),Q.updateMatrices(J,O),n=Q.getFrustum(),M(w,I,Q.camera,J,this.type)}Q.isPointLightShadow!==!0&&this.type===wi&&v(Q,I),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,A,N)};function v(S,w){let I=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,I,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,I,d,_,null)}function x(S,w,I,y){let A=null,N=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=I.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let V=A.uuid,K=w.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let F=D[K];F===void 0&&(F=A.clone(),D[K]=F,w.addEventListener("dispose",E)),A=F}if(A.visible=w.visible,A.wireframe=w.wireframe,y===wi?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=i.properties.get(A);V.light=I}return A}function M(S,w,I,y,A){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let K=t.update(S),D=S.material;if(Array.isArray(D)){let F=K.groups;for(let H=0,J=F.length;H<J;H++){let Q=F[H],j=D[Q.materialIndex];if(j&&j.visible){let st=x(S,j,y,A);S.onBeforeShadow(i,S,w,I,K,st,Q),i.renderBufferDirect(I,null,K,st,S,Q),S.onAfterShadow(i,S,w,I,K,st,Q)}}}else if(D.visible){let F=x(S,D,y,A);S.onBeforeShadow(i,S,w,I,K,F,null),i.renderBufferDirect(I,null,K,F,S,null),S.onAfterShadow(i,S,w,I,K,F,null)}}let V=S.children;for(let K=0,D=V.length;K<D;K++)M(V[K],w,I,y,A)}function E(S){S.target.removeEventListener("dispose",E);for(let I in c){let y=c[I],A=S.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function LM(i,t,e){let n=e.isWebGL2;function s(){let U=!1,_t=new be,xt=null,kt=new be(0,0,0,0);return{setMask:function(Ft){xt!==Ft&&!U&&(i.colorMask(Ft,Ft,Ft,Ft),xt=Ft)},setLocked:function(Ft){U=Ft},setClear:function(Ft,me,ge,Ve,un){un===!0&&(Ft*=Ve,me*=Ve,ge*=Ve),_t.set(Ft,me,ge,Ve),kt.equals(_t)===!1&&(i.clearColor(Ft,me,ge,Ve),kt.copy(_t))},reset:function(){U=!1,xt=null,kt.set(-1,0,0,0)}}}function r(){let U=!1,_t=null,xt=null,kt=null;return{setTest:function(Ft){Ft?Rt(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!U&&(i.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(xt!==Ft){switch(Ft){case Qg:i.depthFunc(i.NEVER);break;case t_:i.depthFunc(i.ALWAYS);break;case e_:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case n_:i.depthFunc(i.EQUAL);break;case i_:i.depthFunc(i.GEQUAL);break;case s_:i.depthFunc(i.GREATER);break;case r_:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ft}},setLocked:function(Ft){U=Ft},setClear:function(Ft){kt!==Ft&&(i.clearDepth(Ft),kt=Ft)},reset:function(){U=!1,_t=null,xt=null,kt=null}}}function a(){let U=!1,_t=null,xt=null,kt=null,Ft=null,me=null,ge=null,Ve=null,un=null;return{setTest:function(_e){U||(_e?Rt(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!U&&(i.stencilMask(_e),_t=_e)},setFunc:function(_e,fn,ri){(xt!==_e||kt!==fn||Ft!==ri)&&(i.stencilFunc(_e,fn,ri),xt=_e,kt=fn,Ft=ri)},setOp:function(_e,fn,ri){(me!==_e||ge!==fn||Ve!==ri)&&(i.stencilOp(_e,fn,ri),me=_e,ge=fn,Ve=ri)},setLocked:function(_e){U=_e},setClear:function(_e){un!==_e&&(i.clearStencil(_e),un=_e)},reset:function(){U=!1,_t=null,xt=null,kt=null,Ft=null,me=null,ge=null,Ve=null,un=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},p=new WeakMap,_=[],m=null,g=!1,v=null,x=null,M=null,E=null,S=null,w=null,I=null,y=new zt(0,0,0),A=0,N=!1,V=null,K=null,D=null,F=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,j=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=j>=1):st.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=j>=2);let O=null,et={},B=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),X=new be().fromArray(B),ut=new be().fromArray($);function ht(U,_t,xt,kt){let Ft=new Uint8Array(4),me=i.createTexture();i.bindTexture(U,me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<xt;ge++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(_t+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return me}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Rt(i.DEPTH_TEST),l.setFunc(Vo),gt(!1),T(qf),Rt(i.CULL_FACE),tt(Ji);function Rt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function nt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function bt(U,_t){return d[U]!==_t?(i.bindFramebuffer(U,_t),d[U]=_t,n&&(U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function C(U,_t){let xt=_,kt=!1;if(U)if(xt=p.get(_t),xt===void 0&&(xt=[],p.set(_t,xt)),U.isWebGLMultipleRenderTargets){let Ft=U.texture;if(xt.length!==Ft.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ge=Ft.length;me<ge;me++)xt[me]=i.COLOR_ATTACHMENT0+me;xt.length=Ft.length,kt=!0}}else xt[0]!==i.COLOR_ATTACHMENT0&&(xt[0]=i.COLOR_ATTACHMENT0,kt=!0);else xt[0]!==i.BACK&&(xt[0]=i.BACK,kt=!0);kt&&(e.isWebGL2?i.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function q(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Z={[ws]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[zg]:i.FUNC_REVERSE_SUBTRACT};if(n)Z[Jf]=i.MIN,Z[Kf]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Z[Jf]=U.MIN_EXT,Z[Kf]=U.MAX_EXT)}let ct={[kg]:i.ZERO,[Hg]:i.ONE,[Vg]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[$g]:i.SRC_ALPHA_SATURATE,[qg]:i.DST_COLOR,[Wg]:i.DST_ALPHA,[Gg]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[Yg]:i.ONE_MINUS_DST_COLOR,[Xg]:i.ONE_MINUS_DST_ALPHA,[Zg]:i.CONSTANT_COLOR,[Jg]:i.ONE_MINUS_CONSTANT_COLOR,[Kg]:i.CONSTANT_ALPHA,[jg]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(U,_t,xt,kt,Ft,me,ge,Ve,un,_e){if(U===Ji){g===!0&&(nt(i.BLEND),g=!1);return}if(g===!1&&(Rt(i.BLEND),g=!0),U!==Fg){if(U!==v||_e!==N){if((x!==ws||S!==ws)&&(i.blendEquation(i.FUNC_ADD),x=ws,S=ws),_e)switch(U){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yf:i.blendFunc(i.ONE,i.ONE);break;case $f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,E=null,w=null,I=null,y.set(0,0,0),A=0,v=U,N=_e}return}Ft=Ft||_t,me=me||xt,ge=ge||kt,(_t!==x||Ft!==S)&&(i.blendEquationSeparate(Z[_t],Z[Ft]),x=_t,S=Ft),(xt!==M||kt!==E||me!==w||ge!==I)&&(i.blendFuncSeparate(ct[xt],ct[kt],ct[me],ct[ge]),M=xt,E=kt,w=me,I=ge),(Ve.equals(y)===!1||un!==A)&&(i.blendColor(Ve.r,Ve.g,Ve.b,un),y.copy(Ve),A=un),v=U,N=!1}function Tt(U,_t){U.side===je?nt(i.CULL_FACE):Rt(i.CULL_FACE);let xt=U.side===Fe;_t&&(xt=!xt),gt(xt),U.blending===vr&&U.transparent===!1?tt(Ji):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let kt=U.stencilWrite;c.setTest(kt),kt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function T(U){U!==Ug?(Rt(i.CULL_FACE),U!==K&&(U===qf?i.cullFace(i.BACK):U===Ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),K=U}function b(U){U!==D&&(Q&&i.lineWidth(U),D=U)}function z(U,_t,xt){U?(Rt(i.POLYGON_OFFSET_FILL),(F!==_t||H!==xt)&&(i.polygonOffset(_t,xt),F=_t,H=xt)):nt(i.POLYGON_OFFSET_FILL)}function at(U){U?Rt(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+J-1),O!==U&&(i.activeTexture(U),O=U)}function it(U,_t,xt){xt===void 0&&(O===null?xt=i.TEXTURE0+J-1:xt=O);let kt=et[xt];kt===void 0&&(kt={type:void 0,texture:void 0},et[xt]=kt),(kt.type!==U||kt.texture!==_t)&&(O!==xt&&(i.activeTexture(xt),O=xt),i.bindTexture(U,_t||St[U]),kt.type=U,kt.texture=_t)}function wt(){let U=et[O];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(U){X.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function ue(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function Pe(U,_t){let xt=u.get(_t);xt===void 0&&(xt=new WeakMap,u.set(_t,xt));let kt=xt.get(U);kt===void 0&&(kt=i.getUniformBlockIndex(_t,U.name),xt.set(U,kt))}function te(U,_t){let kt=u.get(_t).get(U);h.get(_t)!==kt&&(i.uniformBlockBinding(_t,kt,U.__bindingPointIndex),h.set(_t,kt))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},O=null,et={},d={},p=new WeakMap,_=[],m=null,g=!1,v=null,x=null,M=null,E=null,S=null,w=null,I=null,y=new zt(0,0,0),A=0,N=!1,V=null,K=null,D=null,F=null,H=null,X.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Rt,disable:nt,bindFramebuffer:bt,drawBuffers:C,useProgram:q,setBlending:tt,setMaterial:Tt,setFlipSided:gt,setCullFace:T,setLineWidth:b,setPolygonOffset:z,setScissorTest:at,activeTexture:ot,bindTexture:it,unbindTexture:wt,compressedTexImage2D:pt,compressedTexImage3D:yt,texImage2D:Dt,texImage3D:Ct,updateUBOMapping:Pe,uniformBlockBinding:te,texStorage2D:qt,texStorage3D:Yt,texSubImage2D:Lt,texSubImage3D:Wt,compressedTexSubImage2D:lt,compressedTexSubImage3D:re,scissor:Kt,viewport:ue,reset:ft}}function DM(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,b){return d?new OffscreenCanvas(T,b):va("canvas")}function _(T,b,z,at){let ot=1;if((T.width>at||T.height>at)&&(ot=at/Math.max(T.width,T.height)),ot<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let it=b?Zo:Math.floor,wt=it(ot*T.width),pt=it(ot*T.height);u===void 0&&(u=p(wt,pt));let yt=z?p(wt,pt):u;return yt.width=wt,yt.height=pt,yt.getContext("2d").drawImage(T,0,0,wt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+wt+"x"+pt+")."),yt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Eh(T.width)&&Eh(T.height)}function g(T){return o?!1:T.wrapS!==Kn||T.wrapT!==Kn||T.minFilter!==_n&&T.minFilter!==Gn}function v(T,b){return T.generateMipmaps&&b&&T.minFilter!==_n&&T.minFilter!==Gn}function x(T){i.generateMipmap(T)}function M(T,b,z,at,ot=!1){if(o===!1)return b;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let it=b;if(b===i.RED&&(z===i.FLOAT&&(it=i.R32F),z===i.HALF_FLOAT&&(it=i.R16F),z===i.UNSIGNED_BYTE&&(it=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.R8UI),z===i.UNSIGNED_SHORT&&(it=i.R16UI),z===i.UNSIGNED_INT&&(it=i.R32UI),z===i.BYTE&&(it=i.R8I),z===i.SHORT&&(it=i.R16I),z===i.INT&&(it=i.R32I)),b===i.RG&&(z===i.FLOAT&&(it=i.RG32F),z===i.HALF_FLOAT&&(it=i.RG16F),z===i.UNSIGNED_BYTE&&(it=i.RG8)),b===i.RGBA){let wt=ot?Xo:de.getTransfer(at);z===i.FLOAT&&(it=i.RGBA32F),z===i.HALF_FLOAT&&(it=i.RGBA16F),z===i.UNSIGNED_BYTE&&(it=wt===ve?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function E(T,b,z){return v(T,z)===!0||T.isFramebufferTexture&&T.minFilter!==_n&&T.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function S(T){return T===_n||T===jf||T===Fc?i.NEAREST:i.LINEAR}function w(T){let b=T.target;b.removeEventListener("dispose",w),y(b),b.isVideoTexture&&h.delete(b)}function I(T){let b=T.target;b.removeEventListener("dispose",I),N(b)}function y(T){let b=n.get(T);if(b.__webglInit===void 0)return;let z=T.source,at=f.get(z);if(at){let ot=at[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(T),Object.keys(at).length===0&&f.delete(z)}n.remove(T)}function A(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let z=T.source,at=f.get(z);delete at[b.__cacheKey],a.memory.textures--}function N(T){let b=T.texture,z=n.get(T),at=n.get(b);if(at.__webglTexture!==void 0&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(z.__webglFramebuffer[ot]))for(let it=0;it<z.__webglFramebuffer[ot].length;it++)i.deleteFramebuffer(z.__webglFramebuffer[ot][it]);else i.deleteFramebuffer(z.__webglFramebuffer[ot]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[ot])}else{if(Array.isArray(z.__webglFramebuffer))for(let ot=0;ot<z.__webglFramebuffer.length;ot++)i.deleteFramebuffer(z.__webglFramebuffer[ot]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ot=0;ot<z.__webglColorRenderbuffer.length;ot++)z.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[ot]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ot=0,it=b.length;ot<it;ot++){let wt=n.get(b[ot]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(b[ot])}n.remove(b),n.remove(T)}let V=0;function K(){V=0}function D(){let T=V;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function F(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function H(T,b){let z=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let at=T.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,T,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function J(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){X(z,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Q(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){X(z,T,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function j(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){ut(z,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let st={[pa]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},O={[_n]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[d_]:i.LINEAR_MIPMAP_NEAREST,[ga]:i.LINEAR_MIPMAP_LINEAR},et={[T_]:i.NEVER,[I_]:i.ALWAYS,[w_]:i.LESS,[kp]:i.LEQUAL,[A_]:i.EQUAL,[P_]:i.GEQUAL,[R_]:i.GREATER,[C_]:i.NOTEQUAL};function B(T,b,z){if(z?(i.texParameteri(T,i.TEXTURE_WRAP_S,st[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,st[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,st[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,O[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,O[b.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==Kn||b.wrapT!==Kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,S(b.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==_n&&b.minFilter!==Gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===_n||b.minFilter!==Fc&&b.minFilter!==ga||b.type===Zi&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===_a&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(T,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function $(T,b){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",w));let at=b.source,ot=f.get(at);ot===void 0&&(ot={},f.set(at,ot));let it=F(b);if(it!==T.__cacheKey){ot[it]===void 0&&(ot[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ot[it].usedTimes++;let wt=ot[T.__cacheKey];wt!==void 0&&(ot[T.__cacheKey].usedTimes--,wt.usedTimes===0&&A(b)),T.__cacheKey=it,T.__webglTexture=ot[it].texture}return z}function X(T,b,z){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let ot=$(T,b),it=b.source;e.bindTexture(at,T.__webglTexture,i.TEXTURE0+z);let wt=n.get(it);if(it.version!==wt.__version||ot===!0){e.activeTexture(i.TEXTURE0+z);let pt=de.getPrimaries(de.workingColorSpace),yt=b.colorSpace===Wn?null:de.getPrimaries(b.colorSpace),Lt=b.colorSpace===Wn||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Wt=g(b)&&m(b.image)===!1,lt=_(b.image,Wt,!1,s.maxTextureSize);lt=gt(b,lt);let re=m(lt)||o,qt=r.convert(b.format,b.colorSpace),Yt=r.convert(b.type),Dt=M(b.internalFormat,qt,Yt,b.colorSpace,b.isVideoTexture);B(at,b,re);let Ct,Kt=b.mipmaps,ue=o&&b.isVideoTexture!==!0&&Dt!==Fp,Pe=wt.__version===void 0||ot===!0,te=E(b,lt,re);if(b.isDepthTexture)Dt=i.DEPTH_COMPONENT,o?b.type===Zi?Dt=i.DEPTH_COMPONENT32F:b.type===$i?Dt=i.DEPTH_COMPONENT24:b.type===Cs?Dt=i.DEPTH24_STENCIL8:Dt=i.DEPTH_COMPONENT16:b.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ps&&Dt===i.DEPTH_COMPONENT&&b.type!==lu&&b.type!==$i&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=$i,Yt=r.convert(b.type)),b.format===Tr&&Dt===i.DEPTH_COMPONENT&&(Dt=i.DEPTH_STENCIL,b.type!==Cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Cs,Yt=r.convert(b.type))),Pe&&(ue?e.texStorage2D(i.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,qt,Yt,null));else if(b.isDataTexture)if(Kt.length>0&&re){ue&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Dt,Kt[0].width,Kt[0].height);for(let ft=0,U=Kt.length;ft<U;ft++)Ct=Kt[ft],ue?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,qt,Yt,Ct.data):e.texImage2D(i.TEXTURE_2D,ft,Dt,Ct.width,Ct.height,0,qt,Yt,Ct.data);b.generateMipmaps=!1}else ue?(Pe&&e.texStorage2D(i.TEXTURE_2D,te,Dt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,qt,Yt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,qt,Yt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ue&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Dt,Kt[0].width,Kt[0].height,lt.depth);for(let ft=0,U=Kt.length;ft<U;ft++)Ct=Kt[ft],b.format!==jn?qt!==null?ue?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,lt.depth,qt,Ct.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Dt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,lt.depth,qt,Yt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Dt,Ct.width,Ct.height,lt.depth,0,qt,Yt,Ct.data)}else{ue&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Dt,Kt[0].width,Kt[0].height);for(let ft=0,U=Kt.length;ft<U;ft++)Ct=Kt[ft],b.format!==jn?qt!==null?ue?e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Dt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,qt,Yt,Ct.data):e.texImage2D(i.TEXTURE_2D,ft,Dt,Ct.width,Ct.height,0,qt,Yt,Ct.data)}else if(b.isDataArrayTexture)ue?(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Dt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,qt,Yt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,qt,Yt,lt.data);else if(b.isData3DTexture)ue?(Pe&&e.texStorage3D(i.TEXTURE_3D,te,Dt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,qt,Yt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,qt,Yt,lt.data);else if(b.isFramebufferTexture){if(Pe)if(ue)e.texStorage2D(i.TEXTURE_2D,te,Dt,lt.width,lt.height);else{let ft=lt.width,U=lt.height;for(let _t=0;_t<te;_t++)e.texImage2D(i.TEXTURE_2D,_t,Dt,ft,U,0,qt,Yt,null),ft>>=1,U>>=1}}else if(Kt.length>0&&re){ue&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Dt,Kt[0].width,Kt[0].height);for(let ft=0,U=Kt.length;ft<U;ft++)Ct=Kt[ft],ue?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,qt,Yt,Ct):e.texImage2D(i.TEXTURE_2D,ft,Dt,qt,Yt,Ct);b.generateMipmaps=!1}else ue?(Pe&&e.texStorage2D(i.TEXTURE_2D,te,Dt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,Yt,lt)):e.texImage2D(i.TEXTURE_2D,0,Dt,qt,Yt,lt);v(b,re)&&x(at),wt.__version=it.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ut(T,b,z){if(b.image.length!==6)return;let at=$(T,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let it=n.get(ot);if(ot.version!==it.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let wt=de.getPrimaries(de.workingColorSpace),pt=b.colorSpace===Wn?null:de.getPrimaries(b.colorSpace),yt=b.colorSpace===Wn||wt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Lt=b.isCompressedTexture||b.image[0].isCompressedTexture,Wt=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let ft=0;ft<6;ft++)!Lt&&!Wt?lt[ft]=_(b.image[ft],!1,!0,s.maxCubemapSize):lt[ft]=Wt?b.image[ft].image:b.image[ft],lt[ft]=gt(b,lt[ft]);let re=lt[0],qt=m(re)||o,Yt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),Ct=M(b.internalFormat,Yt,Dt,b.colorSpace),Kt=o&&b.isVideoTexture!==!0,ue=it.__version===void 0||at===!0,Pe=E(b,re,qt);B(i.TEXTURE_CUBE_MAP,b,qt);let te;if(Lt){Kt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ct,re.width,re.height);for(let ft=0;ft<6;ft++){te=lt[ft].mipmaps;for(let U=0;U<te.length;U++){let _t=te[U];b.format!==jn?Yt!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,0,0,_t.width,_t.height,Yt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,Ct,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,0,0,_t.width,_t.height,Yt,Dt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,Ct,_t.width,_t.height,0,Yt,Dt,_t.data)}}}else{te=b.mipmaps,Kt&&ue&&(te.length>0&&Pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ct,lt[0].width,lt[0].height));for(let ft=0;ft<6;ft++)if(Wt){Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,lt[ft].width,lt[ft].height,Yt,Dt,lt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ct,lt[ft].width,lt[ft].height,0,Yt,Dt,lt[ft].data);for(let U=0;U<te.length;U++){let xt=te[U].image[ft].image;Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,0,0,xt.width,xt.height,Yt,Dt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,Ct,xt.width,xt.height,0,Yt,Dt,xt.data)}}else{Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Yt,Dt,lt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ct,Yt,Dt,lt[ft]);for(let U=0;U<te.length;U++){let _t=te[U];Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,0,0,Yt,Dt,_t.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,Ct,Yt,Dt,_t.image[ft])}}}v(b,qt)&&x(i.TEXTURE_CUBE_MAP),it.__version=ot.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ht(T,b,z,at,ot,it){let wt=r.convert(z.format,z.colorSpace),pt=r.convert(z.type),yt=M(z.internalFormat,wt,pt,z.colorSpace);if(!n.get(b).__hasExternalTextures){let Wt=Math.max(1,b.width>>it),lt=Math.max(1,b.height>>it);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,it,yt,Wt,lt,b.depth,0,wt,pt,null):e.texImage2D(ot,it,yt,Wt,lt,0,wt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ot,n.get(z).__webglTexture,0,ct(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ot,n.get(z).__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(T,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let at=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||tt(b)){let ot=b.depthTexture;ot&&ot.isDepthTexture&&(ot.type===Zi?at=i.DEPTH_COMPONENT32F:ot.type===$i&&(at=i.DEPTH_COMPONENT24));let it=ct(b);tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,at,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,it,at,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){let at=ct(b);z&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,b.width,b.height):tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let at=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ot=0;ot<at.length;ot++){let it=at[ot],wt=r.convert(it.format,it.colorSpace),pt=r.convert(it.type),yt=M(it.internalFormat,wt,pt,it.colorSpace),Lt=ct(b);z&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,yt,b.width,b.height):tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let at=n.get(b.depthTexture).__webglTexture,ot=ct(b);if(b.depthTexture.format===Ps)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===Tr)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function nt(T){let b=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,T)}else if(z){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]=i.createRenderbuffer(),St(b.__webglDepthbuffer[at],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),St(b.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(T,b,z){let at=n.get(T);b!==void 0&&ht(at.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&nt(T)}function C(T){let b=T.texture,z=n.get(T),at=n.get(b);T.addEventListener("dispose",I),T.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,a.memory.textures++);let ot=T.isWebGLCubeRenderTarget===!0,it=T.isWebGLMultipleRenderTargets===!0,wt=m(T)||o;if(ot){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)z.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)z.__webglFramebuffer[pt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(it)if(s.drawBuffers){let pt=T.texture;for(let yt=0,Lt=pt.length;yt<Lt;yt++){let Wt=n.get(pt[yt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&tt(T)===!1){let pt=it?b:[b];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let yt=0;yt<pt.length;yt++){let Lt=pt[yt];z.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[yt]);let Wt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),re=M(Lt.internalFormat,Wt,lt,Lt.colorSpace,T.isXRRenderTarget===!0),qt=ct(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,z.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),St(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),B(i.TEXTURE_CUBE_MAP,b,wt);for(let pt=0;pt<6;pt++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)ht(z.__webglFramebuffer[pt][yt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else ht(z.__webglFramebuffer[pt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);v(b,wt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let pt=T.texture;for(let yt=0,Lt=pt.length;yt<Lt;yt++){let Wt=pt[yt],lt=n.get(Wt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),B(i.TEXTURE_2D,Wt,wt),ht(z.__webglFramebuffer,T,Wt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(Wt,wt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,at.__webglTexture),B(pt,b,wt),o&&b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)ht(z.__webglFramebuffer[yt],T,b,i.COLOR_ATTACHMENT0,pt,yt);else ht(z.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,pt,0);v(b,wt)&&x(pt),e.unbindTexture()}T.depthBuffer&&nt(T)}function q(T){let b=m(T)||o,z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let at=0,ot=z.length;at<ot;at++){let it=z[at];if(v(it,b)){let wt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pt=n.get(it).__webglTexture;e.bindTexture(wt,pt),x(wt),e.unbindTexture()}}}function Z(T){if(o&&T.samples>0&&tt(T)===!1){let b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],z=T.width,at=T.height,ot=i.COLOR_BUFFER_BIT,it=[],wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(T),yt=T.isWebGLMultipleRenderTargets===!0;if(yt)for(let Lt=0;Lt<b.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Lt=0;Lt<b.length;Lt++){it.push(i.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&it.push(wt);let Wt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(Wt===!1&&(T.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]),Wt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[wt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[wt])),yt){let lt=n.get(b[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,z,at,0,0,z,at,ot,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Lt=0;Lt<b.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]);let Wt=n.get(b[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function ct(T){return Math.min(s.maxSamples,T.samples)}function tt(T){let b=n.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(T){let b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function gt(T,b){let z=T.colorSpace,at=T.format,ot=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Sh||z!==Ci&&z!==Wn&&(de.getTransfer(z)===ve?o===!1?t.has("EXT_sRGB")===!0&&at===jn?(T.format=Sh,T.minFilter=Gn,T.generateMipmaps=!1):b=Jo.sRGBToLinear(b):(at!==jn||ot!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}this.allocateTextureUnit=D,this.resetTextureUnits=K,this.setTexture2D=H,this.setTexture2DArray=J,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=bt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=tt}function UM(i,t,e){let n=e.isWebGL2;function s(r,a=Wn){let o,l=de.getTransfer(a);if(r===ji)return i.UNSIGNED_BYTE;if(r===Lp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Dp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===p_)return i.BYTE;if(r===m_)return i.SHORT;if(r===lu)return i.UNSIGNED_SHORT;if(r===Ip)return i.INT;if(r===$i)return i.UNSIGNED_INT;if(r===Zi)return i.FLOAT;if(r===_a)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===g_)return i.ALPHA;if(r===jn)return i.RGBA;if(r===__)return i.LUMINANCE;if(r===x_)return i.LUMINANCE_ALPHA;if(r===Ps)return i.DEPTH_COMPONENT;if(r===Tr)return i.DEPTH_STENCIL;if(r===Sh)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===v_)return i.RED;if(r===Up)return i.RED_INTEGER;if(r===y_)return i.RG;if(r===Np)return i.RG_INTEGER;if(r===Op)return i.RGBA_INTEGER;if(r===Bc||r===zc||r===kc||r===Hc)if(l===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Bc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Bc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qf||r===td||r===ed||r===nd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Qf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===td)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ed)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===id||r===sd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===id)return l===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===sd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rd||r===ad||r===od||r===ld||r===cd||r===hd||r===ud||r===fd||r===dd||r===pd||r===md||r===gd||r===_d||r===xd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===rd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ad)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===od)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ld)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ud)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===pd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===md)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_d)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xd)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vc||r===vd||r===yd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Vc)return l===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===M_||r===Md||r===bd||r===Sd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Vc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Md)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Cs?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Fh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},NM={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(NM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bh=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=e.getContextAttributes(),m=null,g=null,v=[],x=[],M=new mt,E=null,S=new ln;S.layers.enable(1),S.viewport=new be;let w=new ln;w.layers.enable(2),w.viewport=new be;let I=[S,w],y=new Fh;y.layers.enable(1),y.layers.enable(2);let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=v[B];return $===void 0&&($=new ha,v[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=v[B];return $===void 0&&($=new ha,v[B]=$),$.getGripSpace()},this.getHand=function(B){let $=v[B];return $===void 0&&($=new ha,v[B]=$),$.getHandSpace()};function V(B){let $=x.indexOf(B.inputSource);if($===-1)return;let X=v[$];X!==void 0&&(X.update(B.inputSource,B.frame,c||a),X.dispatchEvent({type:B.type,data:B.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",D);for(let B=0;B<v.length;B++){let $=x[B];$!==null&&(x[B]=null,v[B].disconnect($))}A=null,N=null,t.setRenderTarget(m),d=null,f=null,u=null,s=null,g=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Pi(d.framebufferWidth,d.framebufferHeight,{format:jn,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,X=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=_.stencil?Tr:Ps,X=_.stencil?Cs:$i);let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new Pi(f.textureWidth,f.textureHeight,{format:jn,type:ji,depthTexture:new rl(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let St=t.properties.get(g);St.__ignoreDepthValues=f.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(B){for(let $=0;$<B.removed.length;$++){let X=B.removed[$],ut=x.indexOf(X);ut>=0&&(x[ut]=null,v[ut].disconnect(X))}for(let $=0;$<B.added.length;$++){let X=B.added[$],ut=x.indexOf(X);if(ut===-1){for(let St=0;St<v.length;St++)if(St>=x.length){x.push(X),ut=St;break}else if(x[St]===null){x[St]=X,ut=St;break}if(ut===-1)break}let ht=v[ut];ht&&ht.connect(X)}}let F=new P,H=new P;function J(B,$,X){F.setFromMatrixPosition($.matrixWorld),H.setFromMatrixPosition(X.matrixWorld);let ut=F.distanceTo(H),ht=$.projectionMatrix.elements,St=X.projectionMatrix.elements,Rt=ht[14]/(ht[10]-1),nt=ht[14]/(ht[10]+1),bt=(ht[9]+1)/ht[5],C=(ht[9]-1)/ht[5],q=(ht[8]-1)/ht[0],Z=(St[8]+1)/St[0],ct=Rt*q,tt=Rt*Z,Tt=ut/(-q+Z),gt=Tt*-q;$.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(gt),B.translateZ(Tt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let T=Rt+Tt,b=nt+Tt,z=ct-gt,at=tt+(ut-gt),ot=bt*nt/b*T,it=C*nt/b*T;B.projectionMatrix.makePerspective(z,at,ot,it,T,b),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function Q(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;y.near=w.near=S.near=B.near,y.far=w.far=S.far=B.far,(A!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,N=y.far);let $=B.parent,X=y.cameras;Q(y,$);for(let ut=0;ut<X.length;ut++)Q(X[ut],$);X.length===2?J(y,S,w):y.projectionMatrix.copy(S.projectionMatrix),j(B,y,$)};function j(B,$,X){X===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(X.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=xa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let st=null;function O(B,$){if(h=$.getViewerPose(c||a),p=$,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let ut=!1;X.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let ht=0;ht<X.length;ht++){let St=X[ht],Rt=null;if(d!==null)Rt=d.getViewport(St);else{let bt=u.getViewSubImage(f,St);Rt=bt.viewport,ht===0&&(t.setRenderTargetTextures(g,bt.colorTexture,f.ignoreDepthValues?void 0:bt.depthStencilTexture),t.setRenderTarget(g))}let nt=I[ht];nt===void 0&&(nt=new ln,nt.layers.enable(ht),nt.viewport=new be,I[ht]=nt),nt.matrix.fromArray(St.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(St.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ht===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(nt)}}for(let X=0;X<v.length;X++){let ut=x[X],ht=v[X];ut!==null&&ht!==void 0&&ht.update(ut,$,c||a)}st&&st(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let et=new Wp;et.setAnimationLoop(O),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}};function OM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gp(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,x,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*x,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fe&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let M=x.program;n.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(p(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let x=u();v.__bindingPointIndex=x;let M=i.createBuffer(),E=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,w=M.length;S<w;S++){let I=Array.isArray(M[S])?M[S]:[M[S]];for(let y=0,A=I.length;y<A;y++){let N=I[y];if(d(N,S,y,E)===!0){let V=N.__offset,K=Array.isArray(N.value)?N.value:[N.value],D=0;for(let F=0;F<K.length;F++){let H=K[F],J=_(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,V+D,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,E){let S=v.value,w=x+"_"+M;if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:E[w]=S.clone(),!0;{let I=E[w];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return E[w]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function p(v){let x=v.uniforms,M=0,E=16;for(let w=0,I=x.length;w<I;w++){let y=Array.isArray(x[w])?x[w]:[x[w]];for(let A=0,N=y.length;A<N;A++){let V=y[A],K=Array.isArray(V.value)?V.value:[V.value];for(let D=0,F=K.length;D<F;D++){let H=K[D],J=_(H),Q=M%E;Q!==0&&E-Q<J.boundary&&(M+=E-Q),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=J.storage}}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Sa=class{constructor(t={}){let{canvas:e=q_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),p=new Int32Array(4),_=null,m=null,g=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let x=this,M=!1,E=0,S=0,w=null,I=-1,y=null,A=new be,N=new be,V=null,K=new zt(0),D=0,F=e.width,H=e.height,J=1,Q=null,j=null,st=new be(0,0,F,H),O=new be(0,0,F,H),et=!1,B=new ba,$=!1,X=!1,ut=null,ht=new Re,St=new mt,Rt=new P,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function bt(){return w===null?J:1}let C=n;function q(R,k){for(let W=0;W<R.length;W++){let Y=R[W],G=e.getContext(Y,k);if(G!==null)return G}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${au}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let k=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&k.shift(),C=q(k,R),C===null)throw q(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Z,ct,tt,Tt,gt,T,b,z,at,ot,it,wt,pt,yt,Lt,Wt,lt,re,qt,Yt,Dt,Ct,Kt,ue;function Pe(){Z=new n1(C),ct=new Jy(C,Z,t),Z.init(ct),Ct=new UM(C,Z,ct),tt=new LM(C,Z,ct),Tt=new r1(C),gt=new yM,T=new DM(C,Z,tt,gt,ct,Ct,Tt),b=new jy(x),z=new e1(x),at=new dx(C,ct),Kt=new $y(C,Z,at,ct),ot=new i1(C,at,Tt,Kt),it=new c1(C,ot,at,Tt),qt=new l1(C,ct,T),Wt=new Ky(gt),wt=new vM(x,b,z,Z,ct,Kt,Wt),pt=new OM(x,gt),yt=new bM,Lt=new RM(Z,ct),re=new Yy(x,b,z,tt,it,f,l),lt=new IM(x,it,ct),ue=new FM(C,Tt,ct,tt),Yt=new Zy(C,Z,Tt,ct),Dt=new s1(C,Z,Tt,ct),Tt.programs=wt.programs,x.capabilities=ct,x.extensions=Z,x.properties=gt,x.renderLists=yt,x.shadowMap=lt,x.state=tt,x.info=Tt}Pe();let te=new Bh(x,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(F,H,!1))},this.getSize=function(R){return R.set(F,H)},this.setSize=function(R,k,W=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,H=k,e.width=Math.floor(R*J),e.height=Math.floor(k*J),W===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(F*J,H*J).floor()},this.setDrawingBufferSize=function(R,k,W){F=R,H=k,J=W,e.width=Math.floor(R*W),e.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(st)},this.setViewport=function(R,k,W,Y){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,k,W,Y),tt.viewport(A.copy(st).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,k,W,Y){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,k,W,Y),tt.scissor(N.copy(O).multiplyScalar(J).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){tt.setScissorTest(et=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(R=!0,k=!0,W=!0){let Y=0;if(R){let G=!1;if(w!==null){let Mt=w.texture.format;G=Mt===Op||Mt===Np||Mt===Up}if(G){let Mt=w.texture.type,It=Mt===ji||Mt===$i||Mt===lu||Mt===Cs||Mt===Lp||Mt===Dp,Bt=re.getClearColor(),Vt=re.getClearAlpha(),Qt=Bt.r,$t=Bt.g,Jt=Bt.b;It?(d[0]=Qt,d[1]=$t,d[2]=Jt,d[3]=Vt,C.clearBufferuiv(C.COLOR,0,d)):(p[0]=Qt,p[1]=$t,p[2]=Jt,p[3]=Vt,C.clearBufferiv(C.COLOR,0,p))}else Y|=C.COLOR_BUFFER_BIT}k&&(Y|=C.DEPTH_BUFFER_BIT),W&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),yt.dispose(),Lt.dispose(),gt.dispose(),b.dispose(),z.dispose(),it.dispose(),Kt.dispose(),ue.dispose(),wt.dispose(),te.dispose(),te.removeEventListener("sessionstart",un),te.removeEventListener("sessionend",_e),ut&&(ut.dispose(),ut=null),fn.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Tt.autoReset,k=lt.enabled,W=lt.autoUpdate,Y=lt.needsUpdate,G=lt.type;Pe(),Tt.autoReset=R,lt.enabled=k,lt.autoUpdate=W,lt.needsUpdate=Y,lt.type=G}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let k=R.target;k.removeEventListener("dispose",xt),kt(k)}function kt(R){Ft(R),gt.remove(R)}function Ft(R){let k=gt.get(R).programs;k!==void 0&&(k.forEach(function(W){wt.releaseProgram(W)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,Y,G,Mt){k===null&&(k=nt);let It=G.isMesh&&G.matrixWorld.determinant()<0,Bt=Km(R,k,W,Y,G);tt.setMaterial(Y,It);let Vt=W.index,Qt=1;if(Y.wireframe===!0){if(Vt=ot.getWireframeAttribute(W),Vt===void 0)return;Qt=2}let $t=W.drawRange,Jt=W.attributes.position,Ue=$t.start*Qt,Cn=($t.start+$t.count)*Qt;Mt!==null&&(Ue=Math.max(Ue,Mt.start*Qt),Cn=Math.min(Cn,(Mt.start+Mt.count)*Qt)),Vt!==null?(Ue=Math.max(Ue,0),Cn=Math.min(Cn,Vt.count)):Jt!=null&&(Ue=Math.max(Ue,0),Cn=Math.min(Cn,Jt.count));let Ge=Cn-Ue;if(Ge<0||Ge===1/0)return;Kt.setup(G,Y,Bt,W,Vt);let mi,Se=Yt;if(Vt!==null&&(mi=at.get(Vt),Se=Dt,Se.setIndex(mi)),G.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*bt()),Se.setMode(C.LINES)):Se.setMode(C.TRIANGLES);else if(G.isLine){let ee=Y.linewidth;ee===void 0&&(ee=1),tt.setLineWidth(ee*bt()),G.isLineSegments?Se.setMode(C.LINES):G.isLineLoop?Se.setMode(C.LINE_LOOP):Se.setMode(C.LINE_STRIP)}else G.isPoints?Se.setMode(C.POINTS):G.isSprite&&Se.setMode(C.TRIANGLES);if(G.isBatchedMesh)Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Se.renderInstances(Ue,Ge,G.count);else if(W.isInstancedBufferGeometry){let ee=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kl=Math.min(W.instanceCount,ee);Se.renderInstances(Ue,Ge,kl)}else Se.render(Ue,Ge)};function me(R,k,W){R.transparent===!0&&R.side===je&&R.forceSinglePass===!1?(R.side=Fe,R.needsUpdate=!0,Ya(R,k,W),R.side=fi,R.needsUpdate=!0,Ya(R,k,W),R.side=je):Ya(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),m=Lt.get(W),m.init(),v.push(m),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==W&&R.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(x._useLegacyLights);let Y=new Set;return R.traverse(function(G){let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let Bt=Mt[It];me(Bt,W,G),Y.add(Bt)}else me(Mt,W,G),Y.add(Mt)}),v.pop(),m=null,Y},this.compileAsync=function(R,k,W=null){let Y=this.compile(R,k,W);return new Promise(G=>{function Mt(){if(Y.forEach(function(It){gt.get(It).currentProgram.isReady()&&Y.delete(It)}),Y.size===0){G(R);return}setTimeout(Mt,10)}Z.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ge=null;function Ve(R){ge&&ge(R)}function un(){fn.stop()}function _e(){fn.start()}let fn=new Wp;fn.setAnimationLoop(Ve),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(R){ge=R,te.setAnimationLoop(R),R===null?fn.stop():fn.start()},te.addEventListener("sessionstart",un),te.addEventListener("sessionend",_e),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(k),k=te.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,k,w),m=Lt.get(R,v.length),m.init(),v.push(m),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B.setFromProjectionMatrix(ht),X=this.localClippingEnabled,$=Wt.init(this.clippingPlanes,X),_=yt.get(R,g.length),_.init(),g.push(_),ri(R,k,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Q,j),this.info.render.frame++,$===!0&&Wt.beginShadows();let W=m.state.shadowsArray;if(lt.render(W,R,k),$===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(_,R),m.setupLights(x._useLegacyLights),k.isArrayCamera){let Y=k.cameras;for(let G=0,Mt=Y.length;G<Mt;G++){let It=Y[G];Du(_,R,It,It.viewport)}}else Du(_,R,k);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,k),Kt.resetDefaultState(),I=-1,y=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,g.pop(),g.length>0?_=g[g.length-1]:_=null};function ri(R,k,W,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){Y&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);let It=it.update(R),Bt=R.material;Bt.visible&&_.push(R,It,Bt,W,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){let It=it.update(R),Bt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Rt.copy(It.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Bt)){let Vt=It.groups;for(let Qt=0,$t=Vt.length;Qt<$t;Qt++){let Jt=Vt[Qt],Ue=Bt[Jt.materialIndex];Ue&&Ue.visible&&_.push(R,It,Ue,W,Rt.z,Jt)}}else Bt.visible&&_.push(R,It,Bt,W,Rt.z,null)}}let Mt=R.children;for(let It=0,Bt=Mt.length;It<Bt;It++)ri(Mt[It],k,W,Y)}function Du(R,k,W,Y){let G=R.opaque,Mt=R.transmissive,It=R.transparent;m.setupLightsView(W),$===!0&&Wt.setGlobalState(x.clippingPlanes,W),Mt.length>0&&Jm(G,Mt,k,W),Y&&tt.viewport(A.copy(Y)),G.length>0&&qa(G,k,W),Mt.length>0&&qa(Mt,k,W),It.length>0&&qa(It,k,W),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Jm(R,k,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let Mt=ct.isWebGL2;ut===null&&(ut=new Pi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?_a:ji,minFilter:ga,samples:Mt?4:0})),x.getDrawingBufferSize(St),Mt?ut.setSize(St.x,St.y):ut.setSize(Zo(St.x),Zo(St.y));let It=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(K),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let Bt=x.toneMapping;x.toneMapping=Ki,qa(R,W,Y),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut);let Vt=!1;for(let Qt=0,$t=k.length;Qt<$t;Qt++){let Jt=k[Qt],Ue=Jt.object,Cn=Jt.geometry,Ge=Jt.material,mi=Jt.group;if(Ge.side===je&&Ue.layers.test(Y.layers)){let Se=Ge.side;Ge.side=Fe,Ge.needsUpdate=!0,Uu(Ue,W,Y,Cn,Ge,mi),Ge.side=Se,Ge.needsUpdate=!0,Vt=!0}}Vt===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut)),x.setRenderTarget(It),x.setClearColor(K,D),x.toneMapping=Bt}function qa(R,k,W){let Y=k.isScene===!0?k.overrideMaterial:null;for(let G=0,Mt=R.length;G<Mt;G++){let It=R[G],Bt=It.object,Vt=It.geometry,Qt=Y===null?It.material:Y,$t=It.group;Bt.layers.test(W.layers)&&Uu(Bt,k,W,Vt,Qt,$t)}}function Uu(R,k,W,Y,G,Mt){R.onBeforeRender(x,k,W,Y,G,Mt),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(x,k,W,Y,R,Mt),G.transparent===!0&&G.side===je&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,x.renderBufferDirect(W,k,Y,G,R,Mt),G.side=fi,G.needsUpdate=!0,x.renderBufferDirect(W,k,Y,G,R,Mt),G.side=je):x.renderBufferDirect(W,k,Y,G,R,Mt),R.onAfterRender(x,k,W,Y,G,Mt)}function Ya(R,k,W){k.isScene!==!0&&(k=nt);let Y=gt.get(R),G=m.state.lights,Mt=m.state.shadowsArray,It=G.state.version,Bt=wt.getParameters(R,G.state,Mt,k,W),Vt=wt.getProgramCacheKey(Bt),Qt=Y.programs;Y.environment=R.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(R.isMeshStandardMaterial?z:b).get(R.envMap||Y.environment),Qt===void 0&&(R.addEventListener("dispose",xt),Qt=new Map,Y.programs=Qt);let $t=Qt.get(Vt);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===It)return Ou(R,Bt),$t}else Bt.uniforms=wt.getUniforms(R),R.onBuild(W,Bt,x),R.onBeforeCompile(Bt,x),$t=wt.acquireProgram(Bt,Vt),Qt.set(Vt,$t),Y.uniforms=Bt.uniforms;let Jt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=Wt.uniform),Ou(R,Bt),Y.needsLights=Qm(R),Y.lightsStateVersion=It,Y.needsLights&&(Jt.ambientLightColor.value=G.state.ambient,Jt.lightProbe.value=G.state.probe,Jt.directionalLights.value=G.state.directional,Jt.directionalLightShadows.value=G.state.directionalShadow,Jt.spotLights.value=G.state.spot,Jt.spotLightShadows.value=G.state.spotShadow,Jt.rectAreaLights.value=G.state.rectArea,Jt.ltc_1.value=G.state.rectAreaLTC1,Jt.ltc_2.value=G.state.rectAreaLTC2,Jt.pointLights.value=G.state.point,Jt.pointLightShadows.value=G.state.pointShadow,Jt.hemisphereLights.value=G.state.hemi,Jt.directionalShadowMap.value=G.state.directionalShadowMap,Jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Jt.spotShadowMap.value=G.state.spotShadowMap,Jt.spotLightMatrix.value=G.state.spotLightMatrix,Jt.spotLightMap.value=G.state.spotLightMap,Jt.pointShadowMap.value=G.state.pointShadowMap,Jt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=$t,Y.uniformsList=null,$t}function Nu(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ou(R,k){let W=gt.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Km(R,k,W,Y,G){k.isScene!==!0&&(k=nt),T.resetTextureUnits();let Mt=k.fog,It=Y.isMeshStandardMaterial?k.environment:null,Bt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ci,Vt=(Y.isMeshStandardMaterial?z:b).get(Y.envMap||It),Qt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Jt=!!W.morphAttributes.position,Ue=!!W.morphAttributes.normal,Cn=!!W.morphAttributes.color,Ge=Ki;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ge=x.toneMapping);let mi=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=mi!==void 0?mi.length:0,ee=gt.get(Y),kl=m.state.lights;if($===!0&&(X===!0||R!==y)){let Fn=R===y&&Y.id===I;Wt.setState(Y,R,Fn)}let Ie=!1;Y.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==kl.state.version||ee.outputColorSpace!==Bt||G.isBatchedMesh&&ee.batching===!1||!G.isBatchedMesh&&ee.batching===!0||G.isInstancedMesh&&ee.instancing===!1||!G.isInstancedMesh&&ee.instancing===!0||G.isSkinnedMesh&&ee.skinning===!1||!G.isSkinnedMesh&&ee.skinning===!0||G.isInstancedMesh&&ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ee.instancingColor===!1&&G.instanceColor!==null||ee.envMap!==Vt||Y.fog===!0&&ee.fog!==Mt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Wt.numPlanes||ee.numIntersection!==Wt.numIntersection)||ee.vertexAlphas!==Qt||ee.vertexTangents!==$t||ee.morphTargets!==Jt||ee.morphNormals!==Ue||ee.morphColors!==Cn||ee.toneMapping!==Ge||ct.isWebGL2===!0&&ee.morphTargetsCount!==Se)&&(Ie=!0):(Ie=!0,ee.__version=Y.version);let os=ee.currentProgram;Ie===!0&&(os=Ya(Y,k,G));let Fu=!1,Gr=!1,Hl=!1,en=os.getUniforms(),ls=ee.uniforms;if(tt.useProgram(os.program)&&(Fu=!0,Gr=!0,Hl=!0),Y.id!==I&&(I=Y.id,Gr=!0),Fu||y!==R){en.setValue(C,"projectionMatrix",R.projectionMatrix),en.setValue(C,"viewMatrix",R.matrixWorldInverse);let Fn=en.map.cameraPosition;Fn!==void 0&&Fn.setValue(C,Rt.setFromMatrixPosition(R.matrixWorld)),ct.logarithmicDepthBuffer&&en.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&en.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Gr=!0,Hl=!0)}if(G.isSkinnedMesh){en.setOptional(C,G,"bindMatrix"),en.setOptional(C,G,"bindMatrixInverse");let Fn=G.skeleton;Fn&&(ct.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),en.setValue(C,"boneTexture",Fn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(en.setOptional(C,G,"batchingTexture"),en.setValue(C,"batchingTexture",G._matricesTexture,T));let Vl=W.morphAttributes;if((Vl.position!==void 0||Vl.normal!==void 0||Vl.color!==void 0&&ct.isWebGL2===!0)&&qt.update(G,W,os),(Gr||ee.receiveShadow!==G.receiveShadow)&&(ee.receiveShadow=G.receiveShadow,en.setValue(C,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ls.envMap.value=Vt,ls.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Gr&&(en.setValue(C,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&jm(ls,Hl),Mt&&Y.fog===!0&&pt.refreshFogUniforms(ls,Mt),pt.refreshMaterialUniforms(ls,Y,J,H,ut),br.upload(C,Nu(ee),ls,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(br.upload(C,Nu(ee),ls,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&en.setValue(C,"center",G.center),en.setValue(C,"modelViewMatrix",G.modelViewMatrix),en.setValue(C,"normalMatrix",G.normalMatrix),en.setValue(C,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Fn=Y.uniformsGroups;for(let Gl=0,t0=Fn.length;Gl<t0;Gl++)if(ct.isWebGL2){let Bu=Fn[Gl];ue.update(Bu,os),ue.bind(Bu,os)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return os}function jm(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Qm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,k,W){gt.get(R.texture).__webglTexture=k,gt.get(R.depthTexture).__webglTexture=W;let Y=gt.get(R);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,k){let W=gt.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,W=0){w=R,E=k,S=W;let Y=!0,G=null,Mt=!1,It=!1;if(R){let Vt=gt.get(R);Vt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(C.FRAMEBUFFER,null),Y=!1):Vt.__webglFramebuffer===void 0?T.setupRenderTarget(R):Vt.__hasExternalTextures&&T.rebindTextures(R,gt.get(R.texture).__webglTexture,gt.get(R.depthTexture).__webglTexture);let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(It=!0);let $t=gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[k])?G=$t[k][W]:G=$t[k],Mt=!0):ct.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?G=gt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[W]:G=$t,A.copy(R.viewport),N.copy(R.scissor),V=R.scissorTest}else A.copy(st).multiplyScalar(J).floor(),N.copy(O).multiplyScalar(J).floor(),V=et;if(tt.bindFramebuffer(C.FRAMEBUFFER,G)&&ct.drawBuffers&&Y&&tt.drawBuffers(R,G),tt.viewport(A),tt.scissor(N),tt.setScissorTest(V),Mt){let Vt=gt.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Vt.__webglTexture,W)}else if(It){let Vt=gt.get(R.texture),Qt=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vt.__webglTexture,W||0,Qt)}I=-1},this.readRenderTargetPixels=function(R,k,W,Y,G,Mt,It){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){tt.bindFramebuffer(C.FRAMEBUFFER,Bt);try{let Vt=R.texture,Qt=Vt.format,$t=Vt.type;if(Qt!==jn&&Ct.convert(Qt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=$t===_a&&(Z.has("EXT_color_buffer_half_float")||ct.isWebGL2&&Z.has("EXT_color_buffer_float"));if($t!==ji&&Ct.convert($t)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===Zi&&(ct.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&W>=0&&W<=R.height-G&&C.readPixels(k,W,Y,G,Ct.convert(Qt),Ct.convert($t),Mt)}finally{let Vt=w!==null?gt.get(w).__webglFramebuffer:null;tt.bindFramebuffer(C.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(R,k,W=0){let Y=Math.pow(2,-W),G=Math.floor(k.image.width*Y),Mt=Math.floor(k.image.height*Y);T.setTexture2D(k,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,R.x,R.y,G,Mt),tt.unbindTexture()},this.copyTextureToTexture=function(R,k,W,Y=0){let G=k.image.width,Mt=k.image.height,It=Ct.convert(W.format),Bt=Ct.convert(W.type);T.setTexture2D(W,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment),k.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Y,R.x,R.y,G,Mt,It,Bt,k.image.data):k.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Y,R.x,R.y,k.mipmaps[0].width,k.mipmaps[0].height,It,k.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,Y,R.x,R.y,It,Bt,k.image),Y===0&&W.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,k,W,Y,G=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=R.max.x-R.min.x+1,It=R.max.y-R.min.y+1,Bt=R.max.z-R.min.z+1,Vt=Ct.convert(Y.format),Qt=Ct.convert(Y.type),$t;if(Y.isData3DTexture)T.setTexture3D(Y,0),$t=C.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)T.setTexture2DArray(Y,0),$t=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Y.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,Y.unpackAlignment);let Jt=C.getParameter(C.UNPACK_ROW_LENGTH),Ue=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Cn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ge=C.getParameter(C.UNPACK_SKIP_ROWS),mi=C.getParameter(C.UNPACK_SKIP_IMAGES),Se=W.isCompressedTexture?W.mipmaps[G]:W.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Se.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Se.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,R.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R.min.z),W.isDataTexture||W.isData3DTexture?C.texSubImage3D($t,G,k.x,k.y,k.z,Mt,It,Bt,Vt,Qt,Se.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D($t,G,k.x,k.y,k.z,Mt,It,Bt,Vt,Se.data)):C.texSubImage3D($t,G,k.x,k.y,k.z,Mt,It,Bt,Vt,Qt,Se),C.pixelStorei(C.UNPACK_ROW_LENGTH,Jt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ue),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Cn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,mi),G===0&&Y.generateMipmaps&&C.generateMipmap($t),tt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){E=0,S=0,w=null,tt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===cu?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Sl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===we?Is:Bp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Is?we:Ci}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},zh=class extends Sa{};zh.prototype.isWebGL1Renderer=!0;var Rr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Cr=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pp=new P,mp=new P,gp=new Re,fh=new ya,Uo=new es,kh=class extends cn{constructor(t=new $e,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pp.fromBufferAttribute(e,s-1),mp.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pp.distanceTo(mp);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;gp.copy(s).invert(),fh.copy(t.ray).applyMatrix4(gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,h=new P,u=new P,f=new P,d=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let g=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let x=g,M=v-1;x<M;x+=d){let E=p.getX(x),S=p.getX(x+1);if(c.fromBufferAttribute(m,E),h.fromBufferAttribute(m,S),fh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(f);I<t.near||I>t.far||e.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let x=g,M=v-1;x<M;x+=d){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),fh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},_p=new P,xp=new P,Ea=class extends kh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_p.fromBufferAttribute(e,s),xp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_p.distanceTo(xp);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,l=new Re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ta=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hh=class extends Ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var No=new P,dh=new fu,ph=new fu,mh=new fu,wa=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),c=No);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),dh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),ph.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),mh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ph.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function BM(i,t){let e=1-i;return e*e*t}function zM(i,t){return 2*(1-i)*i*t}function kM(i,t){return i*i*t}function ua(i,t,e,n){return BM(i,t)+zM(i,e)+kM(i,n)}function HM(i,t){let e=1-i;return e*e*e*t}function VM(i,t){let e=1-i;return 3*e*e*i*t}function GM(i,t){return 3*(1-i)*i*i*t}function WM(i,t){return i*i*i*t}function fa(i,t,e,n,s){return HM(i,t)+VM(i,e)+GM(i,n)+WM(i,s)}var al=class extends Xn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vh=class extends Xn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y),fa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Xn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gh=class extends Xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Xn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y),ua(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vp(o,l.x,c.x,h.x,u.x),vp(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:wa,CubicBezierCurve:al,CubicBezierCurve3:Vh,EllipseCurve:Ta,LineCurve:ol,LineCurve3:Gh,QuadraticBezierCurve:ll,QuadraticBezierCurve3:cl,SplineCurve:hl}),Wh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ul[s.type]().fromJSON(s))}return this}},fl=class extends Wh{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ol(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ll(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new al(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new hl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ta(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Pr=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){let M=new P,E=new P,S=0,w=(e-t)/n;for(let I=0;I<=r;I++){let y=[],A=I/r,N=A*(e-t)+t;for(let V=0;V<=s;V++){let K=V/s,D=K*l+o,F=Math.sin(D),H=Math.cos(D);E.x=N*F,E.y=-A*n+m,E.z=N*H,u.push(E.x,E.y,E.z),M.set(F,w,H).normalize(),f.push(M.x,M.y,M.z),d.push(K,1-A),y.push(p++)}_.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let A=_[y][I],N=_[y+1][I],V=_[y+1][I+1],K=_[y][I+1];h.push(A,N,K),h.push(N,V,K),S+=6}c.addGroup(g,S,0),g+=S}function x(M){let E=p,S=new mt,w=new P,I=0,y=M===!0?t:e,A=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let N=p;for(let V=0;V<=s;V++){let D=V/s*l+o,F=Math.cos(D),H=Math.sin(D);w.x=y*H,w.y=m*A,w.z=y*F,u.push(w.x,w.y,w.z),f.push(0,A,0),S.x=F*.5+.5,S.y=H*.5*A+.5,d.push(S.x,S.y),p++}for(let V=0;V<s;V++){let K=E+V,D=N+V;M===!0?h.push(D,D+1,K):h.push(D+1,D,K),I+=3}c.addGroup(g,I,M===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class i extends Pr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oo=new P,Fo=new P,gh=new P,Bo=new Rs,dl=class extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(yr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:g}=Bo;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Bo.getNormal(gh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let x=(v+1)%3,M=u[v],E=u[x],S=Bo[h[v]],w=Bo[h[x]],I=`${M}_${E}`,y=`${E}_${M}`;y in f&&f[y]?(gh.dot(f[y].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(w.x,w.y,w.z)),f[y]=null):I in f||(f[I]={index0:c[v],index1:c[x],normal:gh.clone()})}}for(let p in f)if(f[p]){let{index0:_,index1:m}=f[p];Oo.fromBufferAttribute(o,_),Fo.fromBufferAttribute(o,m),d.push(Oo.x,Oo.y,Oo.z),d.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new fe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ra=class extends fl{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fl().fromJSON(s))}return this}},XM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=JM(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ca(r,a,e,o,l,d,0),a}};function Jp(i,t,e,n,s){let r,a;if(s===ob(i,t,e,n)>0)for(r=t;r<e;r+=n)a=yp(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=yp(r,i[r],i[r+1],a);return a&&Tl(a,a.next)&&(Ia(a),a=a.next),a}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tl(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&eb(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?YM(i,n,s,r):qM(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$M(Ds(i),t,e),Ca(i,t,e,n,s,r,2)):a===2&&ZM(i,t,e,n,s,r):Ca(Ds(i),t,e,n,s,r,1);break}}}function qM(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&xr(s,o,r,l,a,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function YM(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,g=Xh(d,p,t,e,n),v=Xh(_,m,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=g&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&xr(o,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&xr(o,h,l,u,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&xr(o,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&xr(o,h,l,u,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $M(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Tl(s,r)&&Kp(s,n,n.next,r)&&Pa(s,r)&&Pa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ia(n),Ia(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function ZM(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sb(a,o)){let l=jp(a,o);a=Ds(a,a.next),l=Ds(l,l.next),Ca(a,t,e,n,s,r,0),Ca(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function JM(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ib(c));for(s.sort(KM),r=0;r<s.length;r++)e=jM(s[r],e);return e}function KM(i,t){return i.x-t.x}function jM(i,t){let e=QM(i,t);if(!e)return t;let n=jp(e,i);return Ds(n,n.next),Ds(e,e.next)}function QM(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&xr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pa(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&tb(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function tb(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function eb(i,t,e,n){let s=i;do s.z===0&&(s.z=Xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nb(s)}function nb(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ib(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sb(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rb(i,t)&&(Pa(i,t)&&Pa(t,i)&&ab(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Tl(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tl(i,t){return i.x===t.x&&i.y===t.y}function Kp(i,t,e,n){let s=ko(Ae(i,t,e)),r=ko(Ae(i,t,n)),a=ko(Ae(e,n,i)),o=ko(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&zo(i,e,t)||r===0&&zo(i,n,t)||a===0&&zo(e,i,n)||o===0&&zo(e,t,n))}function zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ko(i){return i>0?1:i<0?-1:0}function rb(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pa(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function ab(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jp(i,t){let e=new qh(i.i,i.x,i.y),n=new qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yp(i,t,e,n){let s=new qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ob(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var da=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mp(t),bp(n,t);let a=t.length;e.forEach(Mp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bp(n,e[l]);let o=XM.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pl=class i extends $e{constructor(t=new Ra([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:lb,x,M=!1,E,S,w,I;g&&(x=g.getSpacedPoints(h),M=!0,f=!1,E=g.computeFrenetFrames(h,!1),S=new P,w=new P,I=new P),f||(m=0,d=0,p=0,_=0);let y=o.extractPoints(c),A=y.shape,N=y.holes;if(!da.isClockWise(A)){A=A.reverse();for(let C=0,q=N.length;C<q;C++){let Z=N[C];da.isClockWise(Z)&&(N[C]=Z.reverse())}}let K=da.triangulateShape(A,N),D=A;for(let C=0,q=N.length;C<q;C++){let Z=N[C];A=A.concat(Z)}function F(C,q,Z){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(q,Z)}let H=A.length,J=K.length;function Q(C,q,Z){let ct,tt,Tt,gt=C.x-q.x,T=C.y-q.y,b=Z.x-C.x,z=Z.y-C.y,at=gt*gt+T*T,ot=gt*z-T*b;if(Math.abs(ot)>Number.EPSILON){let it=Math.sqrt(at),wt=Math.sqrt(b*b+z*z),pt=q.x-T/it,yt=q.y+gt/it,Lt=Z.x-z/wt,Wt=Z.y+b/wt,lt=((Lt-pt)*z-(Wt-yt)*b)/(gt*z-T*b);ct=pt+gt*lt-C.x,tt=yt+T*lt-C.y;let re=ct*ct+tt*tt;if(re<=2)return new mt(ct,tt);Tt=Math.sqrt(re/2)}else{let it=!1;gt>Number.EPSILON?b>Number.EPSILON&&(it=!0):gt<-Number.EPSILON?b<-Number.EPSILON&&(it=!0):Math.sign(T)===Math.sign(z)&&(it=!0),it?(ct=-T,tt=gt,Tt=Math.sqrt(at)):(ct=gt,tt=T,Tt=Math.sqrt(at/2))}return new mt(ct/Tt,tt/Tt)}let j=[];for(let C=0,q=D.length,Z=q-1,ct=C+1;C<q;C++,Z++,ct++)Z===q&&(Z=0),ct===q&&(ct=0),j[C]=Q(D[C],D[Z],D[ct]);let st=[],O,et=j.concat();for(let C=0,q=N.length;C<q;C++){let Z=N[C];O=[];for(let ct=0,tt=Z.length,Tt=tt-1,gt=ct+1;ct<tt;ct++,Tt++,gt++)Tt===tt&&(Tt=0),gt===tt&&(gt=0),O[ct]=Q(Z[ct],Z[Tt],Z[gt]);st.push(O),et=et.concat(O)}for(let C=0;C<m;C++){let q=C/m,Z=d*Math.cos(q*Math.PI/2),ct=p*Math.sin(q*Math.PI/2)+_;for(let tt=0,Tt=D.length;tt<Tt;tt++){let gt=F(D[tt],j[tt],ct);ht(gt.x,gt.y,-Z)}for(let tt=0,Tt=N.length;tt<Tt;tt++){let gt=N[tt];O=st[tt];for(let T=0,b=gt.length;T<b;T++){let z=F(gt[T],O[T],ct);ht(z.x,z.y,-Z)}}}let B=p+_;for(let C=0;C<H;C++){let q=f?F(A[C],et[C],B):A[C];M?(w.copy(E.normals[0]).multiplyScalar(q.x),S.copy(E.binormals[0]).multiplyScalar(q.y),I.copy(x[0]).add(w).add(S),ht(I.x,I.y,I.z)):ht(q.x,q.y,0)}for(let C=1;C<=h;C++)for(let q=0;q<H;q++){let Z=f?F(A[q],et[q],B):A[q];M?(w.copy(E.normals[C]).multiplyScalar(Z.x),S.copy(E.binormals[C]).multiplyScalar(Z.y),I.copy(x[C]).add(w).add(S),ht(I.x,I.y,I.z)):ht(Z.x,Z.y,u/h*C)}for(let C=m-1;C>=0;C--){let q=C/m,Z=d*Math.cos(q*Math.PI/2),ct=p*Math.sin(q*Math.PI/2)+_;for(let tt=0,Tt=D.length;tt<Tt;tt++){let gt=F(D[tt],j[tt],ct);ht(gt.x,gt.y,u+Z)}for(let tt=0,Tt=N.length;tt<Tt;tt++){let gt=N[tt];O=st[tt];for(let T=0,b=gt.length;T<b;T++){let z=F(gt[T],O[T],ct);M?ht(z.x,z.y+x[h-1].y,x[h-1].x+Z):ht(z.x,z.y,u+Z)}}}$(),X();function $(){let C=s.length/3;if(f){let q=0,Z=H*q;for(let ct=0;ct<J;ct++){let tt=K[ct];St(tt[2]+Z,tt[1]+Z,tt[0]+Z)}q=h+m*2,Z=H*q;for(let ct=0;ct<J;ct++){let tt=K[ct];St(tt[0]+Z,tt[1]+Z,tt[2]+Z)}}else{for(let q=0;q<J;q++){let Z=K[q];St(Z[2],Z[1],Z[0])}for(let q=0;q<J;q++){let Z=K[q];St(Z[0]+H*h,Z[1]+H*h,Z[2]+H*h)}}n.addGroup(C,s.length/3-C,0)}function X(){let C=s.length/3,q=0;ut(D,q),q+=D.length;for(let Z=0,ct=N.length;Z<ct;Z++){let tt=N[Z];ut(tt,q),q+=tt.length}n.addGroup(C,s.length/3-C,1)}function ut(C,q){let Z=C.length;for(;--Z>=0;){let ct=Z,tt=Z-1;tt<0&&(tt=C.length-1);for(let Tt=0,gt=h+m*2;Tt<gt;Tt++){let T=H*Tt,b=H*(Tt+1),z=q+ct+T,at=q+tt+T,ot=q+tt+b,it=q+ct+b;Rt(z,at,ot,it)}}}function ht(C,q,Z){l.push(C),l.push(q),l.push(Z)}function St(C,q,Z){nt(C),nt(q),nt(Z);let ct=s.length/3,tt=v.generateTopUV(n,s,ct-3,ct-2,ct-1);bt(tt[0]),bt(tt[1]),bt(tt[2])}function Rt(C,q,Z,ct){nt(C),nt(q),nt(ct),nt(q),nt(Z),nt(ct);let tt=s.length/3,Tt=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);bt(Tt[0]),bt(Tt[1]),bt(Tt[3]),bt(Tt[1]),bt(Tt[2]),bt(Tt[3])}function nt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function bt(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cb(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ul[s.type]().fromJSON(s)),new i(n,t.options)}},lb={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(f,1-p),new mt(_,1-g)]:[new mt(o,1-l),new mt(h,1-u),new mt(d,1-p),new mt(m,1-g)]}};function cb(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var di=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],x=g/n,M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+M,1-x),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let x=h[g][v+1],M=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(x,M,S),(g!==n-1||l<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let _=p/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let _=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,v=(s+1)*d+p;a.push(_,m,v),a.push(m,g,v)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ml=class i extends $e{constructor(t=new cl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new mt,h=new P,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),g()}function m(x){h=t.getPointAt(x/e,h);let M=a.normals[x],E=a.binormals[x];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,I=Math.sin(w),y=-Math.cos(w);l.x=y*M.x+I*E.x,l.y=y*M.y+I*E.y,l.z=y*M.z+I*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let E=(s+1)*(x-1)+(M-1),S=(s+1)*x+(M-1),w=(s+1)*x+M,I=(s+1)*(x-1)+M;p.push(E,S,I),p.push(S,w,I)}}function v(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)c.x=x/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Nn=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zp,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Us=class extends Nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Td:r=t,o=2*e-n;break;case wd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Td:a=t,l=2*n-e;break;case wd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,x=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+x*a[l+E]+M*a[u+E];return r}},$h=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Wo;var Ns=class extends ti{};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Go;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends ti{};Jh.prototype.ValueTypeName="color";var Kh=class extends ti{};Kh.prototype.ValueTypeName="number";var jh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ts.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends ti{InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.DefaultInterpolation=Wo;La.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ti{};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Go;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Qh=class extends ti{};Qh.prototype.ValueTypeName="vector";var Sp={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},ub=new tu,Da=class{constructor(t){this.manager=t!==void 0?t:ub,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var eu=class extends Da{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Sp.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=va("img");function l(){h(),Sp.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var gl=class extends Da{constructor(t){super(t)}load(t,e,n,s){let r=new Un,a=new eu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ua=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_l=class extends Ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_h=new Re,Ep=new P,Tp=new P,xl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ep),Tp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tp),e.updateMatrixWorld(),_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wp=new Re,oa=new P,xh=new P,nu=class extends xl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oa.setFromMatrixPosition(t.matrixWorld),n.position.copy(oa),xh.copy(n.position),xh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xh),n.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp)}},vl=class extends Ua{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},iu=class extends xl{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var du="\\[\\]\\.:\\/",fb=new RegExp("["+du+"]","g"),pu="[^"+du+"]",db="[^"+du.replace("\\.","")+"]",pb=/((?:WC+[\/:])*)/.source.replace("WC",pu),mb=/(WCOD+)?/.source.replace("WCOD",db),gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),_b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),xb=new RegExp("^"+pb+mb+gb+_b+"$"),vb=["material","materials","bones","map"],su=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fb,"")}static parseTrackName(t){let e=xb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=su;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var Ml=class{constructor(t,e,n=0,s=1/0){this.ray=new ya(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ru(t,this,n,e),n.sort(Ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ru(t[s],this,n,e);return n.sort(Ap),n}};function Ap(i,t){return i.distance-t.distance}function ru(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)ru(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);var wl=class extends Rr{constructor(t=null){super();let e=new Qn;e.deleteAttribute("uv");let n=new Nn({side:Fe}),s=new Nn,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new vl(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Pt(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Pt(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Pt(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Pt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Pt(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Pt(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Pt(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new Pt(e,Dr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let _=new Pt(e,Dr(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let m=new Pt(e,Dr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let g=new Pt(e,Dr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let v=new Pt(e,Dr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let x=new Pt(e,Dr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Dr(i){let t=new Tn;return t.color.setScalar(i),t}function Qp(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new P,new P,new P],r=new P,a=new P,o=new P,l=new P;function c(_){let m=~~(_.x*n),g=~~(_.y*n),v=~~(_.z*n);return`${m},${g},${v}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let _=0,m=u.count/3;_<m;_++){let g=3*_,v=s[0].fromBufferAttribute(u,g+0),x=s[1].fromBufferAttribute(u,g+1),M=s[2].fromBufferAttribute(u,g+2);r.subVectors(M,x),a.subVectors(v,x);let E=new P().crossVectors(r,a).normalize();for(let S=0;S<3;S++){let w=s[S],I=c(w);I in f||(f[I]=[]),f[I].push(E)}}let d=new Float32Array(u.count*3),p=new Ye(d,3,!1);for(let _=0,m=u.count/3;_<m;_++){let g=3*_,v=s[0].fromBufferAttribute(u,g+0),x=s[1].fromBufferAttribute(u,g+1),M=s[2].fromBufferAttribute(u,g+2);r.subVectors(M,x),a.subVectors(v,x),o.crossVectors(r,a).normalize();for(let E=0;E<3;E++){let S=s[E],w=c(S),I=f[w];l.set(0,0,0);for(let y=0,A=I.length;y<A;y++){let N=I[y];o.dot(N)>e&&l.add(N)}l.normalize(),p.setXYZ(g+E,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}var Na=new P;function qn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let c=.5*a/(a+o),h=1-Na.angleTo(i)/l;return Math.sign(Na[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Al=class extends Qn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new P,_=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:p.set(1,0,0),f[g+0]=qn(p,l,"z","y",r,n),f[g+1]=1-qn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[g+0]=1-qn(p,l,"z","y",r,n),f[g+1]=1-qn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[g+0]=1-qn(p,l,"x","z",r,t),f[g+1]=qn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),f[g+0]=1-qn(p,l,"x","z",r,t),f[g+1]=1-qn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),f[g+0]=1-qn(p,l,"x","y",r,t),f[g+1]=1-qn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[g+0]=qn(p,l,"x","y",r,t),f[g+1]=1-qn(p,l,"y","x",r,e);break}}};var Oa=null,tm=i=>Oa=i;function At(i,t,e,n=5,s=!1){let r=Math.round(i*n),a=Math.round(t*n),o=Math.min(1,2048/Math.max(r,a));r=Math.max(8,Math.round(r*o)),a=Math.max(8,Math.round(a*o));let l=document.createElement("canvas");l.width=r,l.height=a;let c=l.getContext("2d");c.scale(r/i,a/t),e(c,i,t);let h=new Ls(l);return h.colorSpace=we,h.anisotropy=8,h.userData.alpha=s,h}var ce=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)};function yb(i){let t=[1e9,1e9,-1e9,-1e9];for(let e of i)for(let n of Oa[e])for(let[s,r]of n.outer)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],r),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],r);return t}function Gt(i,t,e,n,s,r=["icon","arabic","latin"]){let a=yb(r);i.save(),i.translate(t,e),i.scale(n,-n),i.translate(-(a[0]+a[2])/2,-(a[1]+a[3])/2),i.fillStyle=s;for(let o of r)for(let l of Oa[o]){i.beginPath();let c=h=>{h.forEach(([u,f],d)=>d?i.lineTo(u,f):i.moveTo(u,f)),i.closePath()};c(l.outer),(l.holes||[]).forEach(c),i.fill("evenodd")}i.restore()}function vt(i,t,e,n,s,r,a={}){i.save(),i.fillStyle=r,i.font=`${a.w||""} ${s}px ${a.latin?'"Helvetica Neue",Arial,sans-serif':'"AlDonya","Geeza Pro",Arial,sans-serif'}`,i.textAlign=a.align||"center",i.textBaseline="middle",i.direction=a.latin?"ltr":"rtl",a.ls&&(i.letterSpacing=a.ls+"px"),a.rot?(i.translate(e,n),i.rotate(a.rot),i.fillText(t,0,0)):i.fillText(t,e,n),i.restore()}function ei(i,t,e,n,s,r,a=1.45,o={}){t.forEach((l,c)=>vt(i,l,e,n+c*s*a,s,r,o))}function ie(i,t,e,n,s,r,a=0){i.fillStyle=r,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,a):i.rect(t,e,n,s),i.fill()}function Fa(i,t,e,n,s,r,a=.5,o=0){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,o):i.rect(t,e,n,s),i.stroke()}function ni(i,t,e,n,s,r,a=.5,o=[2.4,1.6]){i.save(),i.setLineDash(o),Fa(i,t,e,n,s,r,a,2),i.restore()}function Ze(i,t,e,n,s=800,r=.6,a=.08){i.save(),i.fillStyle=n,i.globalAlpha=a;for(let o=0;o<s;o++)i.fillRect(Math.random()*t,Math.random()*e,r,r);i.restore()}function Ur(i,t,e,n,s=60,r=.1){i.save(),i.strokeStyle=n,i.globalAlpha=r,i.lineWidth=.4;for(let a=0;a<s;a++){let o=Math.random()*e;i.beginPath(),i.moveTo(0,o);for(let l=0;l<=t;l+=8)i.lineTo(l,o+Math.sin(l/23+a)*1.4);i.stroke()}i.restore()}function Rl(i,t,e,n,s,r,a=3.2,o=.25){i.save(),i.globalAlpha=o,i.fillStyle=r;for(let l=t;l<t+n;l+=a)i.fillRect(l,e,a*.32,s);i.restore()}function Ba(i,t,e,n,s,r={}){let a=r.r||"#8e1b22",o=r.k||"#141414",l=r.w||"#f1ebe0";i.save(),i.beginPath(),i.rect(t,e,n,s),i.clip(),ie(i,t,e,n,s,a);let c=Math.max(1,Math.round(s/26)),h=s/c;for(let u=0;u<c;u++){let f=e+u*h,d=u%3;if(d===0){let p=h/4;for(let _=0;_*p<n;_++)for(let m=0;m<4;m++)(_+m)%2===0&&ie(i,t+_*p,f+m*p,p,p,m%2?o:l)}else if(d===1){ie(i,t,f+h*.18,n,h*.64,l);let p=h*.7;for(let _=0;_*p<n;_++){i.fillStyle=o,i.beginPath();let m=t+_*p;i.moveTo(m,f+h*.18),i.lineTo(m+p/2,f+h*.5),i.lineTo(m+p,f+h*.18),i.fill(),i.beginPath(),i.moveTo(m,f+h*.82),i.lineTo(m+p/2,f+h*.5),i.lineTo(m+p,f+h*.82),i.fill(),_%4===1&&ie(i,m+p*.3,f+h*.42,p*.4,h*.16,a)}}else{let p=h/5;for(let _=0;_*p*2<n;_++){let m=t+_*p*2;for(let g=0;g<3;g++)ie(i,m+g*p*.5,f+h-(g+1)*p*1.4,p*(2-g),p*1.4,o)}}}i.restore()}function za(i,t,e,n,s,r,a=.35){i.save(),i.strokeStyle=r,i.lineWidth=a;let o=4,l=n*.62,c=s*.7/o,h=t+n*.04,u=e+s*.82;for(let d=0;d<=o;d++)i.beginPath(),i.moveTo(h,u-d*c),i.lineTo(h+l,u-d*c),i.stroke();i.strokeRect(h,u-o*c,l,o*c);for(let d=0;d<o;d++)for(let p=0;p<6;p++)i.strokeRect(h+l*(.06+p*.155),u-(d+.75)*c,l*.09,c*.5);i.beginPath(),i.moveTo(t,u),i.lineTo(t+n,u),i.stroke();let f=t+n*.8;i.beginPath(),i.moveTo(f,u),i.lineTo(f,e+s*.05),i.moveTo(f-n*.35,e+s*.12),i.lineTo(f+n*.1,e+s*.12),i.moveTo(f,e+s*.05),i.lineTo(f-n*.3,e+s*.12),i.moveTo(f-n*.2,e+s*.12),i.lineTo(f-n*.2,e+s*.3),i.stroke();for(let d=0;d<6;d++){let p=h+l*(d/5);i.beginPath(),i.arc(p,u+s*.08,s*.035,0,6.3),i.stroke()}i.restore()}function em(i,t,e,n,s,r,a){let o=["\u0627\u0644\u0623\u062D\u062F","\u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062E\u0645\u064A\u0633","\u0627\u0644\u062C\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062A"],l=n/7,c=s/6;o.forEach((f,d)=>vt(i,f,t+n-(d+.5)*l,e+c*.5,c*.38,d>4?a:r)),i.strokeStyle=r,i.globalAlpha=.25,i.lineWidth=.25;for(let f=1;f<=6;f++)i.beginPath(),i.moveTo(t,e+f*c),i.lineTo(t+n,e+f*c),i.stroke();i.globalAlpha=1;let h=1,u=5;for(let f=1;f<6;f++)for(let d=0;d<7;d++){let p=(f-1)*7+d-u+1;p>=1&&p<=31&&vt(i,String(p),t+n-(d+.5)*l,e+(f+.55)*c,c*.4,d>4?a:r,{latin:!0})}}function gu(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.strokeStyle=r,i.fillStyle=r,i.lineWidth=.14,i.lineCap="round",i.lineJoin="round";let a=(...o)=>{i.beginPath(),o.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.stroke()};if(t==="camel"&&(i.beginPath(),i.ellipse(0,0,.55,.28,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(-.05,-.25,.22,.18,0,0,6.3),i.fill(),a([.5,-.05],[.75,-.55],[.95,-.55]),a([-.35,.2],[-.38,.75]),a([-.15,.2],[-.14,.75]),a([.2,.2],[.2,.75]),a([.4,.2],[.44,.75])),t==="ibex"&&(i.beginPath(),i.ellipse(0,0,.5,.2,0,0,6.3),i.fill(),a([.45,-.05],[.6,-.4]),i.beginPath(),i.arc(.35,-.55,.4,-.2,1.4),i.stroke(),a([-.3,.15],[-.32,.7]),a([-.1,.15],[-.1,.7]),a([.15,.15],[.18,.7]),a([.35,.15],[.38,.7])),t==="archer"&&(i.beginPath(),i.arc(0,-.75,.12,0,6.3),i.fill(),a([0,-.6],[0,.1],[-.25,.7]),a([0,.1],[.25,.7]),a([0,-.4],[.45,-.4]),i.beginPath(),i.arc(.35,-.4,.35,-1.2,1.2),i.stroke()),t==="palm"){a([0,.8],[0,-.5]);for(let o of[-2.6,-2.1,-1.6,-1.1,-.6])i.beginPath(),i.moveTo(0,-.5),i.quadraticCurveTo(Math.cos(o)*.4,-.5+Math.sin(o)*.4,Math.cos(o)*.7,-.3+Math.sin(o)*.35),i.stroke()}i.restore()}var rt=(i,t={})=>new Nn(Object.assign({color:i,roughness:.62,metalness:0},t)),is=(i,t={})=>new Nn(Object.assign({map:i,roughness:.6,metalness:0,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},t)),On=()=>rt("#c9a24e",{roughness:.28,metalness:.9}),ss=()=>rt("#c9ccd2",{roughness:.25,metalness:.9});function Ot(i,t,e,n,s,r=3){return new Pt(new Al(i,t,e,r,Math.min(n,i/2-.01,t/2-.01,e/2-.01)),s)}function Nt(i,t,e,n){return new Pt(new Qn(i,t,e),n)}function Ut(i,t,e,n,s=48,r=!1){return new Pt(new Pr(i,t,e,s,1,r,-Math.PI,Math.PI*2),n)}function Ht(i,t,e,n="top",s={}){let r=new Pt(new wn(i,t),is(e,s));return n==="top"&&(r.rotation.x=-Math.PI/2),n==="bottom"&&(r.rotation.x=Math.PI/2),n==="back"&&(r.rotation.y=Math.PI),n==="left"&&(r.rotation.y=-Math.PI/2),n==="right"&&(r.rotation.y=Math.PI/2),r}function _u(i,t,e,n=0,s={}){let r=new Pt(new Pr(i,i,t,64,1,!0,-Math.PI,Math.PI*2),is(e,Object.assign({side:fi},s)));return r.position.y=n+t/2,r}var Et=(...i)=>{let t=new Xt;return i.forEach(e=>e&&t.add(e)),t},L=(i,t=0,e=0,n=0,s=0,r=0,a=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,a),i);function ae(i,t,e,n){let s=new Qe().setFromObject(i);return i.position.x+=t-(s.min.x+s.max.x)/2,i.position.y+=e-s.min.y,i.position.z+=n-(s.min.z+s.max.z)/2,i}function Bs(i,t,e,n={}){let s=rt(n.cover||"#555",{roughness:n.rough??.7}),r=Et(L(Ot(i,e,t,1.6,s),0,e/2,0));if(r.add(L(Nt(i-4,e-3,t-3,rt(n.pages||"#f6f1e6",{roughness:.9})),-1.2,e/2,0)),n.art&&r.add(L(Ht(i-.4,t-.4,At(i,t,n.art,5)),0,e+.05,0,-Math.PI/2)),n.elastic){let a=rt(n.elastic,{roughness:.5});r.add(L(Nt(5,e+1.2,t+1.2,a),n.elasticX??i/2-14,e/2,0))}return n.spine&&r.add(L(Nt(n.spineW||12,e+.4,t+.4,rt(n.spine,{roughness:.6})),(n.spineSide||-1)*(i/2-(n.spineW||12)/2+.1),e/2,0)),r}function zs(i,t,e,n={}){let s=new Xt,r=rt(e,{roughness:n.rough??.35,metalness:n.metal??.2}),a=n.accent==="steel"?ss():On(),o=i*.62;return s.add(L(Ut(t,t,o,r),-i*.08,0,0,0,0,Math.PI/2)),s.add(L(Ut(t*.98,t*.98,i*.26,n.cap?rt(n.cap,{roughness:.35,metalness:.2}):r),i*.36,0,0,0,0,Math.PI/2)),s.add(L(Ut(t*1.03,t*1.03,i*.025,a),i*.22,0,0,0,0,Math.PI/2)),s.add(L(new Pt(new Aa(t*.95,i*.12,32),a),-i*.45,0,0,0,0,Math.PI/2)),s.add(L(Nt(i*.3,t*.35,t*.55,a),i*.3,t*1.1,0)),n.print&&s.add(L(_u(t+.06,o*.8,At(o*.8,2*Math.PI*t,n.print,8,!0)),-i*.08,0,0,0,0,Math.PI/2)),s.position.y=t,Et(s)}function Cl(i,t,e,n={}){let s=rt(e,{roughness:n.rough??.35}),r=Et(L(Ut(i,i*.96,t,s,64,!0),0,t/2,0),L(Ut(i-3,i-3.4,t-4,rt(n.inner||e,{roughness:.3,side:Fe}),64,!0),0,t/2+2,0),L(Ut(i-3.4,i-3.4,1,rt(n.inner||e)),0,4,0),L(Ut(i*.96,i*.96,2,s),0,1,0),L(new Pt(new xn(i-1.5,1.5,12,64),s),0,t,0,Math.PI/2));return n.handle!==!1&&r.add(L(new Pt(new xn(t*.27,4.2,16,40,Math.PI*1.15),s),i+t*.12,t*.52,0,0,0,-Math.PI*.575)),n.band&&r.add(L(Ut(i+.3,i*.96+.3,n.band[1],rt(n.band[0],{roughness:.4}),64,!0),0,n.band[1]/2,0)),n.print&&r.add(_u(i+.45,t*(n.ph||.9),At(2*Math.PI*i,t*(n.ph||.9),n.print,6,!0),n.py||0)),r}function Mb(i,t,e=0){let n=L(Ut(.6,.6,6,rt("#222")),i,t+3,e),s=new Pt(new di(2.2,16,12),new Tn({color:"#ffc46b"}));return s.scale.set(1,2.4,1),s.position.set(i,t+10,e),Et(n,s)}function xu(i=19,t=16){let e=Et(L(Ut(i,i,t,ss(),48,!0),0,t/2,0),L(Ut(i-.6,i-.6,t-2,rt("#f4ede0",{roughness:.85})),0,(t-2)/2,0));return e.add(Mb(0,t-4)),e}function Pl(i,t,e,n,s){return Et(L(Ot(i,e,t,.6,rt(n,{roughness:.8})),0,e/2,0),s&&L(Ht(i-.2,t-.2,At(i,t,s,6)),0,e+.05,0,-Math.PI/2))}function nm(i,t,e,n,s){let r=Et(L(Ot(i,e,t-16,1.4,rt(n,{roughness:.45,metalness:.15})),0,e/2,0));for(let a of[-1,1])r.add(L(Nt(i,e*.3,8,rt(n,{roughness:.5,metalness:.15})),0,e*.5,a*(t/2-4)));return s&&r.add(L(Ht(i-.5,t-.5,At(i,t,s,7)),0,e+.06,0,-Math.PI/2)),r}function im(i,t,e,n){let s=Et(L(Ot(i,i,t,i*.14,rt(e,{roughness:.5})),0,i/2,0));return s.add(L(Ht(i*.8,i*.8,At(i*.8,i*.8,n,8)),0,i/2,t/2+.1,0)),s.add(L(Nt(i*.82,i*.82,.4,rt("#ffffff",{transparent:!0,opacity:.15,roughness:.05})),0,i/2,t/2+1)),s}function vu(i,t,e,n={}){ce(i,t,e,n.bg||"#faf7f1");let s=t/2,r=e/2,a=t*.42;for(let l=0;l<60;l++){let c=l/60*Math.PI*2;i.fillStyle=l%5?"#9a8f84":n.tick||"#c05a2b";let h=l%5?a*.95:a*.88;i.save(),i.translate(s+Math.sin(c)*a*.93,r-Math.cos(c)*a*.93),i.rotate(c),i.fillRect(-.25,-(a-h)/2,l%5?.5:.9,a-h),i.restore()}(n.nums||["\u0661\u0662","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669","\u0661\u0660","\u0661\u0661"]).forEach((l,c)=>{let h=c/12*Math.PI*2;vt(i,l,s+Math.sin(h)*a*.7,r-Math.cos(h)*a*.7,a*.17,n.num||"#3b2366",{latin:!!n.roman,w:n.roman?"600":""})}),Gt(i,s,r-a*.38,a*.2,n.num||"#3b2366",["icon","arabic"]),i.strokeStyle=n.hand||"#5b3596",i.lineCap="round",i.lineWidth=a*.05,i.beginPath(),i.moveTo(s,r),i.lineTo(s+a*.42,r+a*.18),i.stroke(),i.lineWidth=a*.035,i.beginPath(),i.moveTo(s,r),i.lineTo(s-a*.5,r-a*.55),i.stroke(),i.fillStyle="#c9a24e",i.beginPath(),i.arc(s,r,a*.05,0,6.3),i.fill()}function yu(i,t,e,n){let s=new Xt,r=.32,a=t/Math.cos(r),o=rt(e,{roughness:.8}),l=L(Nt(i,a,1.6,o),0,t/2,Math.sin(r)*a/2,r),c=L(Nt(i,a,1.6,o),0,t/2,-Math.sin(r)*a/2,-r),h=L(Ht(i-4,a-8,At(i-4,a-8,n,5)),0,t/2-3,Math.sin(r)*a/2+1,r);s.add(l,c,h,L(Nt(i,1.6,2*Math.sin(r)*a,o),0,.8,0));let u=On();for(let f=0;f<Math.floor(i/9);f++)s.add(L(new Pt(new xn(3,.5,6,16),u),-i/2+6+f*9,t+1,0,0,Math.PI/2));return s}function sm(i,t,e,n={}){let s=Et(L(Ut(i,i*.82,t,rt(e,{roughness:.45}),48,!0),0,t/2,0),L(Ut(i*.82,i*.82,2,rt(e)),0,1,0),L(Ut(i-2,i-2,2,rt("#7b5a3e",{roughness:1})),0,t-6,0)),r=rt(n.leaf||"#7fa784",{roughness:.55}),a=rt(n.tip||"#c98a9a",{roughness:.55});for(let o=0;o<3;o++)for(let l=0;l<7+o*2;l++){let c=l/(7+o*2)*Math.PI*2+o*.4,h=(3-o)*i*.22,u=i*(.55-o*.12),f=new Pt(new Aa(u*.38,u,8),o===0?a:r);f.scale.z=.45,f.position.set(Math.cos(c)*h,t+u*.25+o*4,Math.sin(c)*h),f.lookAt(Math.cos(c)*h*3,t+u*1.2+o*10,Math.sin(c)*h*3),f.rotateX(Math.PI/2),s.add(f)}for(let o=0;o<26;o++)s.add(L(new Pt(new di(2,6,5),rt(o%3?"#e9e2d2":"#c7b7a0")),(Math.random()-.5)*i*1.5,t-5,(Math.random()-.5)*i*1.5));return n.print&&s.add(_u(i*.91+.4,t*.7,At(2*Math.PI*i*.91,t*.7,n.print,6,!0),t*.12)),s}function rm(i,t,e,n=4){let s=new Xt;for(let r=0;r<n;r++)s.add(L(new Pt(new xn(i-r*.6,t,10,48),rt(e,{roughness:.7})),r*.5,t+r*.3,0,Math.PI/2));return s}function rs(i,t,e,n,s,r,a={}){let o=new Xt,l=a.outerMat||rt(s,{roughness:a.rough??.7}),c=rt(r,{roughness:.85});o.add(L(Nt(i,n,t,l),0,n/2,0)),o.add(L(Nt(i,e,n,l),0,e/2,t/2-n/2),L(Nt(i,e,n,l),0,e/2,-t/2+n/2)),o.add(L(Nt(n,e,t-2*n,l),i/2-n/2,e/2,0),L(Nt(n,e,t-2*n,l),-i/2+n/2,e/2,0));let h=L(Nt(i-2*n-.4,.6,t-2*n-.4,c),0,n+.3,0);o.add(h);for(let[u,f,d,p,_]of[["front","front",[0,e/2,t/2+.05],i,e],["back","back",[0,e/2,-t/2-.05],i,e],["right","right",[i/2+.05,e/2,0],t,e],["left","left",[-i/2-.05,e/2,0],t,e]])a[u]&&o.add(L(Ht(p,_,At(p,_,a[u],a.ppm||4)),...d,0,f==="back"?Math.PI:f==="right"?Math.PI/2:f==="left"?-Math.PI/2:0));if(a.insert&&o.add(L(Nt(i-2*n-.4,a.insert[0],t-2*n-.4,rt(a.insert[1],{roughness:.95})),0,a.insert[0]/2+n,0)),a.innerWalls)for(let[u,f,d,p]of[["f",[0,e/2+n/2,t/2-n-.05],Math.PI,i-2*n],["b",[0,e/2+n/2,-t/2+n+.05],0,i-2*n],["l",[-i/2+n+.05,e/2+n/2,0],Math.PI/2,t-2*n],["r",[i/2-n-.05,e/2+n/2,0],-Math.PI/2,t-2*n]])o.add(L(new Pt(new wn(p,e-n),c),...f,0,d));return o}var Li=(i,t,e)=>new P(i,t,e),Xa=(i,t,e,n)=>(i.quaternion.setFromRotationMatrix(new Re().makeBasis(Li(...t),Li(...e),Li(...n))),i),Tu=(i,t,e,n)=>{let s=new Xt;return s.position.copy(t),i.position.sub(t),s.add(i),s.rotateOnAxis(e,n),s};var bb="#5b3596",Ul="#3b2366",He="#1f2f5e",ii="#7b3fc4",Vm=i=>(i.rotation.x=-Math.PI/2,Et(i));function am(){return Bs(150,215,18,{cover:"#2f1d58",elastic:"#2a1650",elasticX:58,art:(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#24154f"),n.addColorStop(.42,"#5a3584"),n.addColorStop(.6,"#c27a4a"),n.addColorStop(.62,"#e4b47e"),n.addColorStop(1,"#f0d3a8"),i.fillStyle=n,i.fillRect(0,0,t,e),Ze(i,t,e*.45,"#fff",260,.5,.6),i.fillStyle="#f5ead8",i.beginPath(),i.arc(t*.62,e*.4,7,0,7),i.fill(),i.fillStyle="#a5552f",i.beginPath(),i.moveTo(8,e*.62),i.bezierCurveTo(10,e*.43,40,e*.4,62,e*.47),i.lineTo(66,e*.62),i.closePath(),i.fill(),i.fillStyle="#5a3584",i.beginPath(),i.ellipse(36,e*.58,10,9,0,Math.PI,0),i.fill(),i.fillStyle="#b5633a",i.beginPath(),i.moveTo(78,e*.62),i.lineTo(80,e*.45),i.quadraticCurveTo(105,e*.38,132,e*.46),i.lineTo(136,e*.62),i.fill(),ie(i,92,e*.49,30,e*.13,"#c97a4c"),ie(i,103,e*.55,8,e*.07,"#6d3a24");for(let s=0;s<5;s++)ie(i,92+s*6,e*.475,4,3,"#c97a4c");ie(i,0,e*.62,t,e*.38,"#e9c79b"),i.fillStyle="#d9b07e",i.beginPath(),i.moveTo(0,e*.7),i.quadraticCurveTo(t*.5,e*.64,t,e*.72),i.lineTo(t,e),i.lineTo(0,e),i.fill(),Gt(i,t*.46,34,24,"#f6efe6"),ie(i,t*.38,52,20,.5,"#f6efe6"),vt(i,"ALULA  \xB7  HEGRA",t*.46,e-16,5,"#6d4a37",{latin:!0,ls:1.2})}})}function om(){return Vm(im(110,36,"#f4f0e8",(i,t,e)=>vu(i,t,e,{num:Ul,tick:"#c46a2f",hand:bb})))}function lm(){let i=new Xt,t=43,e=31,n=98,s=rt("#f4f2ee",{roughness:.32});i.add(L(Ut(t,e,n,s,64,!0),0,n/2,0),L(Ut(e,e,2,s),0,1,0)),i.add(L(Ut(t+2,t+1.4,7,s,64),0,n+2.5,0),L(Ut(t-3,t-11,7,rt("#ecebe8",{roughness:.35}),64),0,n+9,0)),i.add(L(Ot(14,3,7,2,rt("#d9d6d0")),0,n+12.4,-t+15));let r=At(2*Math.PI*38,40,(a,o,l)=>{ce(a,o,l,"#b85f37"),Ze(a,o,l,"#000",900,.5,.08),a.strokeStyle="#f0dcc4",a.lineWidth=.7;for(let c of[4,l-4]){a.beginPath();for(let h=0;h<=o;h+=5)a.lineTo(h,c+(h/5%2?1.6:-1.6));a.stroke()}["ibex","camel","archer","palm"].forEach((c,h)=>{gu(a,c,20+h*o/4,l/2,13,"#f6e6d3"),vt(a,h%2?"ALULA":"\u0627\u0644\u0639\u064F\u0644\u0627",20+h*o/4+o/8,l/2+1,7.5,"#f6e6d3",h%2?{latin:!0}:{})})},6);return i.add(L(Ut(41.6,37.2,42,is(r,{roughness:.8}),64,!0),0,56,0)),i}function cm(){let i=zs(140,5,"#c9a24e",{rough:.28,metal:.9,print:(e,n,s)=>Gt(e,n-16,s*.5,4.2,"#5a3d14",["arabic"])}),t=rt("#8a5a36",{roughness:.7,map:At(2*Math.PI*5,26,(e,n,s)=>{ce(e,n,s,"#8a5a36"),Ur(e,n,s,"#4a2a14",20,.25);for(let r=0;r<4;r++)vt(e,r%2?"\u16B7":"\u2715",4+r*8,s/2,4,"#3b2414",{latin:!0})},10)});return i.add(L(Ut(5.15,5.15,26,t),-42,5,0,0,0,Math.PI/2)),i}function hm(i){let s=new Xt,r=i;s.add(L(Nt(150,8,250,rt(Ul,{roughness:.75})),-r*150/2,8/2,0));let a=At(250,150,(l,c,h)=>{ce(l,c,h,"#c8893f"),Ze(l,c,h,"#5a2d0c",600,.5,.1),l.strokeStyle="#f7e6cc",l.lineWidth=.5;for(let u of[7,h-7]){l.beginPath();for(let f=6;f<=c-6;f+=4)l.lineTo(f,u+(f/4%2?1:-1));l.stroke()}if(r<0)Gt(l,c/2,30,20,"#fbf0e2"),vt(l,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643",c/2,62,13,"#fbf0e2"),ei(l,["\u0641\u064A \u062A\u062C\u0631\u0628\u0629 \u0625\u0647\u062F\u0627\u0621 \u0645\u0633\u062A\u0648\u062D\u0627\u0629","\u0645\u0646 \u0627\u0644\u0639\u064F\u0644\u0627"],c/2,78,6,"#fbf0e2"),ie(l,c/2-15,96,30,.4,"#fbf0e2"),vt(l,"\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0646\u0628\u0637\u064A\u0629",c/2,108,7.5,"#fbf0e2"),vt(l,"NABATAEAN NUMERALS",c/2,116,3.6,"#fbf0e2",{latin:!0,ls:.6}),["\u05DF","\u0254","X","|","\u1614","\u2144","\u13C6","IX"].forEach((u,f)=>{vt(l,u,c/2+45-f%4*30,128+Math.floor(f/4)*12,6,"#fbf0e2",{latin:!0})});else{vt(l,"\u0627\u0644\u062F\u0627\u062F\u0627\u0646\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",c/2,26,11,"#fbf0e2"),vt(l,"DADANITIC TO ARABIC LETTER GUIDE",c/2,36,3.6,"#fbf0e2",{latin:!0,ls:.5});let u=["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0644","\u0645","\u0646"],f=["\u10C4","H","\u10A8","\u1455","\u13AC","\u0393","\u15F0","\u144E"];u.forEach((d,p)=>{let _=p<4?c/2+40:c/2-40,m=54+p%4*22;vt(l,d,_+14,m,8,"#fbf0e2"),vt(l,f[p],_-14,m,8,"#fbf0e2",{latin:!0}),l.globalAlpha=.4,ie(l,_-26,m+9,52,.3,"#fbf0e2"),l.globalAlpha=1})}},5),o=new Pt(new wn(250,150),is(a));return o.position.set(-r*150/2,-.06,0),Xa(o,r<0?[0,0,-1]:[0,0,1],[-r,0,0],[0,-1,0]),s.add(o),s}function Sb(){let n={nb:am,pen:cm,clock:om,cup:lm},s=()=>rs(300,250,110,8,Ul,"#e5d1ad",{insert:[86,"#e2cda7"],rough:.75}),r=()=>{let l=new Xt;return l.add(ae(am(),-62,92,0),ae(L(cm(),0,0,0,0,Math.PI/2),28,94,0),ae(om(),88,94,-58),ae(lm(),88,8,62)),l},a=l=>{let c=hm(-1),h=hm(1);return c.position.set(-300/2,110,0),h.position.set(300/2,110,0),l&&(c.rotation.z=An.degToRad(100),h.rotation.z=An.degToRad(-100)),Et(c,h)},o=()=>{let l=Et(L(Ot(110,3,52,4,On()),0,1.5,0),L(Ht(104,46,At(104,46,(c,h,u)=>Gt(c,h/2,u/2,34,Ul),5,!0)),0,3.1,0,-Math.PI/2));return l.position.y=118,l};return{full:()=>Et(s(),r(),a(!0)),box:()=>Et(s(),a(!1),o()),...n}}var pi="#18234a",Di="#0b1230",ks="#34477c";function bu(i,t,e,n,s,r){let a=Math.floor((e-t)/(s*1.6));for(let o=0;o<a;o++){let l=t+(o+.5)*(e-t)/a;if(o%2)i.strokeStyle=r,i.lineWidth=.5,i.beginPath(),i.moveTo(l,n-s/2),i.lineTo(l+s/2,n),i.lineTo(l,n+s/2),i.lineTo(l-s/2,n),i.closePath(),i.stroke(),i.fillStyle=r,i.fillRect(l-.8,n-.8,1.6,1.6);else{i.strokeStyle=r,i.lineWidth=.4,i.beginPath(),i.moveTo(l,n+s/2),i.lineTo(l,n-s/2);for(let c=0;c<3;c++)i.moveTo(l,n+s/4-c*s/4),i.lineTo(l+s/5,n-c*s/4),i.moveTo(l,n+s/4-c*s/4),i.lineTo(l-s/5,n-c*s/4);i.stroke()}}i.fillStyle=r;for(let o=t;o<e;o+=4)i.beginPath(),i.moveTo(o,n+s*.75),i.lineTo(o+2,n+s*.75+2.5),i.lineTo(o+4,n+s*.75),i.fill()}function um(){return Bs(150,215,18,{cover:pi,elastic:"#3a5aa8",elasticX:58,art:(i,t,e)=>{ce(i,t,e,pi),Ze(i,t,e,"#000",900,.5,.06),ni(i,3,3,t-6,e-6,ks),Gt(i,t*.45,56,26,Di),bu(i,12,t-24,e-40,9,Di)}})}function fm(){return Et(L(Ot(64,9,98,7,rt(pi,{roughness:.7})),0,4.5,0),L(Ht(62,96,At(62,96,(t,e,n)=>{ni(t,2.5,2.5,e-5,n-5,ks),Gt(t,e/2,n*.55,20,Di),t.fillStyle="rgba(8,14,36,.45)",t.beginPath(),t.arc(e/2,0,12,0,Math.PI),t.fill()},6,!0)),0,9.1,0,-Math.PI/2))}function Eb(i=!0){let t=rt(pi,{roughness:.7}),e=rt(Di,{roughness:.75}),n=new Xt,s=An.degToRad(70),r=Et(L(Ot(64,2.2,98,7,t),0,1.1,-49),L(Nt(16,.4,56,e),0,2.3,-40));n.add(r);let a=new Xt;a.add(L(Ot(64,98,7,7,t),0,49,-3.5)),a.add(L(Nt(46,14,.6,rt("#f4f1ee")),0,93,-7.2)),a.add(L(new Pt(new xn(22,1.4,8,48),rt("#d9d4e3",{metalness:.5,roughness:.3})),0,49,.1)),a.add(L(Ht(40,18,At(40,18,(f,d,p)=>Gt(f,d/2,p/2,14,Di),8,!0)),0,82,.2,0,0,0)),a.rotation.x=-(Math.PI/2-s),n.add(a);let o=new P(0,55*Math.sin(s),-55*Math.cos(s)-7*Math.sin(s)),l=new P(0,2.4,-62),c=o.distanceTo(l),h=o.clone().add(l).multiplyScalar(.5),u=Nt(14,c,2,e);if(u.position.copy(h),u.rotation.x=Math.atan2(o.z-l.z,o.y-l.y),n.add(u),i){let f=Et(L(Ot(150,72,8,10,rt("#1d1d22",{roughness:.3})),0,0,4),L(Ot(142,64,.4,8,new Tn({color:"#2c2f45"})),0,0,8.1));f.position.set(0,49*Math.sin(s)+.1,49*Math.cos(s)*-1+.3),f.rotation.x=a.rotation.x,f.position.y+=0,n.add(f),f.position.set(0,49*Math.sin(s),-49*Math.cos(s)),f.translateZ(.2)}return n}function dm(){return Et(L(Ot(66,4,92,4,rt(pi,{roughness:.7})),0,2,0),L(Ht(66,92,At(66,92,(i,t,e)=>{ni(i,2,2,t-4,e-4,ks),ie(i,9,22,t-18,e-32,"#c9d3ea",3),Fa(i,9,22,t-18,e-32,ks,.5,3),ie(i,t/2-9,4,18,11,Di,2)},6,!0)),0,4.1,0,-Math.PI/2),L(Ut(2.2,2.2,1.6,ss()),0,5,-36))}function pm(){return Et(L(Ot(34,4,82,4,rt("#2a3c70",{roughness:.7})),0,2,10),L(Ht(34,82,At(34,82,(i,t,e)=>{ni(i,2,2,t-4,e-4,ks),i.strokeStyle="#e9d9b8",i.lineWidth=1;for(let n of[14,9,4])i.beginPath(),i.moveTo(t/2,e*.6-n),i.lineTo(t/2+n,e*.6),i.lineTo(t/2,e*.6+n),i.lineTo(t/2-n,e*.6),i.closePath(),i.stroke()},6,!0)),0,4.1,10,-Math.PI/2),L(new Pt(new xn(13,1.6,10,40),ss()),0,3,-43,Math.PI/2),L(Ut(2.4,2.4,1.6,ss()),0,5,-22))}function mm(){let i=rt("#cfd2d8",{metalness:.95,roughness:.2});return Et(L(Ot(28,3.2,24,3,i),0,1.6,0),L(Ht(22,18,At(22,18,(t,e,n)=>Gt(t,e/2,n/2+.5,22,pi,["icon"]),10,!0)),0,3.3,0,-Math.PI/2),L(Ut(2.4,2.4,3,ss()),0,-1.5,0))}function Tb(){let i={nb:um,pen:()=>zs(140,4.5,"#c9cdd6",{accent:"steel",metal:.7,rough:.25}),stand:fm,standOpen:Eb,ch:dm,kc:pm,pin:mm},t=424,e=326,n=42,s=120,r=()=>rt(pi,{roughness:.66}),a=At(t,s,(f,d,p)=>{ce(f,d,p,pi),Ze(f,d,p,"#000",1600,.6,.06),ni(f,4,4,d-8,p-8,ks),bu(f,26,d-26,p*.42,26,"#5f74ad"),bu(f,26.4,d-25.6,p*.42+.4,26,Di),f.fillStyle="rgba(255,255,255,.05)",f.fillRect(0,0,d,1.2)},3),o=At(t,e,(f,d,p)=>{ce(f,d,p,pi),Ze(f,d,p,"#000",2600,.6,.06),ni(f,4,4,d-8,p-8,ks),Gt(f,d*.78,p*.8,40,Di)},3),l=()=>Et(L(Ot(t,3,s,10,r()),0,1.5,0),L(Ht(t,s,a),0,3.1,0,-Math.PI/2),L(Ut(9,9,1.4,rt("#2b3b6c",{roughness:.5})),0,-.4,s/2-18)),c=()=>Et(L(Ot(t,n,e,14,r()),0,n/2,0),L(Ht(t,e,o),0,n+.1,0,-Math.PI/2)),h=()=>rs(400,300,34,5,pi,Di,{insert:[30,"#1a2850"]}),u=()=>Et(ae(um(),-108,34,0),ae(L(i.pen(),0,0,0,0,Math.PI/2),-16,34,0),ae(fm(),55,34,-62),ae(dm(),55,34,70),ae(mm(),150,35,-95),ae(pm(),150,34,40));return{full:()=>{let d=c();d.position.set(0,0,-345);let p=L(Nt(t-18,n-10,2,rt("#060a1c",{roughness:.9})),0,n/2,-345-e/2-.6),_=l();return _.position.set(0,0,-345-e/2-s/2-2),_.rotation.y=Math.PI,Et(d,p,_,h(),u())},box:()=>{let f=l();return f.position.set(0,n,-e/2+s/2),Et(c(),f)},...i}}var wu={r:"#8e1b22",k:"#151515",w:"#efe8dc"};function Il(i){let t=[["\u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629","\u0642\u0647\u0648\u0629 3 \u0641\u064A 1","\u0667 \u062F\u064A\u0633\u0645\u0628\u0631 \u0625\u0644\u0649 \u0661\u0664 \u064A\u0646\u0627\u064A\u0631","#7c1c1f","#e5c27a","#f5e9da"],["\u0627\u0644\u0634\u0628\u0637","\u0643\u0631\u0643 \u0628\u0627\u0644\u062D\u0644\u064A\u0628","\u0661\u0665 \u064A\u0646\u0627\u064A\u0631 \u0625\u0644\u0649 \u0669 \u0641\u0628\u0631\u0627\u064A\u0631","#151515","#e5c27a","#f5e9da"],["\u0627\u0644\u0639\u0642\u0627\u0631\u0628","\u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629 \u0633\u0627\u062E\u0646\u0629","\u0645\u0646 \u0661\u0660 \u0641\u0628\u0631\u0627\u064A\u0631","#d39a1b","#1d1712","#1d1712"]][i];return nm(62,140,5,t[3],(e,n,s)=>{ce(e,n,s,t[3]),Ze(e,n,s,"#000",500,.5,.08);for(let r of[0,s-9])for(let a=0;a<n;a+=1.6)ie(e,a,r,.6,9,"rgba(0,0,0,.18)");Gt(e,n/2,22,13,t[4]),ie(e,n*.3,32,n*.4,.4,t[4]),vt(e,t[0],n/2,42,8.5,t[5]),vt(e,"\u2615",n/2,54,6,t[4],{latin:!0}),vt(e,t[1],n/2,63,5.2,t[4]),Ba(e,0,71,n,9,{r:"#efe8dc",k:"#151515",w:"#efe8dc"}),vt(e,t[2],n/2,90,4.4,t[5]),vt(e,"\u0645\u0648\u0633\u0645 \u0645\u0646 \u0645\u0648\u0627\u0633\u0645 \u0627\u0644\u0634\u062A\u0627\u0621",n/2,98,3.8,t[5]),ie(e,n/2-5,106,10,.5,t[4]),vt(e,"\u0662\u0660 \u062C\u0645",n/2,116,4,t[4])})}var ka=(i,t,e={})=>n=>{Ba(n,0,0,i,t,wu),e.plate&&(ie(n,i/2-34,t*.5-14,68,28,"#1d1715",2),Gt(n,i/2,t*.5,18,"#d9b25c"))};function gm(){let i=new Xt,t=rt("#f7f4ee",{roughness:.25});return i.add(L(Ut(40,33,58,t,64,!0),0,29,0),L(Ut(36,30,54,rt("#f3efe8",{side:Fe,roughness:.2}),64,!0),0,31,0),L(Ut(33,33,2,t),0,1,0),L(Ut(30,30,1,rt("#efe9df")),0,5,0)),i}function _m(){let i=new Xt,t=At(2*Math.PI*30,150,(n,s,r)=>{Ba(n,0,0,s,r,wu),Ze(n,s,r,"#fff",1500,.6,.12)},4);i.add(L(Ut(30,30,150,rt("#7a2020",{map:t,roughness:1}),48),0,30,0,0,0,Math.PI/2));let e=At(2*Math.PI*31,46,(n,s,r)=>{ce(n,s,r,"#1b1716"),Gt(n,s/2+s*.25,r/2,16,"#d9b25c")},6);return i.add(L(Ut(31.2,31.2,46,rt("#1b1716",{map:e,roughness:.6}),48,!0),0,30,0,Math.PI/2,0,Math.PI/2)),i}function wb(){let s=()=>rs(300,210,95,7,"#7a1a1f","#e7ddc8",{insert:[76,"#e8dfca"],front:ka(300,95,{plate:!0}),back:ka(300,95),left:ka(210,95),right:ka(210,95),ppm:5}),r=o=>{let l=new Xt;l.add(L(Ot(304,28,214,2,rt("#7a1a1f",{roughness:.9})),0,14,0)),l.add(L(Ht(304,214,At(304,214,ka(304,214,{plate:!0}),4)),0,28.06,0,-Math.PI/2));for(let h of[-1,1])l.add(L(Ht(304,28,At(304,28,(u,f,d)=>Ba(u,0,0,f,d,wu),4)),0,14,h*107.06,0,h<0?Math.PI:0));let c=new Pt(new wn(294,204),is(At(294,204,(h,u,f)=>{ce(h,u,f,"#f3ead9"),Ze(h,u,f,"#a08a6a",700,.5,.12);for(let d=0;d<u;d+=8)gu(h,d%16?"camel":"palm",d+4,6,3.6,"#1d1715");ie(h,u*.18,f*.62,u*.64,14,"#1d1715"),vt(h,"\u062B\u0644\u0627\u062B \u0645\u0648\u0627\u0633\u0645\u060C \u062B\u0644\u0627\u062B \u0645\u0634\u0631\u0648\u0628\u0627\u062A",u/2,f*.62+7,8,"#e0ba63"),ei(h,["\u0647\u0646\u0627 \u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629 \u0648\u0637\u0627\u0628 \u062C\u0648\u0647\u0627\u060C \u0648\u0627\u0644\u0634\u0628\u0637 \u062F\u0641\u0651\u0646\u0647\u0627\u060C \u0648\u0627\u0644\u0639\u0642\u0627\u0631\u0628 \u062D\u0644\u062A","\u0628\u0634\u0631\u0627\u0628\u0647\u0627... \u062B\u0644\u0627\u062B \u0646\u0643\u0647\u0627\u062A \u0644\u062B\u0644\u0627\u062B \u0644\u062D\u0638\u0627\u062A \u0645\u0646 \u0634\u062A\u0627\u0626\u0646\u0627 \u0627\u0644\u062C\u0645\u064A\u0644."],u/2,f*.74,4.6,"#2a2521"),Gt(h,u/2,f*.9,14,"#b48a3c")},4)));c.position.set(0,-.06,0),Xa(c,[1,0,0],[0,0,1],[0,-1,0]),l.add(c);for(let h=0;h<3;h++){let u=Il(h);u.rotation.x=Math.PI,u.position.set(-82+h*82,-.2,-38),l.add(u)}return l.position.set(0,95,0),o?Tu(l,Li(0,95,-107),Li(1,0,0),An.degToRad(-100)):l},a=()=>Et(ae(gm(),-78,46,8),ae(_m(),62,64,8));return{full:()=>Et(s(),a(),r(!0)),box:()=>Et(s(),r(!1)),s1:()=>Il(0),s2:()=>Il(1),s3:()=>Il(2),cup:gm,socks:_m}}var Or="#e8cfa6",Va="#ebb8bd",hn="#b3245c",Ga=(i,t)=>rt(Or,{map:At(i,t,(e,n,s)=>{ce(e,n,s,Or),Ur(e,n,s,"#a37a48",90,.18)},2),roughness:.65});function xm(){return sm(45,78,"#efe4d2",{print:(i,t,e)=>Gt(i,t/2,e*.5,20,hn)})}function vm(){let i=new Xt,t=rt(Va,{roughness:.45}),e=rt("#f6f3ef",{roughness:.35}),n=On(),s=L(Ot(34,5,52,3,t),0,2.5,0),r=L(Ot(34,5,46,3,t),0,15,3,-.18,0,0);i.add(s,r,L(Ut(4.5,4.5,34,e),0,12,-24,0,0,Math.PI/2));for(let c of[22,16,10])i.add(L(Nt(30,1.2,2,rt("#e7c3c9",{roughness:.8})),0,18.6+(c-10)*-.18,c));i.add(L(Nt(30,1.2,40,rt("#d8a2ab",{roughness:.95})),0,5.4,2));let a=L(Ot(30,58,22,8,e),0,51,-22);i.add(a),i.add(L(Ut(4.2,4.2,2,n),0,58,-10.8,Math.PI/2,0,0),L(Ot(9,3.5,2,1.5,rt("#3a3a3c")),0,24,-10.8)),i.add(L(Ht(24,18,At(24,18,(c,h,u)=>Gt(c,h/2,u/2,10,hn),10,!0)),0,40,-10.9,0,0,0));let o=new wa([new P(0,80,-22),new P(0,125,-26),new P(0,160,-6),new P(0,170,30)]);i.add(new Pt(new ml(o,48,3,12,!1),e));for(let c=0;c<18;c++){let h=o.getPoint(c/18);i.add(L(new Pt(new xn(3.1,.35,6,16),e),h.x,h.y,h.z,Math.PI/2,0,0))}let l=Et(L(Ut(18,18,9,t,48),0,0,0),L(Ut(15,15,.6,new Tn({color:"#fff3d6"}),48),0,-4.8,0),L(new Pt(new xn(18,.7,8,48),n),0,0,0,Math.PI/2,0,0));return l.position.set(0,168,42),l.rotation.x=.35,i.add(l),i}function ym(){return Cl(40,95,"#efb9bf",{inner:"#f3d0d3",print:(i,t,e)=>{Gt(i,t/2,e*.36,20,hn),i.strokeStyle="#c9a24e",i.lineWidth=1,i.beginPath();let n=e*.72,s=t/2-34;i.moveTo(s,n),i.lineTo(s+18,n),i.lineTo(s+22,n-8),i.lineTo(s+27,n+9),i.lineTo(s+31,n-3),i.lineTo(s+34,n),i.lineTo(s+44,n),i.stroke(),i.beginPath(),i.moveTo(s+52,n+4),i.bezierCurveTo(s+40,n-4,s+48,n-12,s+52,n-5),i.bezierCurveTo(s+56,n-12,s+64,n-4,s+52,n+4),i.stroke(),i.beginPath(),i.moveTo(s+60,n),i.lineTo(s+70,n),i.stroke()}})}function Mm(){let i=Bs(165,215,24,{cover:"#dcc8b2",rough:.95,art:(t,e,n)=>{ce(t,e,n,"#dccab4"),Ze(t,e,n,"#7d6650",3e3,.6,.12),t.strokeStyle="#c9a24e",t.lineWidth=1,t.beginPath(),t.moveTo(e/2,24),t.bezierCurveTo(e/2-10,16,e/2-6,10,e/2,15),t.bezierCurveTo(e/2+6,10,e/2+10,16,e/2,24),t.stroke(),vt(t,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",e/2,44,15,hn),vt(t,"\u0635\u0641\u062D\u0629 \u0644\u0643\u0644 \u064A\u0648\u0645... \u062E\u0637\u0648\u0629 \u0646\u062D\u0648 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",e/2,62,6,hn),Gt(t,e*.4,104,22,hn),ie(t,e*.56,120,52,56,"#f8f3ea",2),ie(t,e*.58,126,40,12,"#c03a6b"),ie(t,e*.58,141,40,12,"#efb9c4"),ie(t,e*.58,156,40,12,"#f3e6c3"),vt(t,"\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A",e*.58+46,148,3.6,hn,{rot:Math.PI/2})}});return["#c03a6b","#efb9c4","#f3e6c3"].forEach((t,e)=>i.add(L(Nt(8,1,12,rt(t)),85,23,-60+e*40))),i}function bm(){let i=Et(L(Ot(48,2,178,3,rt("#e7aab3",{roughness:.8})),0,1,0),L(Ht(46,176,At(46,176,(e,n,s)=>{vt(e,"\u062A\u0648\u0642\u0641 \u0647\u0646\u0627... \u0648\u062A\u0646\u0641\u0651\u0633",n/2,s*.45,8,hn,{rot:Math.PI/2}),Gt(e,n/2,s-22,10,hn)},6,!0)),0,2.1,0,-Math.PI/2)),t=new Xt;for(let e=0;e<26;e++){let n=e/26*Math.PI*2;t.add(L(Ut(.6,.6,52,rt("#d27b8c",{roughness:.9})),Math.cos(n)*3,0,Math.sin(n)*1.5-26,Math.PI/2))}return t.add(L(Ut(4,4,8,rt("#d27b8c")),0,0,0,Math.PI/2)),t.position.set(10,2,-98),t.rotation.y=.5,i.add(t),i}function Ab(){let s=()=>Ga(400,320),r=()=>{let c=new Xt,h=s();c.add(L(Nt(360,12,240,h),0,6,0),L(Nt(360,12,240,h),0,294,0),L(Nt(12,300,240,h),-174,150,0),L(Nt(12,300,240,h),174,150,0),L(Nt(360,300,12,h),0,150,-114)),c.add(L(Nt(336,14,228,h),0,158,6)),c.add(L(Ot(362,72,14,2,rt(Va,{roughness:.7})),0,264,120),L(Ht(360,70,At(360,70,(u,f,d)=>{Gt(u,f/2,d/2,34,hn),vt(u,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",f*.82,d/2,9,hn),vt(u,"HEALING KIT",f*.16,d/2,6.5,hn,{latin:!0,w:"600",ls:.8})},5,!0)),0,264,127.1));for(let u of[-1,1])c.add(L(Ht(240,300,At(240,300,(f,d,p)=>{ce(f,d,p,Or),Ur(f,d,p,"#a37a48",70,.18)},2)),u*180.06,150,0,0,u*Math.PI/2));return c},a=c=>{let h=new Xt,u=s();h.add(L(Nt(330,8,210,u),0,4,0),L(Nt(330,92,8,u),0,46,-101),L(Nt(8,92,210,u),-161,46,0),L(Nt(8,92,210,u),161,46,0)),h.add(L(Nt(336,118,10,u),0,59,110),L(Ht(336,118,At(336,118,(p,_,m)=>{Gt(p,_*.3,m*.55,26,hn),vt(p,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",_*.74,m*.55,11,hn),p.fillStyle="rgba(80,50,20,.35)",p.beginPath(),p.ellipse(_/2,0,20,12,0,0,Math.PI),p.fill()},4,!0)),0,59,115.1));let f=Et(L(Ot(78,10,196,6,rt("#e8b9c0",{roughness:.95})),0,5,0),L(Ot(66,4,184,6,rt("#d99aa4",{roughness:.98})),0,8.5,0)),d=vm();return d.rotation.set(-Math.PI/2,0,0),d.position.set(0,26,82),h.add(ae(Mm(),-70,8,0),ae(Et(f,d),92,8,0),ae(bm(),148,8,0)),h.position.set(0,16,c?110:0),h},o=(c,h)=>{let u=new Xt,f=180,d=228;return u.add(L(Nt(f,d,10,rt(Va,{roughness:.72})),-c*f/2,d/2,0)),u.add(L(Ht(f,d,At(f,d,(p,_,m)=>{ce(p,_,m,Va);let g=c<0?_:0;p.save(),p.beginPath(),p.moveTo(g+(c<0?-150:150),m-14),p.lineTo(g+(c<0?-150:150),120),p.arc(g,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),p.lineTo(g,m-14),p.closePath(),p.clip(),Rl(p,0,0,_,m,"#c98a92",5,.5),p.restore(),p.strokeStyle="#c9a24e",p.lineWidth=1,p.beginPath(),p.moveTo(g+(c<0?-150:150),m-14),p.lineTo(g+(c<0?-150:150),120),p.arc(g,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),p.stroke()},3)),-c*f/2,d/2,5.1)),u.add(L(Ht(f,d,At(f,d,(p,_,m)=>{ce(p,_,m,Or),Ur(p,_,m,"#a37a48",60,.18),ie(p,c<0?0:_-6,0,6,m,Va);let g=c<0?["\u0623\u0646\u062A \u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"]:["\u063A\u062F\u0627\u064B \u0623\u062C\u0645\u0644","\u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"];ei(p,g,_/2,56,17,hn),Gt(p,_/2,160,30,hn)},3)),-c*f/2,d/2,-5.1,0,Math.PI)),u.add(L(new Pt(new di(10,24,16),Ga(20,20)),-c*(f-22),d/2,14),L(Ut(4,4,8,Ga(8,8)),-c*(f-22),d/2,8,Math.PI/2,0,0)),u.position.set(c*360/2,12,126),h&&(u.rotation.y=An.degToRad(c<0?-115:115)),u},l=()=>Et(ae(xm(),-75,165,10),ae(ym(),75,165,10));return{full:()=>Et(r(),l(),a(!0),o(-1,!0),o(1,!0)),box:()=>Et(r(),o(-1,!1),o(1,!1)),pot:xm,light:vm,mug:ym,journal:Mm,bookmark:bm}}var Su="#ead5ad",Sm="#a9c2da";function Em(){let i=Et(L(Ot(172,4,94,2,rt("#a9c8e8",{roughness:.95})),0,2,0),L(Ht(172,94,At(172,94,(t,e,n)=>{ce(t,e,n,"#a9c8e8");for(let s=1;s<4;s++)ie(t,0,s*n/4-1,e,2,"rgba(40,80,130,.18)");for(let s of[5,e-5])for(let r=4;r<n;r+=3)ie(t,s-2,r,4,1,"rgba(255,255,255,.6)");Gt(t,e/2,n/2,30,ii)},5)),0,4.1,0,-Math.PI/2));for(let t of[-1,1]){let e=new Pt(new xn(34,1.3,8,40),rt("#ffffff"));e.scale.set(1,.55,1),e.rotation.x=Math.PI/2,e.position.set(t*58,4.6,0),i.add(e)}return i}function Tm(){return Et(L(Ot(52,24,104,10,rt("#f7f7f5",{roughness:.3})),0,12,0),L(Ot(40,20,18,4,rt("#9dbad6",{roughness:.4})),0,12,60),L(Ht(46,90,At(46,90,(i,t,e)=>{Gt(i,t/2,22,12,ii),vt(i,"\u0645\u0639\u0642\u0645 \u064A\u062F\u064A\u0646",t/2,46,7.5,He),vt(i,"HAND SANITIZER 70% \xB7 50 ml",t/2,58,3,He,{latin:!0})},7,!0)),0,24.1,-6,-Math.PI/2))}function wm(){return Bs(150,210,18,{cover:"#93b2cf",elastic:"#1f3a72",elasticX:52,rough:.9,art:(i,t,e)=>{ce(i,t,e,"#93b2cf"),Ze(i,t,e,"#2b4c70",2500,.6,.12),Gt(i,t*.45,40,26,"#f6f8fb"),vt(i,"\u064A\u0648\u0645\u064A\u0627\u062A \u0627\u0644\u062A\u0639\u0627\u0641\u064A",t*.45,104,13,"#f6f8fb"),vt(i,"WELLNESS JOURNAL",t*.45,118,4,"#f6f8fb",{latin:!0,ls:1})}})}function Nr(i){let t=[["\u0634\u0641\u0627\u0621","\u0639\u0627\u062C\u0644","#dfe2f3"],["\u0623\u0646\u062A","\u0623\u0642\u0648\u0649","#f3e4c4"],["\u063A\u062F\u0627\u064B","\u0623\u062C\u0645\u0644","#d4ece2"]][i];return Et(L(Ot(82,20,82,1.5,rt(t[2],{roughness:.9})),0,10,0),L(Ht(82,82,At(82,82,(e,n,s)=>{ei(e,[t[0],t[1]],n/2,20,15,He,1.05),Gt(e,n/2,66,12,ii)},6)),0,20.1,0,-Math.PI/2))}function Am(){return Pl(112,160,3,"#f6f0e4",(i,t,e)=>{ce(i,t,e,"#f6f0e4"),Fa(i,6,6,t-12,e-12,"#c9a24e",.7),vt(i,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643\u0645",t/2,30,13,He),ei(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0625\u0642\u0627\u0645\u0629 \u0645\u0631\u064A\u062D\u0629","\u0648\u0634\u0641\u0627\u0621\u064B \u0639\u0627\u062C\u0644\u0627\u064B \u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"],t/2,52,7,He),ei(i,["Wishing you a comfortable stay","and a speedy recovery"],t/2,82,3.6,He,1.5,{latin:!0}),Gt(i,t/2,138,22,ii)})}function Rm(){let i=Et(L(Ut(36,36,24,Ga(80,80),64),0,12,0));return i.add(L(xu(22,14),0,16,0)),i.add(L(Ut(10,10,3,rt("#c9ccd2",{metalness:.9,roughness:.25}),32),0,-1.4,0)),i}function Rb(){return Et(L(Ut(38.5,38.5,.3,rt("#6f8aa6",{roughness:1}),64),0,53.05,0),L(Ut(36.6,36.6,.3,rt("#56718e",{roughness:1}),64),0,53.2,0),L(Ut(10,10,3,rt("#c9ccd2",{metalness:.9,roughness:.25}),32),0,35.5,0))}function Ll(i,t,e){return rs(i,t,e,9,Su,Sm,{insert:[44,Sm],rough:.55})}function Cb(){let e=()=>{let o=new Xt;for(let l of[-140,140])for(let c of[-110,110])o.add(L(Ut(3.2,3.2,40,On()),l,66,c,Math.PI/2));return o},n=Rb();n.position.set(217,0,108);let s=()=>Et(ae(L(Em(),0,0,0,0,Math.PI/2,0),-217,53,-78),ae(L(Tm(),0,0,0),-217,53,92),ae(wm(),-40,53,-50),ae(L(zs(140,4.5,"#dcbf94",{rough:.6}),0,0,0,0,Math.PI/2),88,53,-50),ae(Nr(0),-88,53,118),ae(Nr(1),0,53,118),ae(Nr(2),88,53,118),ae(Am(),217,53,-60),n,ae(Rm(),217,37,108)),r=()=>{let o=Ll(150,360,70),l=Ll(268,360,70),c=Ll(150,360,70);return o.position.x=-217,c.position.x=217,l.add(L(Ht(268,70,At(268,70,(h,u,f)=>{vt(h,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",u/2,f*.45,11,He),vt(h,"WELCOME KIT",u/2,f*.7,4,He,{latin:!0,ls:1})},5,!0)),0,70/2,360/2+.1)),Et(o,l,c)};return{full:()=>Et(r(),e(),s()),box:()=>{let o=Et(Ll(268,360,70)),l=At(268,360,(h,u,f)=>{ce(h,u,f,Su),Rl(h,0,0,u,f,"#b9955e",3,.45),ie(h,u/2-1,0,2,f,"#a98552")},3);o.add(L(Nt(268,60,360,rt(Su,{roughness:.55})),0,100,0),L(Ht(268,360,l),0,70+60.1,0,-Math.PI/2));let c=rt("#a9c2da",{roughness:.95});o.add(L(Nt(272,2,110,c),0,131,0),L(Nt(2,130,110,c),135,65,0),L(Nt(2,130,110,c),-135,65,0)),o.add(L(Ht(268,110,At(268,110,(h,u,f)=>{Gt(h,u/2,f*.38,34,ii),vt(h,"\u0628\u0627\u0642\u0629 \u062A\u0631\u062D\u064A\u0628 - \u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644",u/2,f*.8,6.5,He)},5,!0)),0,70+62.1,0,-Math.PI/2)),o.add(L(Ht(268,130,At(268,130,(h,u,f)=>{vt(h,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",u/2,f*.55,11,He),vt(h,"WELCOME KIT",u/2,f*.7,4,He,{latin:!0,ls:1})},5,!0)),0,65,360/2+.1));for(let h of[-1,1])o.add(L(Ut(3.4,3.4,50,On()),h*135,70,60,0,0,Math.PI/2));return o},mask:Em,san:Tm,journal:wm,pen:()=>zs(140,4.5,"#dcbf94",{rough:.6}),pads:()=>Et(L(Nr(0),-90,0,0),Nr(1),L(Nr(2),90,0,0)),card:Am,candle:Rm}}var Wa="#a9c3de",Pb=(i,t)=>rt(Or,{map:At(i,t,(e,n,s)=>{ce(e,n,s,"#dcb57d"),Rl(e,0,0,n,s,"#8e6634",2.4,.5),Ur(e,n,s,"#8e6634",30,.12)},3),roughness:.6});function Ib(){return Cl(40,90,"#9fbbd8",{inner:"#b6cce3",print:(i,t,e)=>Gt(i,t/2,e*.5,24,ii)})}function Lb(){let i=Et(L(Ot(70,44,150,4,rt(Wa,{map:At(70,150,(t,e,n)=>{ce(t,e,n,Wa);for(let s=4;s<e;s+=5)for(let r=4;r<n;r+=5)t.fillStyle="rgba(30,50,90,.35)",t.beginPath(),t.arc(s,r,.8,0,7),t.fill()},5),roughness:.8})),0,22,0));for(let t of[-45,0,45])i.add(L(xu(20,16),0,40,t));return i}function Db(){let i=Et(L(Ot(110,10,160,4,Ga(110,160)),0,5,0));return[["\u0634\u0641\u0627\u0643","\u0627\u0644\u0644\u0647"],["\u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"],["\u0645\u0639\u0643","\u062F\u0627\u0626\u0645\u0627\u064B"],["\u062E\u0637\u0648\u0629","\u0628\u062E\u0637\u0648\u0629"],["\u0633\u062A\u0645\u0631","\u0628\u0633\u0644\u0627\u0645"],["\u0623\u064A\u0627\u0645","\u0623\u0641\u0636\u0644"]].forEach((e,n)=>{let s=n%2?26:-26,r=-50+Math.floor(n/2)*50;i.add(L(Ut(20,20,5,On()),s,12,r),L(Ht(36,36,At(36,36,(a,o,l)=>{a.fillStyle="#f3f3f6",a.beginPath(),a.arc(o/2,l/2,o/2,0,7),a.fill(),ei(a,e,o/2,13,7,n===2||n===4?ii:He,1.15)},10,!0)),s,14.7,r,-Math.PI/2))}),i}function Ub(){return Et(L(Ot(96,42,136,2,rt("#f7f7f9",{roughness:.9})),0,21,0),L(Ht(94,134,At(94,134,(i,t,e)=>{Gt(i,t/2,26,18,ii),ei(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645","\u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644"],t/2,58,10,He,1.25),vt(i,"Wishing you a speedy recovery",t/2,92,3.8,He,{latin:!0})},6)),0,42.1,0,-Math.PI/2))}function Nb(){let e=()=>{let o=Et(L(Ot(290,30,290,3,rt(Wa,{roughness:.75})),0,15,0));for(let l of[0,1,2,3])o.add(L(Ht(290,30,At(290,30,(c,h,u)=>vt(c,"Get Well Soon  \xB7  \u0634\u0641\u0627\u0643\u0645 \u0627\u0644\u0644\u0647 \u0648\u0639\u0627\u0641\u0627\u0643\u0645",h/2,u/2,9,He),5,!0)),Math.sin(l*Math.PI/2)*145.1,15,Math.cos(l*Math.PI/2)*145.1,0,l*Math.PI/2));return o},n=()=>{let o=rs(260,260,190,8,Or,"#e9dfcf",{outerMat:Pb(260,190)});return o.position.y=30,o},s=(o,l)=>{let c=l%2?64:-64,h=l<2?-64:64,u=new Xt;return u.add(L(Ot(122,178,122,2,rt(Wa,{roughness:.8})),0,89,0)),u.add(L(Ht(122,122,At(122,122,(f,d,p)=>{l===3&&Gt(f,d/2,p*.3,22,ii),l===2&&(f.fillStyle="#7fa1c6",f.beginPath(),f.arc(d/2,p*.45,30,0,7),f.fill(),Gt(f,d/2,p*.45,14,ii)),vt(f,o,d/2,l===3?p*.62:l===2?p*.84:p*.5,10,He)},5)),0,178.1,0,-Math.PI/2)),u.position.set(c,38,h),u},r=()=>Et(s("365 \u0628\u0637\u0627\u0642\u0629 \u0623\u0645\u0644",0),s("\u062C\u0631\u0639\u0629 \u0623\u0645\u0644",1),s("\u0643\u0648\u0628 \u062F\u0627\u0641\u0626",2),s("\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",3)),a=()=>Et(L(Ot(274,72,274,3,rt(Wa,{roughness:.7})),0,36,0),L(Ht(274,274,At(274,274,(l,c,h)=>{Gt(l,c/2,h*.38,56,ii),vt(l,"\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",c/2,h*.62,15,He),vt(l,"CARE KIT",c/2,h*.7,5,He,{latin:!0,ls:1})},4)),0,72.1,0,-Math.PI/2),L(Nt(20,26,2,rt("#e9eaee",{roughness:.5})),0,50,138));return{full:()=>{let o=a();return o.position.set(330,0,0),Et(e(),n(),r(),o)},box:()=>{let o=a();return o.position.y=190,Et(e(),n(),o)},mug:Ib,candles:Lb,pins:Db,cards:Ub}}var Dl="#3a3b3f",Mu="#b8a088";function Cm(){return Bs(150,215,20,{cover:"#5c5e62",elastic:"#1b1b1d",elasticX:-52,rough:.95,art:(i,t,e)=>{ce(i,t,e,"#5c5e62"),Ze(i,t,e,"#000",2500,.6,.15),i.strokeStyle="#8c8e93",i.lineWidth=.3;for(let n=0;n<7;n++)i.beginPath(),i.moveTo(28,20+n*6),i.lineTo(t-12,20+n*6),i.stroke();for(let n=0;n<8;n++)i.beginPath(),i.moveTo(28+n*15,20),i.lineTo(28+n*15,56),i.stroke();Gt(i,t*.58,112,26,"#c9893f"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639",t*.58,140,12,"#c9893f"),vt(i,"SITE JOURNAL",t*.58,152,4,"#c9893f",{latin:!0,ls:1})}})}var Nl=(i,t,e)=>{ce(i,t,e,"#f7f3ea"),vt(i,"01",16,14,11,"#c0582b",{latin:!0,w:"700"}),vt(i,"\u064A\u0646\u0627\u064A\u0631",t-22,14,11,"#c0582b"),vt(i,"JANUARY 2027",t/2,12,4,"#222",{latin:!0,w:"600"}),za(i,10,22,t*.7,e*.36,"#333"),Gt(i,t-28,38,9,"#222"),em(i,6,e*.58,t-12,e*.4,"#222","#c0582b")};function Ob(){return yu(200,140,"#2b2b2e",Nl)}function Pm(){return Cl(41,95,"#efebe3",{inner:"#f1ede6",print:(i,t,e)=>{Gt(i,t/2,16,14,"#c9a24e"),za(i,t/2-60,26,120,e*.55,He,.45),vt(i,"\u0645\u0634\u0631\u0648\u0639\u0646\u0627... \u0628\u062F\u0627\u064A\u062A\u0643\u0645",t/2+22,e-10,6.5,"#c0582b")}})}function Im(){return zs(142,4.6,"#151515",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function Lm(){let i=Et(rm(30,2.4,"#d8d0c4",4));i.add(L(Ot(70,4,22,3,rt("#56585c",{roughness:.8})),0,6,0),L(Ut(4,4,2,rt("#b9773f",{metalness:.8,roughness:.3})),10,8.5,0));for(let t of[-1,1])i.add(L(Ot(9,5,20,2,ss()),t*18,3,38));return i}var Fb=(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#1b2140"),n.addColorStop(.55,"#6d4a6a"),n.addColorStop(.75,"#d98a4c"),n.addColorStop(1,"#2a2122"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="#121214",ie(i,t*.2,e*.45,t*.42,e*.3,"#151517");for(let s=0;s<5;s++)for(let r=0;r<3;r++)ie(i,t*.22+s*t*.08,e*.48+r*e*.08,t*.05,e*.05,"#3a3a40");za(i,t*.5,e*.15,t*.45,e*.65,"#111",.6),ie(i,0,e*.76,t,e*.24,"#141416"),i.fillStyle="rgba(255,255,255,.85)",i.beginPath(),i.arc(t/2,e*.48,9,0,7),i.fill(),i.fillStyle="#222",i.beginPath(),i.moveTo(t/2-3,e*.48-5),i.lineTo(t/2+5,e*.48),i.lineTo(t/2-3,e*.48+5),i.fill(),ie(i,12,e*.84,t-60,1,"#666"),ie(i,12,e*.84,(t-60)*.4,1,"#d8a84e"),vt(i,"00:40 / 02:40",t-24,e*.84,3.6,"#ddd",{latin:!0}),Gt(i,26,12,9,"#f2f2f2"),vt(i,"\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645 \u0641\u064A \u0645\u0634\u0631\u0648\u0639\u0646\u0627",t-34,11,5,"#e0b25c")};function Bb(){let s=()=>rs(420,330,90,10,Dl,Mu,{insert:[66,Mu],rough:.8,front:(l,c,h)=>{ce(l,c,h,Dl),Ze(l,c,h,"#000",1500,.6,.12),ni(l,4,4,c-8,h-8,"#b58a4e"),vt(l,"JAZAYEL GIFTING  \xB7  PROJECT REVEAL",c/2,h*.6,6,"#c9a24e",{latin:!0,ls:1.4})}}),r=()=>{let l=new Xt,c=Et(L(Ot(170,8,120,2,rt("#2b2b2e")),0,4,0),L(Ht(164,114,At(164,114,Nl,5)),0,8.1,0,-Math.PI/2));return l.add(ae(Cm(),-108,76,-22),ae(c,90,76,-70),ae(Im(),90,76,6),ae(Lm(),38,76,82),ae(L(Pm(),0,0,0,Math.PI/2,0,Math.PI),140,8,82)),l},a=l=>{let c=new Xt;c.add(L(Ot(422,42,332,4,rt(Dl,{roughness:.8})),0,21,0)),c.add(L(Ht(420,330,At(420,330,(p,_,m)=>{ce(p,_,m,Dl),Ze(p,_,m,"#000",4e3,.6,.12),ni(p,10,10,_-20,m-20,"#b58a4e"),Gt(p,_/2,m*.42,54,"#c9a24e"),ie(p,_/2-25,m*.58,50,.6,"#c9a24e"),vt(p,"WELCOME ABOARD",_/2,m*.66,6,"#c9a24e",{latin:!0,ls:1.5})},3)),0,42.06,0,-Math.PI/2));let h=new Xt,u=new Pt(new wn(400,310),is(At(400,310,(p,_,m)=>{ce(p,_,m,Mu),Ze(p,_,m,"#5d4630",3e3,.6,.12),ni(p,8,8,_-16,m-16,"#8d7357"),Gt(p,_/2,m*.74,40,"#a87b36"),vt(p,"\u0634\u0631\u0643\u0627\u0624\u0646\u0627 \u0641\u064A \u0627\u0644\u0628\u0646\u0627\u0621... \u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645",_/2,m*.9,11,"#a87b36")},3)));Xa(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=Et(L(Ot(186,8,122,4,rt("#0e0e10",{roughness:.2})),0,-4,0)),d=new Pt(new wn(150,84),new Tn({map:At(150,84,Fb,6)}));Xa(d,[1,0,0],[0,0,1],[0,-1,0]),d.position.set(0,-8.1,8),f.add(d);for(let p=0;p<5;p++)f.add(L(Ut(4,4,1,rt("#d8d8d8")),-40+p*20,-8.3,-46));f.position.z=-40,h.add(f);for(let p of[-1,1])h.add(L(Ut(20,20,4,On()),p*140,-2,-40),L(Ht(36,36,At(36,36,(_,m,g)=>{for(let v=3;v<17;v+=3)for(let x=0;x<6.28;x+=6/v)_.fillStyle="#4a3a20",_.beginPath(),_.arc(m/2+Math.cos(x)*v,g/2+Math.sin(x)*v,.7,0,7),_.fill()},8,!0)),p*140,-4.1,-40,Math.PI/2));return c.add(h),c.position.y=90,l?Tu(c,Li(0,90,-165),Li(1,0,0),An.degToRad(-98)):c},o=()=>Et(...[-1,1].map(l=>L(Ut(1.6,1.6,150,On()),l*206,145,-125,-.85)));return{full:()=>Et(s(),r(),a(!0),o()),box:()=>Et(s(),a(!1)),journal:Cm,cal:Ob,mug:Pm,pen:Im,cable:Lm}}var Eu="#e2d1b4",Ha="#1d1d20",Dm="#6b4128",Um=(i,t)=>rt(Eu,{map:At(i,t,(e,n,s)=>{ce(e,n,s,Eu),e.globalAlpha=.16;for(let r=0;r<70;r++)e.fillStyle=r%2?"#b99d72":"#f2e7d3",e.fillRect(0,Math.random()*s,n,Math.random()*2.5);e.globalAlpha=1;for(let r=0;r<260;r++)e.fillStyle="rgba(120,95,60,.35)",e.beginPath(),e.ellipse(Math.random()*n,Math.random()*s,Math.random()*2.4+.4,.5,0,0,7),e.fill()},2),roughness:.55});function Nm(){return Bs(195,150,22,{cover:"#e3d8c6",elastic:"#141414",elasticX:-62,rough:.95,art:(i,t,e)=>{ce(i,t,e,"#e3d8c6"),Ze(i,t,e,"#6e5b40",3e3,.6,.12),za(i,t*.22,8,t*.62,e*.4,"#8e8070",.35),Gt(i,t*.55,e*.58,18,"#b9893c"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",t*.55,e*.78,11,"#b9893c"),vt(i,"PROJECT NOTEBOOK",t*.55,e*.88,3.8,"#b9893c",{latin:!0,ls:1})}})}function Om(){let i=new Xt,t=On(),e=82,n=62,s=96;i.add(L(Ot(e+8,8,n+8,2,t),0,10,0),L(Ot(e+8,8,n+8,2,t),0,s+10,0),L(Ot(e,4,n,1,t),0,s+16,0));for(let r of[-1,1])for(let a of[-1,1])i.add(L(Ut(3.4,3.4,s,t),r*(e/2-2),s/2+12,a*(n/2-2)),L(new Pt(new di(5,16,12),t),r*(e/2-2),4,a*(n/2-2)));return i.add(L(Nt(e-6,s-4,n-6,rt("#ffffff",{transparent:!0,opacity:.12,roughness:.05})),0,s/2+12,0),L(Nt(e-10,s-10,2,t),0,s/2+12,4)),i.add(L(Ht(62,62,At(62,62,(r,a,o)=>vu(r,a,o,{bg:"#f3ecda",num:"#1a1a1a",tick:"#1a1a1a",hand:"#1b2a6b",roman:!0,nums:["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"]}),10)),0,s/2+12,5.2)),i.add(L(new Pt(new xn(22,2.4,10,30,Math.PI),t),0,s+18,0),L(new Pt(new di(4.5,12,10),t),-22,s+19,0),L(new Pt(new di(4.5,12,10),t),22,s+19,0)),i}function Fm(){return Et(L(Nt(220,6,32,rt("#d9dde2",{roughness:.3,metalness:.7})),0,3,0),L(Ht(220,32,At(220,32,(i,t,e)=>{vt(i,"JAZAYEL",16,7,4,"#111",{latin:!0,w:"700",align:"left"}),vt(i,"1:100",t-8,7,4,"#111",{latin:!0,align:"right"}),ie(i,0,12,t,.8,"#c0262d");for(let n=0;n<=200;n++){let s=10+n;ie(i,s,e-(n%10?4:7),.2,n%10?4:7,"#111"),n%13===0&&vt(i,String(n/13|0),s,e-10,2.4,"#111",{latin:!0})}},6,!0)),0,6.1,0,-Math.PI/2))}function Bm(){return zs(140,4.6,"#121212",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function zm(){return Pl(170,70,2,"#e9e2d4",(i,t,e)=>{ce(i,t,e,"#e9e2d4"),vt(i,"\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644 \u0645\u0639\u0627\u064B",t/2,18,10,"#1d1d20"),vt(i,"BUILDING THE FUTURE, TOGETHER",t/2,30,3.4,"#1d1d20",{latin:!0,ls:.8}),Gt(i,t/2,50,16,"#b9893c")})}function km(){let i=new Ra,t=110,e=Oa.icon,n=[1e9,1e9,-1e9,-1e9];e.forEach(c=>c.outer.forEach(([h,u])=>{n[0]=Math.min(n[0],h),n[1]=Math.min(n[1],u),n[2]=Math.max(n[2],h),n[3]=Math.max(n[3],u)}));let s=t/(n[3]-n[1]),r=([c,h])=>[(c-(n[0]+n[2])/2)*s,(h-n[1])*s];e.reduce((c,h)=>h.outer.length>c.outer.length?h:c).outer.forEach((c,h)=>{let[u,f]=r(c);h?i.lineTo(u,f):i.moveTo(u,f)});let o=new pl(i,{depth:24,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}),l=Et(new Pt(o,[rt("#e9d3a4",{roughness:.8}),rt("#d7bb86",{roughness:.9})]));return l.add(L(Ht(90,40,At(90,40,(c,h,u)=>{vt(c,"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639",h/2,u*.38,9.5,"#1d1d20"),vt(c,"SITE NOTES",h/2,u*.72,3.6,"#1d1d20",{latin:!0,w:"600",ls:.8})},7,!0)),0,t*.35,24.7,0)),Vm(l)}function Hm(){let i=Pl(112,82,3,"#efe9de",(t,e,n)=>{ce(t,e,n,"#efe9de"),t.strokeStyle="#444",t.lineWidth=.3;for(let s of[6,e-6])t.beginPath(),t.moveTo(s,6),t.lineTo(s,n-22),t.stroke();for(let s=10;s<n-22;s+=12)t.beginPath(),t.moveTo(6,s),t.lineTo(e-6,s+12),t.stroke();vt(t,"\u0639\u0644\u0651\u0645 \u0645\u0631\u0627\u062D\u0644 \u0645\u0634\u0631\u0648\u0639\u0643",e/2,n-11,7,"#1d1d20")});return["#e8d7bd","#c9673c","#7f8f5a","#8d97a3","#d7a64c"].forEach((t,e)=>i.add(L(Ot(14,2,50,.8,rt(t,{roughness:.8})),-36+e*18,4,-8))),i}function zb(){return yu(230,160,"#efe8dc",Nl)}function kb(){let s=(l,c,h)=>{Fa(l,10,10,c-20,h-20,"#c9a24e",.9)},r=l=>rs(420,320,170,12,Eu,Ha,{outerMat:Um(420,170),front:(c,h,u)=>{s(c,h,u),l&&Gt(c,h/2,u/2,60,"#b9893c")},ppm:3,insert:l?null:[12,Ha]}),a=l=>{let c=new Xt;c.add(L(Ot(422,56,322,2,Um(420,320)),0,28,0)),c.add(L(Ht(420,320,At(420,320,(p,_,m)=>{s(p,_,m),Gt(p,_/2,m*.42,76,"#b9893c"),ie(p,_/2-70,m*.66,40,.5,"#b9893c"),ie(p,_/2+30,m*.66,40,.5,"#b9893c"),vt(p,"THE SITE BOX",_/2,m*.66,6,"#8d6a33",{latin:!0,w:"600",ls:1.6})},3,!0)),0,56.06,0,-Math.PI/2));let h=new Xt,u=new Pt(new wn(390,290),is(At(390,290,(p,_,m)=>{ce(p,_,m,Ha),Ze(p,_,m,"#555",3e3,.6,.15),ni(p,8,8,_-16,m-16,"#7b6a50"),vt(p,"JAZAYEL GIFTING   |   CONSTRUCTION CALENDAR 2027",_*.36,m-20,6,"#c9a24e",{latin:!0,ls:1.2})},3)));Xa(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=(p,_,m)=>{p.rotation.x=Math.PI;let g=new Qe().setFromObject(p);p.position.set(_,-.1-g.max.y+p.position.y,m),h.add(p)},d=Et(L(Ot(230,3,160,1,rt("#f7f3ea")),0,1.5,0),L(Ht(226,156,At(226,156,Nl,5)),0,3.1,0,-Math.PI/2));for(let p=0;p<24;p++)d.add(L(new Pt(new xn(3,.5,6,14),On()),-110+p*9.5,3,-82,0,Math.PI/2));return f(d,-60,10),f(km(),130,-40),f(Hm(),130,85),c.add(h),c.position.y=170,l?Tu(c,Li(0,170,-160),Li(1,0,0),An.degToRad(-100)):c},o=()=>{let l=new Xt;l.add(ae(Nm(),-80,110,-55),L(Ot(150,90,150,2,rt(Ha,{roughness:.8})),120,57,-70),ae(Om(),120,102,-70));let c=new Xt,h=rt(Dm,{roughness:.75});return c.add(L(Nt(250,6,140,rt(Ha)),0,3,0),L(Nt(6,70,140,h),-122,35,0),L(Nt(6,70,140,h),122,35,0),L(Nt(250,70,6,h),0,35,-67),L(Nt(256,80,10,h),0,40,74)),c.add(L(Ht(256,80,At(256,80,(u,f,d)=>{vt(u,"\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0647\u0646\u062F\u0633",f/2,d*.72,11,"#c9a24e")},4,!0)),0,40,79.1),L(Ot(70,14,10,2,On()),0,56,82)),c.add(ae(zm(),0,6,-30),ae(Fm(),0,6,22),ae(Bm(),0,6,52)),c.position.set(-80,12,120),l.add(c),l.add(L(Ot(150,40,150,2,rt(Dm,{roughness:.8})),120,32,95),L(Ht(140,140,At(140,140,(u,f,d)=>{Gt(u,f/2,28,18,"#c9a24e"),ei(u,["\u0646\u0628\u0646\u064A \u0645\u0639\u0627\u064B...","\u0628\u062B\u0642\u0629 \u0648\u0625\u062A\u0642\u0627\u0646"],f/2,64,12,"#c9a24e"),ei(u,["BUILDING TOGETHER","WITH TRUST & PRECISION"],f/2,104,4,"#c9a24e",1.6,{latin:!0})},4,!0)),120,52.1,95,-Math.PI/2)),l};return{full:()=>Et(r(!1),o(),a(!0)),box:()=>Et(r(!0),a(!1)),cal:zb,notes:km,tabs:Hm,nb:Nm,clock:Om,ruler:Fm,pen:Bm,card:zm}}var Gm={al:Sb,lv:Tb,mb:wb,hl:Ab,wt:Cb,cc:Nb,vb:Bb,sb:kb};var tn=window.JZ;tm(tn.logo);var Au={},se=(i,t=document)=>t.querySelector(i),le=(i,t=document)=>[...t.querySelectorAll(i)],kr=i=>String(i).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),Hr=i=>kr(String(i).padStart(2,"0")),Hb=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Zt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ce=matchMedia("(prefers-reduced-motion: reduce)").matches;try{localStorage.getItem("jz-rm")==="1"&&(Ce=!0)}catch{}var Rn=[{t:"bcover"},{t:"bquote"},{t:"babout"},{t:"bvm"},{t:"intro"},{t:"menu"}],Iu=5,zl={},Vr={};tn.cols.forEach(i=>{zl[i.id]=Rn.length,Rn.push({t:"col",c:i}),i.kits.forEach((t,e)=>{let n=tn.kits[t];Vr[t]=Rn.length;let s=["hero","story","parts"];(n.model||n.proc)&&s.push("3d"),s.push("spec"),s.forEach(r=>Rn.push({t:r,c:i,k:n,i:e,steps:s}))})});Rn.push({t:"end"});var Ru={hero:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629",story:"\u0627\u0644\u0641\u0643\u0631\u0629",parts:"\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A","3d":"\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F",spec:"\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A"},Lu=(()=>{let i=se("#env"),t=i.getContext("2d"),e,n,s="intro",r=[],a=performance.now(),o=null,l=null,c=0,h=Math.min(2,devicePixelRatio||1);function u(){e=innerWidth,n=innerHeight,i.width=e*h,i.height=n*h,t.setTransform(h,0,0,h,0,0),d(),Ce&&p(performance.now())}function f(){let m=document.createElement("canvas"),g=240,v=64;m.width=g,m.height=v;let x=m.getContext("2d");x.fillStyle="#7d1a20",x.fillRect(0,0,g,v);let M=8;for(let E=0;E<g/M;E++)for(let S=0;S<2;S++)(E+S)%2===0&&(x.fillStyle=S?"#151010":"#efe4cf",x.fillRect(E*M,S*M,M,M));x.fillStyle="#efe4cf",x.fillRect(0,20,g,24),x.fillStyle="#151010";for(let E=0;E<g/24;E++){let S=E*24;x.beginPath(),x.moveTo(S,20),x.lineTo(S+12,32),x.lineTo(S+24,20),x.fill(),x.beginPath(),x.moveTo(S,44),x.lineTo(S+12,32),x.lineTo(S+24,44),x.fill()}for(let E=0;E<g/M;E++)for(let S=0;S<2;S++)(E+S)%2&&(x.fillStyle=S?"#efe4cf":"#151010",x.fillRect(E*M,48+S*M,M,M));return m}function d(){r=[];let m=s==="win"?Math.round(e*n/9e3):s==="intro"?70:s==="emp"?14:s==="hos"?5:s==="con"?9:0;for(let g=0;g<m;g++)r.push({x:Math.random()*e,y:Math.random()*n,r:Math.random(),s:Math.random(),p:Math.random()*6.28});s==="her"&&!l&&(l=f())}function p(m){let g=(m-a)/1e3;if(t.clearRect(0,0,e,n),s==="intro"){for(let x of r){let M=(x.y-g*(8+x.s*14))%n,E=M<0?M+n:M;t.fillStyle=`rgba(200,170,255,${.08+x.r*.25})`,t.beginPath(),t.arc(x.x+Math.sin(g*.4+x.p)*20,E,.6+x.r*1.8,0,7),t.fill()}let v=t.createRadialGradient(e*.5,n*.45,0,e*.5,n*.45,Math.max(e,n)*.6);v.addColorStop(0,"rgba(138,85,214,.22)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n)}if(s==="her"){let v=g*14%240;t.save(),t.globalAlpha=.16;for(let[M,E]of[[n*.06,1],[n*.86,-1]]){t.save(),t.translate(E>0?-v:v-240,M);let S=t.createPattern(l,"repeat");t.fillStyle=S,t.fillRect(0,0,e+480,64),t.restore()}t.restore();let x=t.createRadialGradient(e*.3,n*.35,0,e*.3,n*.35,e*.75);x.addColorStop(0,"rgba(232,160,80,.20)"),x.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=x,t.fillRect(0,0,e,n)}if(s==="win"){let v=t.createRadialGradient(e*.7,n*.2,0,e*.7,n*.2,e*.8);v.addColorStop(0,"rgba(255,220,170,.12)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n);for(let x of r){let M=18+x.s*40,E=(x.y+g*M)%(n+20)-10;t.fillStyle=`rgba(255,255,255,${.35+x.r*.5})`,t.beginPath(),t.arc((x.x+Math.sin(g*.6+x.p)*24+e)%e,E,.8+x.r*2.6,0,7),t.fill()}}if(s==="hos"){let v=["rgba(236,184,190,.55)","rgba(169,195,222,.55)","rgba(232,207,166,.45)","rgba(200,220,210,.45)","rgba(236,184,190,.35)"];r.forEach((x,M)=>{let E=e*(.15+.7*((Math.sin(g*.07+x.p)+1)/2)),S=n*(.15+.7*((Math.cos(g*.05+x.p*2)+1)/2)),w=Math.max(e,n)*(.25+x.r*.2),I=t.createRadialGradient(E,S,0,E,S,w);I.addColorStop(0,v[M%5]),I.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=I,t.fillRect(0,0,e,n)})}if(s==="con"){t.strokeStyle="rgba(120,160,210,.10)",t.lineWidth=1;let v=24;for(let x=g*4%v;x<e;x+=v)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();for(let x=0;x<n;x+=v)t.beginPath(),t.moveTo(0,x),t.lineTo(e,x),t.stroke();t.strokeStyle="rgba(120,160,210,.2)";for(let x=g*4%(v*5);x<e;x+=v*5)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();t.strokeStyle="rgba(214,170,96,.5)",t.lineWidth=1.2,r.forEach((x,M)=>{let E=9+x.s*6,S=(g+x.p*3)%E/E,w=Math.min(1,S*1.6),I=Math.round((x.y/n*.8+.1)*n/v)*v,y=e*x.r*.6;if(t.globalAlpha=S>.8?(1-S)*5:1,t.beginPath(),M%2)t.moveTo(y,I),t.lineTo(y+e*.4*w,I);else{let A=Math.round(x.x/v)*v;t.moveTo(A,n*.1),t.lineTo(A,n*.1+n*.5*w)}t.stroke(),t.fillStyle="rgba(214,170,96,.8)",M%2&&t.fillRect(y+e*.4*w-2,I-6,1,12),t.globalAlpha=1})}if(s==="emp"){r.forEach((v,x)=>{let M=90+v.r*160,E=22+v.s*20,S=(v.x+g*(10+v.s*18))%(e+M*2)-M,w=v.y;t.save(),t.translate(S,w),t.fillStyle=`rgba(160,110,240,${.05+v.r*.08})`,t.beginPath(),x%2?(t.moveTo(0,E*.3),t.lineTo(M,0),t.lineTo(M,E*.62),t.lineTo(0,E)):(t.moveTo(0,0),t.lineTo(M,E*.3),t.lineTo(M,E),t.lineTo(0,E*.62)),t.fill(),t.restore()}),t.strokeStyle="rgba(180,139,232,.12)",t.lineWidth=1;for(let v=0;v<3;v++){t.save(),t.translate(e*(.2+v*.3),n*(.3+v*.2)),t.rotate(g*.05*(v%2?1:-1));let x=120+v*60;t.strokeRect(-x/2,-x/2,x,x),t.restore()}}if(s==="cal"){let v=e*.22,x=n*.55;t.strokeStyle="rgba(201,204,210,.12)",t.lineWidth=1;for(let E=0;E<3;E++){let S=Math.min(e,n)*(.28+E*.09);t.save(),t.translate(v,x),t.rotate(g*.04*(E%2?-1:1)),t.beginPath(),t.arc(0,0,S,0,6.29),t.stroke();let w=[7,12,31][E];for(let I=0;I<w;I++){let y=I/w*6.283;t.beginPath(),t.moveTo(Math.cos(y)*S,Math.sin(y)*S),t.lineTo(Math.cos(y)*(S-8),Math.sin(y)*(S-8)),t.stroke()}t.restore()}let M=t.createRadialGradient(v,x,0,v,x,e*.6);M.addColorStop(0,"rgba(138,85,214,.14)"),M.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=M,t.fillRect(0,0,e,n)}o&&(t.fillStyle=o,t.fillRect(0,0,e,n))}function _(m){p(m),c=Ce?0:requestAnimationFrame(_)}return addEventListener("resize",u),{set(m){m!==s&&(s=m,d(),Ce&&p(performance.now()))},start(){u(),cancelAnimationFrame(c),_(performance.now())},reduce(){cancelAnimationFrame(c),Ce?p(performance.now()):_(performance.now())}}})(),Vb={brand:"#9b5de0",intro:"#120a22",menu:"#120a22",her:"#1b120c",win:"#141a2c",hos:"#f4f0ea",con:"#10161e",emp:"#160c2a",cal:"#17121f"};function Gb(i,t){let e=parseInt(i.slice(1),16),n=s=>Math.round(s*t);return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`}var zr={};function Wb(){if(zr.woodImg)return zr.woodImg;let i=new gl().load("assets/images/wood_tex.jpg");return i.wrapS=i.wrapT=ma,i.colorSpace=we,i.anisotropy=8,zr.woodImg=i}function Ol(i){if(zr[i])return zr[i];let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=7,r=()=>(s=s*16807%2147483647)/2147483647,a=i.endsWith("B");if(i.replace("B","")==="leather"){n.fillStyle=a?"#808080":"#f4f1ee",n.fillRect(0,0,t,t);for(let c=0;c<5200;c++){let h=r()*t,u=r()*t,f=2.5+r()*5.5,d=a?150+r()*70:225+r()*30;for(let[p,_]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]])n.fillStyle=`rgb(${d},${d},${d})`,n.beginPath(),n.ellipse(h+p,u+_,f,f*(.7+r()*.4),r()*3,0,6.29),n.fill()}if(a){n.strokeStyle="rgba(40,40,40,.35)",n.lineWidth=.8;for(let c=0;c<140;c++){n.beginPath();let h=r()*t,u=r()*t;n.moveTo(h,u);for(let f=0;f<6;f++)h+=(r()-.5)*26,u+=(r()-.5)*26,n.lineTo(h,u);n.stroke()}}}else{n.fillStyle=a?"#808080":"#f1ece6",n.fillRect(0,0,t,t);for(let c=0;c<t;c++){let h=Math.sin(c*.09)*6+Math.sin(c*.021)*18;for(let u=0;u<t;u+=2){let f=Math.sin((u+h)*.23)*.5+.5,d=a?110+f*60:220+f*30;n.fillStyle=`rgb(${d},${d*.97},${d*.93})`,n.fillRect(u,c,2,1)}}}let l=new Ls(e);return l.wrapS=l.wrapT=pa,l.anisotropy=4,a||(l.colorSpace=we),zr[i]=l}var as=(()=>{let i=null,t,e,n,s,r=null,a=null,o=100,l=-.6,c=.4,h=1,u=!0,f=null,d=0,p=!1,_=[],m=null,g=[],v=0,x=null,M=new Map,E={};window.JZM=(O,et)=>{(E[O]||[]).forEach(B=>B(et)),E[O]=null,window.JZMD=window.JZMD||{},window.JZMD[O]=et};function S(O){return window.JZMD&&window.JZMD[O]?Promise.resolve(window.JZMD[O]):new Promise(et=>{if(E[O]){E[O].push(et);return}E[O]=[et];let B=document.createElement("script");B.src=`assets/models/${O}.js`,document.head.appendChild(B)})}async function w(O){if(M.has(O))return M.get(O);if(O.startsWith("p:")){let[,nt,bt]=O.split(":");Au[nt]=Au[nt]||Gm[nt]();let C=Au[nt][bt](),q=new Xt;q.add(C);let Z=new Qe().setFromObject(q),ct=Z.getCenter(new P);return C.position.x-=ct.x,C.position.z-=ct.z,C.position.y-=Z.min.y,M.set(O,q),q}let et=tn.man[O],B=await S(O),$=Uint8Array.from(atob(B),nt=>nt.charCodeAt(0)),X=await new Response(new Blob([$]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ut=new Xt;for(let nt of et.g){let bt=new Int16Array(X,nt.o,nt.v*3),C=new Float32Array(nt.v*3);for(let T=0;T<C.length;T++)C[T]=(bt[T]+32500)*et.s+et.lo[T%3];let q=new $e;q.setAttribute("position",new Ye(C,3)),q.setIndex(new Ye(nt.w?new Uint32Array(X,nt.io,nt.i):new Uint16Array(X,nt.io,nt.i),1));let Z=null;nt.k==="woodlight"?(nt.k="wood",Z="#ffffff"):nt.k==="wood"&&nt.c.toLowerCase()==="#ffffff"&&(Z="#6e4a33");let ct=["wood","leather"].includes(nt.k),tt=/^#(c9a2|c9a7|cfa8|d8b2|b9bc|c9cc|cfd0|c9cd|d4d7|b08d|c9a6)/.test(nt.c);if(q=nt.cr?Qp(q,Math.PI/5):(q.computeVertexNormals(),q),ct){let T=q.attributes.position.array,b=q.attributes.normal.array,z=T.length/3,at=new Float32Array(z*2),ot=nt.k==="wood"?1/150:1/34;for(let it=0;it<z;it++){let wt=T[it*3],pt=T[it*3+1],yt=T[it*3+2],Lt=Math.abs(b[it*3]),Wt=Math.abs(b[it*3+1]),lt=Math.abs(b[it*3+2]),re,qt;lt>=Lt&&lt>=Wt?(re=pt,qt=wt):Wt>=Lt?(re=yt,qt=wt):(re=yt,qt=pt),nt.k==="leather"&&(re=wt,qt=pt+yt*.6),at[it*2]=re*ot,at[it*2+1]=qt*ot}q.setAttribute("uv",new Ye(at,2))}let Tt=nt.k==="frost"?new Us({color:new zt(nt.c),roughness:.5,metalness:0,transmission:.35,thickness:3,transparent:!0,opacity:.92,side:je}):nt.k==="acr"?new Us({color:new zt(nt.c).offsetHSL(0,0,.03),roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:.9,envMapIntensity:1.4,side:je}):nt.k==="metal"?new Nn({color:new zt(nt.c),roughness:.22,metalness:.95,side:je}):nt.k==="clear"?new Us({color:new zt(nt.c),roughness:.03,metalness:0,transparent:!0,opacity:.2,clearcoat:1,envMapIntensity:1.8,depthWrite:!1,side:je}):nt.k==="wood"?new Us({color:Z?new zt(Z):new zt("#ffffff").lerp(new zt(nt.c),.22),roughness:.42,clearcoat:.35,clearcoatRoughness:.3,metalness:0,side:je,map:Wb(),bumpMap:Ol("woodB"),bumpScale:.6}):ct?new Nn({color:new zt(nt.c),roughness:nt.k==="wood"?.7:.62,metalness:0,side:je,map:Ol(nt.k),bumpMap:Ol(nt.k+"B"),bumpScale:nt.k==="wood"?1.2:2.2,roughnessMap:Ol(nt.k+"B")}):new Nn({color:new zt(nt.c),roughness:tt?.3:.5,metalness:tt?.8:0,side:je}),gt=new Pt(q,Tt);if(nt.k==="clear"&&(gt.renderOrder=2),ut.add(gt),nt.k==="clear"&&nt.i<4e5){let T=new Ea(new dl(q,28),new Cr({color:15398143,transparent:!0,opacity:.55,depthWrite:!1}));T.renderOrder=3,ut.add(T)}}ut.rotation.x=-Math.PI/2;let ht=new Xt;ht.add(ut);let St=new Qe().setFromObject(ht),Rt=St.getCenter(new P);if(ut.position.x-=Rt.x,ut.position.z-=Rt.z,ut.position.y-=St.min.y,M.set(O,ht),M.size>24){let[nt,bt]=M.entries().next().value;bt!==a&&!(x&&x.children.includes(bt))&&(M.delete(nt),bt.traverse(C=>{C.geometry&&C.geometry.dispose(),C.material&&C.material.dispose()}))}return ht}function I(){i=new Sa({antialias:!0,alpha:!0,powerPreference:"high-performance"}),i.outputColorSpace=we,i.toneMapping=ou,i.toneMappingExposure=1.05,t=new Rr;let O=new Ar(i);t.environment=O.fromScene(new wl,.04).texture;let et=new yl(16777215,1.5);et.position.set(.6,1,.8),t.add(et,new _l(16777215,13616864,.5)),e=new ln(30,1,1,6e4),n=new Xt,s=new Xt,s.add(n),t.add(s);let B=document.createElement("canvas");B.width=B.height=128;let $=B.getContext("2d"),X=$.createRadialGradient(64,64,2,64,64,64);X.addColorStop(0,"rgba(0,0,0,.42)"),X.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=X,$.fillRect(0,0,128,128);let ut=new Pt(new wn(1,1),new Tn({map:new Ls(B),transparent:!0,depthWrite:!1}));ut.rotation.x=-Math.PI/2,ut.name="shadow",n.add(ut)}function y(O,et){if(m&&(n.remove(m),m.geometry.dispose(),m=null),_=[],!et||window.__SHOOT)return;let B=O.getSize(new P),$=Math.max(B.x,B.y,B.z)*.07,X=$*.35,ut=[],ht=(q,Z)=>ut.push(...q,...Z),St=[[O.min.x,O.min.y,O.max.z+$],[O.max.x,O.min.y,O.max.z+$]],Rt=[[O.max.x+$,O.min.y,O.min.z],[O.max.x+$,O.min.y,O.max.z]],nt=[[O.min.x-$,O.min.y,O.max.z],[O.min.x-$,O.max.y,O.max.z]];ht(...St),ht(...Rt),ht(...nt);for(let q of St)ht([q[0],q[1],q[2]-X],[q[0],q[1],q[2]+X]);for(let q of Rt)ht([q[0]-X,q[1],q[2]],[q[0]+X,q[1],q[2]]);for(let q of nt)ht([q[0]-X,q[1],q[2]],[q[0]+X,q[1],q[2]]);let bt=new $e;bt.setAttribute("position",new fe(ut,3)),m=new Ea(bt,new Cr({color:14266986,transparent:!0,depthTest:!1})),m.renderOrder=9,n.add(m);let C=q=>new P((q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2,(q[0][2]+q[1][2])/2);_=[[C(St),B.x],[C(Rt),B.z],[C(nt),B.y]]}async function A(O,et,B={}){i||I();let $=++v;N(O),O.classList.add("loading");let X;if(et.length===1)X=await w(et[0]);else{let bt=await Promise.all(et.map(w));X=new Xt;let C=0,q=40,Z=[];bt.forEach((ct,tt)=>{let Tt=ct.clone(),gt=new Qe().setFromObject(Tt),T=gt.max.x-gt.min.x;Tt.position.x=-(C+T/2),C+=T+q,Tt.userData.i=tt,X.add(Tt),Z.push(Tt)}),X.children.forEach(ct=>ct.position.x+=(C-q)/2),X.userData.items=Z}if($!==v)return;O.classList.remove("loading");let ut=a;a=X,x=et.length>1?X:null,a.scale.setScalar(1);let ht=new Qe().setFromObject(a);n.add(a);let St=ht.getSize(new P);o=ht.getBoundingSphere(new es).radius,s.position.y=-St.y/2,n.getObjectByName("shadow").scale.set(Math.max(St.x,St.z)*1.5,Math.max(St.x,St.z)*1.5,1),y(ht,et.length===1),x?(l=0,c=.32):B.keepYaw||(l=-.55,c=.4),g=x?x.userData.items.map((bt,C)=>{let q=new Qe().setFromObject(bt);return new P((q.min.x+q.max.x)/2,q.max.y,(q.min.z+q.max.z)/2)}):[];let nt=O.querySelector(".pins");return nt.innerHTML=g.map((bt,C)=>`<button data-pin="${C}"><b>${Hr(C+1)}</b><span>${Zt(B.names?B.names[C]:"")}</span></button>`).join(""),ut&&ut!==a&&he.to(ut.scale,{x:.001,y:.001,z:.001,duration:Ce?.01:.45,ease:"power2.in",onComplete:()=>n.remove(ut)}),a.scale.setScalar(.001),he.to(a.scale,{x:1,y:1,z:1,duration:Ce?.01:.9,delay:ut?.25:0,ease:"expo.out"}),he.fromTo(O.querySelectorAll(".dim"),{opacity:0},{opacity:1,delay:.9,duration:.4}),St}function N(O){r!==O&&(r=O,O.querySelector(".cv").appendChild(i.domElement),V(),Q(O),F())}function V(){if(!r)return;let O=r.querySelector(".cv"),et=O.clientWidth,B=O.clientHeight;et&&(i.setPixelRatio(Math.min(2,devicePixelRatio||1)),i.setSize(et,B,!1),i.domElement.style.cssText="width:100%;height:100%;display:block",e.aspect=et/B,e.updateProjectionMatrix())}addEventListener("resize",()=>V());let K=new P;function D(O){if(!p)return;requestAnimationFrame(D);let et=Math.min(.05,(O-d)/1e3||0);if(d=O,!r||!a||!r.isConnected)return;u&&!f&&!x&&(l+=et*(Ce?0:.42)),x&&u&&!f&&(l=Math.sin(O/4e3)*.35),n.rotation.y=l;let B=o/Math.sin(An.degToRad(15))*(x?.78:.95)*h*(e.aspect<1.1?1.3:1);e.position.set(0,Math.sin(c)*B,Math.cos(c)*B),e.lookAt(0,0,0),i.render(t,e);let $=i.domElement.clientWidth,X=i.domElement.clientHeight,ut=r.querySelectorAll(".dim");_.forEach(([Rt,nt],bt)=>{K.copy(Rt).applyMatrix4(n.matrixWorld).project(e);let C=ut[bt];C&&(C.style.transform=`translate(${(K.x*.5+.5)*$}px,${(-K.y*.5+.5)*X}px) translate(-50%,-50%)`,C.textContent=kr(Math.round(nt))+" \u0645\u0645")});for(let Rt=_.length;Rt<ut.length;Rt++)ut[Rt].style.transform="translate(-999px,0)";let ht=r.querySelectorAll(".pins button");g.forEach((Rt,nt)=>{K.copy(Rt).applyMatrix4(n.matrixWorld).project(e);let bt=ht[nt];bt&&(bt.style.transform=`translate(${(K.x*.5+.5)*$}px,${(-K.y*.5+.5)*X}px) translate(-50%,-120%)`)});let St=r.querySelector(".deg");St&&(St.textContent=kr(Math.round((l*180/Math.PI%360+360)%360))+"\xB0")}function F(){p||(p=!0,d=performance.now(),requestAnimationFrame(D))}let H=new Map,J=new WeakSet;function Q(O){if(J.has(O))return;J.add(O);let et=O.querySelector(".cv"),B=0;et.addEventListener("pointerdown",X=>{et.setPointerCapture(X.pointerId),H.set(X.pointerId,[X.clientX,X.clientY]),f={x:X.clientX,y:X.clientY},B=0}),et.addEventListener("pointermove",X=>{if(H.has(X.pointerId)){if(H.size===2){let[ut,ht]=[...H.values()],St=Math.hypot(ut[0]-ht[0],ut[1]-ht[1]);H.set(X.pointerId,[X.clientX,X.clientY]);let[Rt,nt]=[...H.values()],bt=Math.hypot(Rt[0]-nt[0],Rt[1]-nt[1]);h=An.clamp(h*St/bt,.35,2.4);return}H.set(X.pointerId,[X.clientX,X.clientY]),f&&(B+=Math.abs(X.clientX-f.x)+Math.abs(X.clientY-f.y),l+=(X.clientX-f.x)*.009,c=An.clamp(c+(X.clientY-f.y)*.006,-.3,1.45),f.x=X.clientX,f.y=X.clientY)}});let $=X=>{H.delete(X.pointerId),H.size||(B<6&&x&&st(X,et),f=null)};et.addEventListener("pointerup",$),et.addEventListener("pointercancel",$),et.addEventListener("wheel",X=>{X.preventDefault(),h=An.clamp(h*(1+Math.sign(X.deltaY)*.08),.35,2.4)},{passive:!1})}let j=new Ml;function st(O,et){let B=et.getBoundingClientRect();j.setFromCamera({x:(O.clientX-B.left)/B.width*2-1,y:-(O.clientY-B.top)/B.height*2+1},e);let $=j.intersectObjects(x.children,!0)[0];if(!$)return;let X=$.object;for(;X&&X.userData.i===void 0;)X=X.parent;X&&r.dispatchEvent(new CustomEvent("pick",{detail:X.userData.i}))}return{show:A,toggle:()=>u=!u,zoomBy:O=>h=An.clamp(h*O,.35,2.4),reset:()=>{h=1,c=x?.32:.4,l=x?0:-.55,u=!0},resize:V}})(),si=(i,t="",e="")=>`<img src="${i}" class="${t}" alt="${Zt(e)}" loading="lazy" decoding="async">`,Ui=(i,t="w")=>i.split(" ").map(e=>`<span class="${t}"><i>${Zt(e)}</i></span>`).join(" ");function Xb(i){return`${Hr(i.i+1)} / ${Hr(i.c.kits.length)}`}var Fr='<div class="band" aria-hidden="true"></div>',Cu=()=>`<div class="blogo">${tn.logoSvg}</div>`,$m={bcover(){return`<section class="sc br bcover"><div class="bph" style="background-image:url(assets/brand/cover.jpg)"></div>
      <div class="bin">${Cu()}<p class="bsl">\u0647\u062F\u0627\u064A\u0627 \u0645\u0646 \u062C\u0648\u062F \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636</p><div class="brule"></div>
      <h1>${Ui("\u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0624\u0633\u0633\u064A\u0629")}</h1><p class="ben">CORPORATE GIFTS \xB7 2027</p></div>${Fr}</section>`},bquote(){return`<section class="sc br bquote"><div class="bph gray" style="background-image:url(assets/brand/arch.jpg)"></div>
      <div class="qbox"><span class="qm">\u275D</span><p>${Ui("\u0625\u0646\u0651 \u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0644\u0647\u0627 \u062D\u0638\u064C\u0651 \u0625\u0630\u0627 \u0648\u0631\u062F\u062A")}</p><p>${Ui("\u0623\u062D\u0638\u0649 \u0645\u0646 \u0627\u0644\u0627\u0628\u0646 \u0639\u0646\u062F \u0627\u0644\u0648\u0627\u0644\u062F \u0627\u0644\u062D\u062F\u0650\u0628\u0650")}</p><span class="qm r">\u275E</span></div>${Fr}</section>`},babout(){return`<section class="sc br babout"><div class="bside" style="background-image:url(assets/brand/balcony.jpg)"></div>
      <div class="btx">${Cu()}<h2>${Ui("\u0641\u064A \u062C\u0632\u0627\u064A\u0644\u060C \u0644\u0627 \u0646\u0635\u0646\u0639 \u0647\u062F\u064A\u0629 \u0641\u0642\u0637")}</h2>
      <p class="blead">\u0646\u062D\u0643\u064A \u0642\u0635\u0629\u060C \u0648\u0646\u0642\u062F\u0651\u0645 \u0642\u064A\u0645\u0629\u060C \u0648\u0646\u0639\u0628\u0651\u0631 \u0639\u0646 \u0627\u0646\u062A\u0645\u0627\u0621.</p>
      <p>\u0639\u0644\u0627\u0645\u0629 \u0645\u062A\u062E\u0635\u0635\u0629 \u0641\u064A \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0648\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629\u060C \u0648\u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0635\u0646\u0648\u0639\u0629 \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628\u060C \u0628\u0647\u0648\u064A\u0629 \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u0627\u062B \u0627\u0644\u0648\u0637\u0646\u064A\u061B \u0644\u062A\u0643\u0648\u0646 \u0643\u0644 \u0647\u062F\u064A\u0629 \u0627\u0645\u062A\u062F\u0627\u062F\u064B\u0627 \u0644\u0644\u0623\u0631\u0636 \u0627\u0644\u062A\u064A \u0646\u0646\u062A\u0645\u064A \u0644\u0647\u0627\u060C \u0648\u0644\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062A\u064A \u062A\u0645\u062B\u0651\u0644\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0647\u062F\u0627\u0629.</p>
      <p>\u0646\u0642\u062F\u0651\u0645 \u0628\u0627\u0642\u0627\u062A \u0645\u0635\u0645\u0645\u0629 \u0628\u0639\u0646\u0627\u064A\u0629 \u062A\u062D\u0645\u0644 \u0631\u0645\u0632\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0648\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0622\u062A\u060C \u0648\u062A\u0639\u0643\u0633 \u0631\u0648\u062D \u0627\u0644\u0643\u0631\u0645 \u0648\u0627\u0644\u0623\u0635\u0627\u0644\u0629 \u0648\u0627\u0644\u0627\u0639\u062A\u0632\u0627\u0632 \u0628\u0627\u0644\u0647\u0648\u064A\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629\u060C \u0645\u0639 \u0627\u0647\u062A\u0645\u0627\u0645 \u0639\u0627\u0644\u064D \u0628\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u062C\u0648\u062F\u0629 \u062A\u0644\u064A\u0642 \u0628\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u062A\u064A \u062A\u0642\u062F\u0651\u0645\u0647\u0627.</p></div>${Fr}</section>`},bvm(){return`<section class="sc br bvm"><div class="vm"><div class="vmi" style="background-image:url(assets/brand/diriyah.jpg)"></div>
      <div class="vmt"><span class="kick">\u0627\u0644\u0631\u0624\u064A\u0629</span><p>\u0623\u0646 \u062A\u0643\u0648\u0646 \u062C\u0632\u0627\u064A\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0641\u064A \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0648\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629\u060C \u0648\u0623\u0646 \u062A\u0635\u0628\u062D \u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0644\u063A\u0629 \u062A\u0642\u062F\u064A\u0631 \u0631\u0633\u0645\u064A\u0629 \u062A\u0639\u0628\u0651\u0631 \u0639\u0646 \u0627\u0644\u0647\u0648\u064A\u0629 \u0648\u0627\u0644\u0627\u0646\u062A\u0645\u0627\u0621 \u0648\u0627\u0644\u0627\u0639\u062A\u0632\u0627\u0632 \u0628\u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636.</p></div></div>
      <div class="vm"><div class="vmi" style="background-image:url(assets/brand/field.jpg)"></div>
      <div class="vmt"><span class="kick">\u0627\u0644\u0631\u0633\u0627\u0644\u0629</span><p>\u0646\u0635\u0646\u0639 \u0647\u062F\u0627\u064A\u0627 \u062A\u062D\u0645\u0644 \u0645\u0639\u0646\u0649\u061B \u0644\u0627 \u062A\u064F\u0642\u062F\u064E\u0651\u0645 \u0644\u0645\u062C\u0631\u062F \u0627\u0644\u0625\u0647\u062F\u0627\u0621\u060C \u0628\u0644 \u0644\u062A\u062C\u0633\u064A\u062F \u0627\u0644\u0642\u064A\u0645\u060C \u0648\u062A\u0643\u0631\u064A\u0645 \u0627\u0644\u0625\u0646\u0633\u0627\u0646\u060C \u0648\u062A\u0639\u0632\u064A\u0632 \u0627\u0644\u0639\u0644\u0627\u0642\u0629 \u0628\u064A\u0646 \u0627\u0644\u062C\u0647\u0629 \u0648\u0645\u0648\u0638\u0641\u064A\u0647\u0627 \u0648\u0634\u0631\u0643\u0627\u0626\u0647\u0627\u060C \u0628\u062A\u0635\u0627\u0645\u064A\u0645 \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062A\u0631\u0627\u062B \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0648\u062C\u0648\u062F\u0629 \u062A\u0644\u064A\u0642 \u0628\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0629.</p></div></div>${Fr}</section>`},bvalues(){let i=[["\u0627\u0644\u0647\u0648\u064A\u0629 \u0623\u0648\u0644\u064B\u0627","\u0646\u0633\u062A\u0645\u062F \u0625\u0644\u0647\u0627\u0645\u0646\u0627 \u0645\u0646 \u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629\u060C \u0648\u0646\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0631\u0648\u062D \u0627\u0644\u0623\u0631\u0636 \u0641\u064A \u0643\u0644 \u062A\u0641\u0635\u064A\u0644\u0629."],["\u0627\u0644\u0643\u0631\u0645 \u0643\u0642\u064A\u0645\u0629","\u0627\u0644\u0643\u0631\u0645 \u0644\u064A\u0633 \u0643\u0645\u064A\u0629 \u0645\u0627 \u064A\u064F\u0642\u062F\u064E\u0651\u0645\u060C \u0628\u0644 \u0623\u062B\u0631\u0647."],["\u0627\u0644\u062C\u0648\u062F\u0629 \u0628\u0627\u062D\u062A\u0631\u0627\u0645","\u0623\u0639\u0644\u0649 \u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0627\u0644\u062A\u0646\u0641\u064A\u0630 \u0648\u0627\u0644\u062A\u063A\u0644\u064A\u0641."],["\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644","\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u062A\u0635\u0646\u0639 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u0643\u0628\u064A\u0631\u060C \u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0633\u0644\u064A\u0645."],["\u0627\u0644\u0625\u0646\u0633\u0627\u0646 \u0641\u064A \u0627\u0644\u0642\u0644\u0628","\u0627\u0644\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0635\u0627\u062F\u0642 \u064A\u064F\u0628\u0646\u0649 \u0639\u0644\u0649 \u0641\u0647\u0645 \u0627\u0644\u0625\u0646\u0633\u0627\u0646 \u0623\u0648\u0644\u064B\u0627."],["\u0627\u0644\u0634\u0631\u0627\u0643\u0629 \u0637\u0648\u064A\u0644\u0629 \u0627\u0644\u0645\u062F\u0649","\u0639\u0644\u0627\u0642\u0627\u062A \u0645\u0633\u062A\u062F\u0627\u0645\u0629 \u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u062B\u0642\u0629 \u0648\u0627\u0644\u0627\u062D\u062A\u0631\u0627\u0641."]];return`<section class="sc br bvalues"><div class="bph gray soft" style="background-image:url(assets/brand/masmak.jpg)"></div>
      <div class="vh"><h2>${Ui("\u0642\u064A\u0645 \u062C\u0632\u0627\u064A\u0644")}</h2></div><div class="vg">${i.map(([t,e])=>`<div class="vc"><i></i><b>${t}</b><p>${e}</p></div>`).join("")}</div>${Fr}</section>`},intro(){return`<section class="sc intro"><div class="sils">${tn.silhouettes.map((t,e)=>`<img class="sil s${e}" src="${t}" alt="">`).join("")}</div><div class="halo"></div>
      <div class="ic"><div class="logo">${tn.logoSvg}</div><div class="rule"></div>
      <h1>${Ui("\u0645\u0644\u0641 \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629")}</h1><p class="en">CORPORATE GIFTS COLLECTION \xB7 2027</p>
      <p class="lead">\u0645\u0644\u0641 \u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0644\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629: \u0628\u0627\u0642\u0627\u062A \u0648\u062A\u0642\u0627\u0648\u064A\u0645 \u0648\u0647\u062F\u0627\u064A\u0627 \u0645\u0635\u0645\u0645\u0629 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645\u060C \u0645\u0646 ${kr(tn.cols.length)} \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629.</p>
      <button class="btn pri mag" data-act="next">\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629<span class="arw">\u2190</span></button></div></section>`},menu(){let i=tn.cols.map((t,e)=>`<button class="door d-${t.env}" data-go="${zl[t.id]}"><div class="dimg">${si(t.cover)}</div><div class="dsh"></div>
      <div class="dtx"><span class="dn">${t.n}</span><b>${Zt(t.ar)}</b><em>${Zt(t.en)}</em><small>${Zt(t.line)}</small></div></button>`).join("");return`<section class="sc menu"><header class="mh"><span class="kick">\u0627\u0644\u0645\u0639\u0631\u0636</span><h2>${Ui("\u0647\u062F\u0627\u064A\u0627 \u0645\u0624\u0633\u0633\u064A\u0629\u060C \u0644\u0643\u0644 \u0645\u0646\u0627\u0633\u0628\u0629 \u062D\u0643\u0627\u064A\u0629")}</h2>
      <button class="btn ghost mag" data-act="tour">\u062C\u0648\u0644\u0629 \u0643\u0627\u0645\u0644\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629</button></header><div class="doors">${i}</div></section>`},col(i){let t=i.c,e=t.kits.map((n,s)=>{let r=tn.kits[n];return`<button class="kc" data-go="${Vr[n]}"><div class="kci${r.cut?" cut":""}">${si(r.hero)}</div>
      <span class="kn">${Hr(s+1)}</span><b>${Zt(r.name)}</b><em>${Zt(r.en)}</em></button>`}).join("");return`<section class="sc col e-${t.env}"><div class="cbig">${t.n}</div><div class="ch"><span class="kick">${Zt(t.en)}</span><h2>${Ui(t.ar)}</h2>
      <p class="cl">${Zt(t.line)}</p><p class="cd">${Zt(t.desc)}</p></div><div class="rail">${e}</div></section>`},hero(i){let t=i.k,e=t.pal.map(n=>`<i style="background:${n}"></i>`).join("");return`<section class="sc hero e-${i.c.env}"><div class="hv${t.cut?" cut":""}"><div class="hvi">${si(t.hero,"",t.name)}</div></div>
      <div class="ht"><span class="kick">${Zt(i.c.ar)} \xB7 ${Xb(i)}</span><h2>${Ui(t.name)}</h2><p class="en">${Zt(t.en)}</p>
      <p class="tag">${Zt(t.tag)}</p><div class="sw">${e}</div><button class="btn pri mag" data-act="next">\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0628\u0627\u0642\u0629<span class="arw">\u2190</span></button></div></section>`},story(i){let t=i.k,e;t.pair?e=`<div class="cmp" style="--p:50%"><div class="cb">${si(t.pair[1])}</div><div class="ca">${si(t.pair[0])}</div><div class="hand"><span>\u0627\u0633\u062D\u0628 \u0644\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C</span></div><input type="range" min="0" max="100" value="50" aria-label="\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C"></div>`:e=`<div class="mos m${Math.min(4,t.photos.length)}">${t.photos.slice(0,4).map((s,r)=>`<button class="ph" data-lb="${r}">${si(s.src)}<span>${Zt(s.cap)}</span></button>`).join("")}</div>`;let n=t.photos.length>1||t.pair?`<div class="gal">${t.photos.map((s,r)=>`<button data-lb="${r}">${si(s.src)}</button>`).join("")}</div>`:"";return`<section class="sc story e-${i.c.env}"><div class="sv">${e}${n}</div><div class="st"><span class="kick">\u0627\u0644\u0641\u0643\u0631\u0629</span><h3>${Zt(t.name)}</h3>
      <p class="sp">${Zt(t.story)}</p><div class="tech"><span>\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A</span>${t.tech.map(s=>`<i>${Zt(s)}</i>`).join("")}</div>
      <div class="box"><span>\u0627\u0644\u062A\u063A\u0644\u064A\u0641</span>${Zt(t.box)}</div>${Zb(t)}</div></section>`},parts(i){let t=i.k,e=t.items.map((s,r)=>`<button class="pc${s.part?"":" np"}" ${t.model||t.proc?`data-item="${r}"`:""}>${s.part?`<div class="pi">${si(s.part)}</div>`:""}
      <span class="pn">${Hr(r+1)}</span><b>${Zt(s.name)}</b><small>${Zt(s.mat||"")}</small>${s.dim?`<em>${s.dim}</em>`:""}</button>`).join(""),n=t.model?"":`<div class="pside">${si((t.photos[1]||t.photos[0]).src)}</div>`;return`<section class="sc parts e-${i.c.env}${t.model?"":" noimg"}"><header><span class="kick">\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A</span><h3>${kr(t.items.length)} \u0642\u0637\u0639 \u0641\u064A ${Zt(t.name)}</h3>
      ${t.model?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641\u0647\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0628\u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627.</p>":t.proc?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641 \u0645\u062C\u0633\u0651\u0645\u0647\u0627 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u064A.</p>":""}</header>${n}<div class="pg">${e}</div></section>`},"3d"(i){let t=i.k,e=t.modes?[...t.modes,["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]]:[["full","\u0645\u0641\u062A\u0648\u062D\u0629"],["box","\u0645\u0642\u0641\u0648\u0644\u0629"],["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]],n=t.items.map((s,r)=>`<button class="chip" data-i="${r}">${Zt(s.name)}</button>`).join("");return`<section class="sc s3d e-${i.c.env}"><div class="vw"><div class="cv"></div><div class="pins"></div><div class="dim"></div><div class="dim"></div><div class="dim"></div>
      <div class="vt"><b class="deg">\u0660\xB0</b><span>${Zt(t.name)}</span></div><div class="ld"><i></i></div>
      <div class="vz"><button data-z="0.85" aria-label="\u062A\u0642\u0631\u064A\u0628">+</button><button data-z="1.18" aria-label="\u062A\u0628\u0639\u064A\u062F">\u2212</button><button data-act="spin" aria-label="\u0627\u0644\u062F\u0648\u0631\u0627\u0646">\u27F2</button><button data-act="reset">\u0636\u0628\u0637</button></div>
      <div class="hint">\u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \xB7 \u0642\u0631\u0651\u0628 \u0628\u0625\u0635\u0628\u0639\u064A\u0646 \u0623\u0648 \u0628\u0627\u0644\u0639\u062C\u0644\u0629</div></div>
      <aside class="vp"><span class="kick">\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \xB7 \u0663\u0666\u0660\xB0</span><h3>${Zt(t.name)}</h3>${t.proc?'<p class="est">\u0645\u062C\u0633\u0651\u0645 \u062A\u0642\u062F\u064A\u0631\u064A \u0645\u0628\u0646\u064A \u0645\u0646 \u0627\u0644\u0635\u0648\u0631 \u2014 \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0647\u0648 \u0635\u0648\u0631 \u0627\u0644\u0628\u0627\u0642\u0629.</p>':""}
      <div class="modes">${e.map(([s,r],a)=>`<button class="md${a?"":" on"}" data-mode="${s}">${r}</button>`).join("")}</div>
      <div class="chips">${n}</div>
      <div class="info"><span class="in"></span><b class="iname"></b><p class="imat"></p><div class="dims"><div><b>\u2014</b><span>\u0627\u0644\u0639\u0631\u0636</span></div><div><b>\u2014</b><span>\u0627\u0644\u0639\u0645\u0642</span></div><div><b>\u2014</b><span>\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639</span></div></div></div></aside></section>`},spec(i){let t=i.k,e=[];e.push(["\u0627\u0644\u062A\u063A\u0644\u064A\u0641",Zt(t.box)]),t.boxDim&&e.push(["\u0645\u0642\u0627\u0633 \u0627\u0644\u062A\u063A\u0644\u064A\u0641",t.boxDim]),e.push(["\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A",t.items.map(s=>Zt(s.name)).join("\u060C ")]),e.push(["\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628",t.tech.map(Zt).join("\u060C ")]),(t.rows||[]).forEach(s=>e.push([Zt(s[0]),Zt(s[1])])),t.rev&&t.rev.length&&e.push(["\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629",t.rev.map(Zt).join("\u060C ")]),e.push(["\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062E\u0635\u064A\u0635",Zt(tn.custom)]);let n=t.model?`<table class="dt"><thead><tr><th>\u0627\u0644\u0642\u0637\u0639\u0629</th><th>\u0627\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628</th><th>\u0627\u0644\u0645\u0642\u0627\u0633 (\u0645\u0645)</th></tr></thead><tbody>${t.items.map(s=>`<tr><td>${Zt(s.name)}</td><td>${Zt(s.mat||"\u2014")}</td><td class="n">${s.dim||"\u2014"}</td></tr>`).join("")}</tbody></table>`:"";return`<section class="sc spec e-${i.c.env}"><div class="spv${t.cut?" cut":""}">${si(t.hero)}</div><div class="spt"><span class="kick">\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A</span><h3>${Zt(t.name)}</h3>
      <dl>${e.map(([s,r])=>`<div><dt>${s}</dt><dd>${r}</dd></div>`).join("")}</dl>${n}
      <div class="nx">${qb(i)}</div></div></section>`},end(){return`<section class="sc br bend"><div class="bph" style="background-image:url(assets/brand/cover.jpg)"></div><div class="bin">${Cu()}<p class="bsl">\u0647\u062F\u0627\u064A\u0627 \u0645\u0646 \u062C\u0648\u062F \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636</p><div class="brule"></div>
      <p class="bct">\u0643\u0644 \u0628\u0627\u0642\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645</p>
      <ul class="bcon"><li dir="ltr">JazayelSa.com</li><li dir="ltr">055 880 3432</li><li dir="ltr">info@jazayelsa.com</li><li dir="ltr">@JazayelSa</li></ul>
      <div class="eb"><button class="btn pri mag" data-go="${Iu}">\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A</button><button class="btn ghost mag" data-go="0">\u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629</button></div></div>${Fr}</section>`}};function qb(i){let t=i.c.kits.indexOf(i.k.id),e=i.c.kits[t+1];if(e)return`<button class="btn pri mag" data-go="${Vr[e]}">\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Zt(tn.kits[e].name)}<span class="arw">\u2190</span></button>`;let n=tn.cols.indexOf(i.c),s=tn.cols[n+1];return s?`<button class="btn pri mag" data-go="${zl[s.id]}">\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Zt(s.ar)}<span class="arw">\u2190</span></button>`:`<button class="btn pri mag" data-go="${Rn.length-1}">\u0627\u0644\u062E\u062A\u0627\u0645</button>`}function Yb(i,t,e){let n=Ce?.01:1,s=he.timeline({defaults:{ease:"expo.out",duration:1.1*n}}),r=le(".w i",i);if(t.t[0]==="b"&&$m[t.t]&&t.t!=="hero")s.from(le(".bph,.bside,.vmi",i),{opacity:0,scale:1.08,duration:1.8*n}).from(le(".blogo,.bsl,.brule,.ben,.kick,.blead,.btx p,.qm,.vmt p,.vc,.bct,.bcon li,.eb .btn",i),{opacity:0,y:22,stagger:.07*n},"<.2").from(r,{yPercent:110,stagger:.07*n},"<.1").from(le(".band",i),{opacity:0,y:30,duration:1.2*n},"<.3");else if(t.t==="intro"){let a=le(".logo path",i);a.forEach(o=>{let l=o.getTotalLength?o.getTotalLength():400;o.style.strokeDasharray=l,o.style.strokeDashoffset=l}),s.to(a,{strokeDashoffset:0,duration:2.2*n,ease:"power2.inOut",stagger:.02*n}).to(a,{fillOpacity:1,duration:1*n},"-=.6").fromTo(se(".rule",i),{scaleX:0},{scaleX:1,duration:1*n},"-=.6").from(r,{yPercent:110,stagger:.08*n},"-=.5").from(le(".en,.lead,.btn",i),{y:24,opacity:0,stagger:.1*n},"-=.8").from(le(".sil",i),{opacity:0,scale:.85,stagger:.08*n,duration:1.6*n},0)}else t.t==="menu"?s.from(le(".kick",i),{opacity:0,y:10}).from(r,{yPercent:110,stagger:.06*n},"<").from(le(".door",i),{yPercent:14,opacity:0,stagger:.09*n,duration:1.3*n},"-=.9").from(le(".mh .btn",i),{opacity:0},"-=.6"):t.t==="col"?s.from(se(".cbig",i),{opacity:0,x:80,duration:1.6*n}).from(r,{yPercent:110,stagger:.08*n},"<.1").from(le(".kick,.cl,.cd",i),{opacity:0,y:20,stagger:.08*n},"<.2").from(le(".kc",i),{opacity:0,y:60,rotateX:8,stagger:.07*n},"<.2"):t.t==="hero"?s.fromTo(se(".hvi",i),{clipPath:"inset(0 0 0 100%)",scale:1.15},{clipPath:"inset(0 0 0 0%)",scale:1,duration:1.6*n,ease:"expo.inOut"}).from(r,{yPercent:110,stagger:.07*n},"-=.8").from(le(".kick,.en,.tag,.sw i,.btn",i),{opacity:0,y:18,stagger:.06*n},"-=.8"):t.t==="story"?s.from(se(".sv",i),{opacity:0,x:-50,duration:1.3*n}).from(le(".st > *",i),{opacity:0,y:24,stagger:.08*n},"<.15").from(le(".tech i",i),{opacity:0,scale:.9,stagger:.05*n},"-=.6"):t.t==="parts"?s.from(le("header > *",i),{opacity:0,y:20,stagger:.08*n}).from(le(".pc",i),{opacity:0,y:40,scale:.96,stagger:.06*n},"<.2").from(le(".pside",i),{opacity:0,x:-40},"<"):t.t==="3d"?s.from(se(".vw",i),{opacity:0,scale:.97,duration:1.2*n}).from(le(".vp > *",i),{opacity:0,y:20,stagger:.06*n},"<.2"):t.t==="spec"?s.from(se(".spv",i),{opacity:0,y:40}).from(le(".spt > *, dl > div, .dt tr",i),{opacity:0,y:14,stagger:.035*n},"<.1"):t.t==="end"&&(le(".logo path",i).forEach(o=>o.style.fillOpacity=1),s.from(se(".logo",i),{opacity:0,scale:.9}).from(r,{yPercent:110,stagger:.08*n},"<.2").from(le("p,.btn",i),{opacity:0,y:20,stagger:.1*n},"<.3"));$b(i,t)}function $b(i,t){let e=le(".hvi img,.sil,.spv img,.kci img",i);e.length&&!Ce&&i.addEventListener("pointermove",s=>{let r=s.clientX/innerWidth-.5,a=s.clientY/innerHeight-.5;e.forEach((o,l)=>he.to(o,{x:r*(o.classList.contains("sil")?40+l*6:18),y:a*(o.classList.contains("sil")?30:12),duration:1.2,ease:"power2.out"}))});let n=se(".cmp",i);if(n){let s=se("input",n),r=a=>n.style.setProperty("--p",a+"%");s.addEventListener("input",()=>r(s.value)),Ce||he.fromTo(s,{value:92},{value:50,duration:2.2,delay:.8,ease:"power3.inOut",onUpdate:()=>r(s.value)})}t.t==="3d"&&Jb(i,t)}function Zb(i){return!i.rev||!i.rev.length?"":`<div class="rev"><span>\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629</span><ul>${i.rev.map(t=>`<li>${Zt(t)}</li>`).join("")}</ul>${i.old?"<small>\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0645\u0646 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629\u061B \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0638\u0627\u0647\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A.</small>":""}</div>`}function Jb(i,t){let e=t.k,n=se(".vw",i),s=(l,c,h)=>{se(".iname",i).textContent=l,se(".imat",i).textContent=c||"",se(".in",i).textContent=h,he.fromTo(le(".info > *",i),{opacity:0,y:10},{opacity:1,y:0,stagger:.05,duration:.5})},r=l=>le(".dims b",i).forEach((c,h)=>{let u=l?Math.round([l.x,l.z,l.y][h]):null;if(u==null){c.textContent="\u2014";return}let f={v:0};he.to(f,{v:u,duration:.8,ease:"power2.out",onUpdate:()=>c.textContent=kr(Math.round(f.v))})}),a=async l=>{le(".md",i).forEach(h=>h.classList.toggle("on",h.dataset.mode===l)),le(".chip",i).forEach(h=>h.classList.remove("on"));let c=e.modes&&Object.fromEntries(e.modes);if(c&&l!=="parts"){let h=e.items.find(u=>u.key===(l==="full"?e.full:e.closed));s(c[l],h?h.mat:"","\u0627\u0644\u0646\u0633\u062E\u0629"),r(await as.show(n,[l==="full"?e.full:e.closed]));return}l==="full"&&(s("\u0627\u0644\u0628\u0627\u0642\u0629 \u0645\u0641\u062A\u0648\u062D\u0629","\u0643\u0644 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u0623\u0645\u0627\u0643\u0646\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u063A\u0644\u064A\u0641","\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0643\u0627\u0645\u0644"),r(await as.show(n,[e.full]))),l==="box"&&(s("\u0627\u0644\u062A\u063A\u0644\u064A\u0641 \u0645\u0642\u0641\u0648\u0644",e.box,"\u0627\u0644\u062A\u063A\u0644\u064A\u0641"),r(await as.show(n,[e.closed]))),l==="parts"&&(s("\u0627\u0644\u0642\u0637\u0639 \u0645\u0641\u0643\u0651\u0643\u0629","\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0642\u0637\u0639\u0629 \u0623\u0648 \u0631\u0642\u0645\u0647\u0627 \u0644\u062A\u0639\u0632\u0644\u0647\u0627 \u0648\u062A\u0634\u0648\u0641 \u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627","\u0639\u0631\u0636 \u0645\u0641\u0643\u0651\u0643"),r(null),await as.show(n,e.items.map(h=>h.key),{names:e.items.map(h=>h.name)}))},o=async l=>{let c=e.items[l];le(".md",i).forEach(h=>h.classList.remove("on")),le(".chip",i).forEach((h,u)=>h.classList.toggle("on",u===l)),s(c.name,c.mat,"\u0627\u0644\u0642\u0637\u0639\u0629 "+Hr(l+1)),r(await as.show(n,[c.key]))};if(i.addEventListener("click",l=>{let c=l.target.closest("[data-mode]");c&&a(c.dataset.mode);let h=l.target.closest(".chip");h&&o(+h.dataset.i);let u=l.target.closest("[data-pin]");u&&o(+u.dataset.pin);let f=l.target.closest("[data-z]");f&&as.zoomBy(+f.dataset.z),l.target.closest('[data-act="spin"]')&&as.toggle(),l.target.closest('[data-act="reset"]')&&as.reset()}),n.addEventListener("pick",l=>o(l.detail)),Fl!=null){let l=Fl;Fl=null,o(l)}else a("full")}var Fl=null,Bl=se("#scenes"),vn=-1,Pu=!1,Vs=null;function Kb(i){let t=i.c?i.c.env:"intro";Lu.set(t);let e=["bcover","babout","end"].includes(i.t)?Vb.brand:"#f6f3fa";t==="win"&&i.k&&(e=Gb(i.k.pal[0],.32)),he.to(document.body,{backgroundColor:e,duration:Ce?.01:1.2}),document.body.dataset.env=i.t==="menu"?"menu":t}var Wm=i=>`<svg viewBox="0 0 130 142"><g fill="currentColor">${i%2?'<path d="M0 0h130v28H0z"/><path d="M0 50l130-12v104H0z"/>':'<path d="M0 0h130v86L0 96z"/><path d="M0 108h130v34H0z"/>'}</g></svg>`,Xm='<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><rect x="14" y="32" width="72" height="56" rx="3"/><path d="M14 32h72M38 18l12 14 12-14M30 18h40"/><rect x="43" y="53" width="14" height="14" transform="rotate(45 50 60)"/></svg>',qm=(()=>{let i=document.createElement("div");i.id="jzband",i.innerHTML=Array.from({length:34},(a,o)=>`<i>${Wm(o)}</i>`).join(""),document.body.appendChild(i);let t=document.createElement("div");t.id="jzmarks",t.innerHTML=[0,1,2,3].map(a=>`<b class="m${a}">${Xm}</b>`).join(""),document.body.appendChild(t);let e=document.createElement("div");e.id="jzglow",document.body.appendChild(e);let n=se("#wipe");n.innerHTML=`<div class="wt">${Array.from({length:12},(a,o)=>`<i>${Wm(o)}</i>`).join("")}</div><div class="wl">${Xm}</div>`;let s=.5,r=.5;if(!Ce){let a=he.quickTo(e,"x",{duration:.6,ease:"power3"}),o=he.quickTo(e,"y",{duration:.6,ease:"power3"});addEventListener("pointermove",l=>{s=l.clientX/innerWidth,r=l.clientY/innerHeight,a(l.clientX),o(l.clientY),he.to("#jzmarks b",{x:c=>(s-.5)*(30+c*18),y:c=>(r-.5)*(24+c*14),duration:1.2,ease:"power3",overwrite:"auto"}),he.to(".sc .hvi img, .sc .sv img, .sc .bph, .sc .bside, .sc .vmi",{x:(s-.5)*-18,y:(r-.5)*-12,duration:1,ease:"power3",overwrite:"auto"})}),le("#jzmarks b").forEach((l,c)=>he.to(l,{rotate:c%2?8:-8,yPercent:c%2?6:-6,duration:5+c,repeat:-1,yoyo:!0,ease:"sine.inOut"})),he.to("#jzband i",{yPercent:12,duration:2.2,repeat:-1,yoyo:!0,ease:"sine.inOut",stagger:{each:.08,from:"start"}})}return{pulse(a){document.body.classList.toggle("jzdark",a),!Ce&&(he.fromTo("#jzband i",{yPercent:110},{yPercent:0,duration:.9,ease:"expo.out",stagger:{each:.025,from:"random"},overwrite:!0,onComplete:()=>he.to("#jzband i",{yPercent:12,duration:2.2,repeat:-1,yoyo:!0,ease:"sine.inOut",stagger:.08})}),he.fromTo("#jzmarks b",{scale:.6,opacity:0},{scale:1,opacity:1,duration:1.4,ease:"expo.out",stagger:.1}))},tilt(a){Ce||(le(".door, .kc, .pc, .vc, .card, .part",a).forEach(o=>{o.addEventListener("pointermove",l=>{let c=o.getBoundingClientRect(),h=(l.clientX-c.left)/c.width-.5,u=(l.clientY-c.top)/c.height-.5;he.to(o,{rotateY:h*10,rotateX:-u*10,transformPerspective:900,y:-6,duration:.5,ease:"power3"})}),o.addEventListener("pointerleave",()=>he.to(o,{rotateY:0,rotateX:0,y:0,duration:.8,ease:"elastic.out(1,.5)"}))}),le(".btn",a).forEach(o=>{o.addEventListener("pointermove",l=>{let c=o.getBoundingClientRect();he.to(o,{x:(l.clientX-c.left-c.width/2)*.25,y:(l.clientY-c.top-c.height/2)*.35,duration:.4})}),o.addEventListener("pointerleave",()=>he.to(o,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))}),le("h1 .w, h2 .w",a).forEach(o=>o.addEventListener("pointerenter",()=>he.fromTo(o,{color:"#9b5de0"},{color:"",duration:1.2}))))}}})();function jb(i){let t=se("#wipe");return t.className="w-"+i,Ce?Promise.resolve():new Promise(e=>{he.timeline({onComplete:e}).set(t,{display:"block"}).fromTo(t,{clipPath:"inset(0 0 0 100%)"},{clipPath:"inset(0 0 0 0%)",duration:.55,ease:"power3.inOut"}).fromTo(le(".wt i",t),{yPercent:120},{yPercent:0,duration:.5,ease:"expo.out",stagger:.03},"<.2").fromTo(se(".wl",t),{scale:.3,rotate:-20,opacity:0},{scale:1,rotate:0,opacity:1,duration:.55,ease:"back.out(2)"},"<").add(()=>e()).to(t,{clipPath:"inset(0 100% 0 0)",duration:.6,ease:"power3.inOut"},"+=.15").set(t,{display:"none"})})}async function Yn(i,t={}){if(i=Math.max(0,Math.min(Rn.length-1,i)),i===vn||Pu)return;Pu=!0;let e=Rn[i],n=Rn[vn],s=Bl.firstElementChild,r=i>vn?1:-1,a=e.c?e.c.env:"intro",o=n?n.c?n.c.env:"intro":null;s&&await new Promise(c=>he.to(s,{opacity:0,x:r*60,filter:"blur(6px)",duration:Ce?.01:.45,ease:"power2.in",onComplete:c})),s&&s.remove(),n&&a!==o&&e.t==="col"&&await jb("brand"),vn=i,Kb(e);let l=Hb($m[e.t](e));Bl.appendChild(l),he.set(l,{opacity:1}),Yb(l,e,r),Qb(e),qm.pulse(["bcover","babout","end"].includes(e.t)),qm.tilt(l);try{history.replaceState(null,"","#"+i)}catch{}Pu=!1,Vs&&Zm()}function Qb(i){se("#prog i").style.width=vn/(Rn.length-1)*100+"%";let t=[i.c?i.c.ar:i.t==="menu"?"\u0627\u0644\u0645\u0639\u0631\u0636":"",i.k?i.k.name:"",i.k?Ru[i.t]:""].filter(Boolean);se("#crumb").innerHTML=t.map(Zt).join("<i>\xB7</i>");let e=se("#steps");e.innerHTML=i.k?i.steps.map(n=>`<button class="${n===i.t?"on":""}" data-go="${Vr[i.k.id]+i.steps.indexOf(n)}" title="${Ru[n]}"><span>${Ru[n]}</span></button>`).join(""):"",document.body.classList.toggle("light",!["bcover","babout","end"].includes(i.t))}function Zm(){clearTimeout(Vs);let i=Rn[vn];Vs=setTimeout(()=>{vn<Rn.length-1?Yn(vn+1):Hs()},i.t==="3d"?14e3:i.t==="intro"?6500:8e3)}function Ym(){Vs=1,se("#auto").classList.add("on"),se("#auto").setAttribute("aria-pressed","true"),Zm()}function Hs(){clearTimeout(Vs),Vs=null,se("#auto").classList.remove("on"),se("#auto").setAttribute("aria-pressed","false")}function tS(i,t){let e=se("#lb"),n=t,s=()=>{se("img",e).src=i.photos[n].src,se("figcaption",e).textContent=i.photos[n].cap,e.classList.remove("zoom")};s(),e.classList.add("open"),he.fromTo(se("figure",e),{scale:.94,opacity:0},{scale:1,opacity:1,duration:.5,ease:"expo.out"}),e.onclick=r=>{if(r.target.closest(".lbx")){e.classList.remove("open");return}if(r.target.closest(".lbn")){n=(n+1)%i.photos.length,s();return}if(r.target.closest(".lbp")){n=(n-1+i.photos.length)%i.photos.length,s();return}r.target.tagName==="IMG"?e.classList.toggle("zoom"):r.target===e&&e.classList.remove("open")},e.onpointermove=r=>{if(!e.classList.contains("zoom"))return;let a=se("img",e),o=e.getBoundingClientRect();a.style.transformOrigin=`${r.clientX/o.width*100}% ${r.clientY/o.height*100}%`}}document.addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t){Hs(),Yn(+t.dataset.go),se("#toc").classList.remove("open");return}let e=i.target.closest("[data-act]");if(e){let r=e.dataset.act;if(r==="next"&&Yn(vn+1),r==="prev"&&Yn(vn-1),r==="home"&&(Hs(),Yn(Iu)),r==="toc"&&se("#toc").classList.toggle("open"),r==="tour"&&(Yn(2),Ym()),r==="auto"&&(Vs?Hs():Ym()),r==="fs"){let a=document.documentElement;document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(a.requestFullscreen||a.webkitRequestFullscreen||(()=>{})).call(a)}if(r==="motion"){Ce=!Ce;try{localStorage.setItem("jz-rm",Ce?"1":"0")}catch{}e.classList.toggle("on",Ce),Lu.reduce()}return}let n=i.target.closest("[data-item]");if(n){let r=Rn[vn];Fl=+n.dataset.item,Yn(Vr[r.k.id]+r.steps.indexOf("3d"));return}let s=i.target.closest("[data-lb]");s&&tS(Rn[vn].k,+s.dataset.lb)});addEventListener("keydown",i=>{if(se("#lb").classList.contains("open")){i.key==="Escape"&&se("#lb").classList.remove("open");return}(i.key==="ArrowLeft"||i.key==="PageDown"||i.key===" ")&&(i.preventDefault(),Hs(),Yn(vn+1)),(i.key==="ArrowRight"||i.key==="PageUp")&&(Hs(),Yn(vn-1)),i.key==="Home"&&Yn(Iu),i.key==="Escape"&&se("#toc").classList.remove("open")});var Br=null;Bl.addEventListener("pointerdown",i=>{if(i.target.closest(".cv,.cmp,input,.rail,.pg")){Br=null;return}Br=[i.clientX,i.clientY]});Bl.addEventListener("pointerup",i=>{if(!Br)return;let t=i.clientX-Br[0],e=i.clientY-Br[1];Br=null,Math.abs(t)>60&&Math.abs(t)>Math.abs(e)*1.4&&(Hs(),Yn(vn+(t>0?1:-1)))});document.addEventListener("pointermove",i=>{if(Ce)return;let t=i.target.closest&&i.target.closest(".mag");if(!t)return;let e=t.getBoundingClientRect();he.to(t,{x:(i.clientX-e.left-e.width/2)*.25,y:(i.clientY-e.top-e.height/2)*.35,duration:.4,ease:"power3.out"})});document.addEventListener("pointerout",i=>{let t=i.target.closest&&i.target.closest(".mag");t&&!t.contains(i.relatedTarget)&&he.to(t,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"})});se("#toc .tl").innerHTML=tn.cols.map(i=>`<div class="tc"><button class="tch" data-go="${zl[i.id]}"><span>${i.n}</span>${Zt(i.ar)}<em>${Zt(i.en)}</em></button>
  ${i.kits.map(t=>`<button class="tk" data-go="${Vr[t]}">${si(tn.kits[t].thumb)}<span>${Zt(tn.kits[t].name)}</span></button>`).join("")}</div>`).join("");document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||(se('[data-act="fs"]').style.display="none");se('[data-act="motion"]').classList.toggle("on",Ce);(async()=>{try{await document.fonts.load("40px AlDonya")}catch{}Lu.start();let i=parseInt(location.hash.slice(1));document.body.classList.add("ready"),Yn(isNaN(i)?0:i)})();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.12.5
   * https://gsap.com
   *
   * @license Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.12.5
   * https://gsap.com
   *
   * Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
