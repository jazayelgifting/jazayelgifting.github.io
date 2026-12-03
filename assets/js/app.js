(()=>{function mi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Uu(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var bn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ks={duration:.5,overwrite:!1,delay:0},Kl,nn,ve,On=1e8,ge=1/On,kl=Math.PI*2,km=kl/4,Hm=0,Nu=Math.sqrt,Vm=Math.cos,Gm=Math.sin,Fe=function(t){return typeof t=="string"},Ce=function(t){return typeof t=="function"},_i=function(t){return typeof t=="number"},Ja=function(t){return typeof t>"u"},li=function(t){return typeof t=="object"},Mn=function(t){return t!==!1},jl=function(){return typeof window<"u"},Ha=function(t){return Ce(t)||Fe(t)},Ou=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},sn=Array.isArray,Hl=/(?:-?\.?\d|\.)+/gi,Ql=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,tc=/[+-]=-?[.\d]+/,Fu=/[^,'"\[\]\s]+/gi,Wm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Se,ai,Vl,ec,Rn={},Xa={},Bu,zu=function(t){return(Xa=us(t,Rn))&&rn},Ka=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Gr=function(t,e){return!e&&console.warn(t)},ku=function(t,e){return t&&(Rn[t]=e)&&Xa&&(Xa[t]=e)||Rn},Wr=function(){return 0},Xm={suppressEvents:!0,isStart:!0,kill:!1},Va={suppressEvents:!0,kill:!1},qm={suppressEvents:!0},nc={},Ui=[],Gl={},Hu,vn={},Ul={},Au=30,Ga=[],ic="",sc=function(t){var e=t[0],n,s;if(li(e)||Ce(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Ga.length;s--&&!Ga[s].targetTest(e););n=Ga[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new oc(t[s],n)))||t.splice(s,1);return t},Ni=function(t){return t._gsap||sc(Fn(t))[0]._gsap},rc=function(t,e,n){return(n=t[e])&&Ce(n)?t[e]():Ja(n)&&t.getAttribute&&t.getAttribute(e)||n},dn=function(t,e){return(t=t.split(",")).forEach(e)||t},Pe=function(t){return Math.round(t*1e5)/1e5||0},We=function(t){return Math.round(t*1e7)/1e7||0},ds=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},Ym=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},qa=function(){var t=Ui.length,e=Ui.slice(0),n,s;for(Gl={},Ui.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Vu=function(t,e,n,s){Ui.length&&!nn&&qa(),t.render(e,n,s||nn&&e<0&&(t._initted||t._startAt)),Ui.length&&!nn&&qa()},Gu=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Fu).length<2?e:Fe(t)?t.trim():t},Wu=function(t){return t},Bn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},$m=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},us=function(t,e){for(var n in e)t[n]=e[n];return t},Ru=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=li(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Ya=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},kr=function(t){var e=t.parent||Se,n=t.keyframes?$m(sn(t.keyframes)):Bn;if(Mn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Zm=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},Xu=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=a,e.parent=e._dp=t,e},ja=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},Oi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ls=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Jm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Wl=function(t,e,n,s){return t._startAt&&(nn?t._startAt.revert(Va):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},Km=function i(t){return!t||t._ts&&i(t.parent)},Cu=function(t){return t._repeat?Hs(t._tTime,t=t.duration()+t._rDelay)*t:0},Hs=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},$a=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Qa=function(t){return t._end=We(t._start+(t._tDur/Math.abs(t._ts||t._rts||ge)||0))},to=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=We(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Qa(t),n._dirty||ls(n,t)),t},qu=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=$a(t.rawTime(),e),(!e._dur||Yr(0,e.totalDuration(),n)-e._tTime>ge)&&e.render(n,!0)),ls(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ge}},oi=function(t,e,n,s){return e.parent&&Oi(e),e._start=We((_i(n)?n:n||t!==Se?Nn(t,n,e):t._time)+e._delay),e._end=We(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Xu(t,e,"_first","_last",t._sort?"_start":0),Xl(e)||(t._recent=e),s||qu(t,e),t._ts<0&&to(t,t._tTime),t},Yu=function(t,e){return(Rn.ScrollTrigger||Ka("scrollTrigger",e))&&Rn.ScrollTrigger.create(e,t)},$u=function(t,e,n,s,r){if(hc(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!nn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Hu!==yn.frame)return Ui.push(t),t._lazy=[r,s],1},jm=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Xl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Qm=function(t,e,n,s){var r=t.ratio,a=e<0||!e&&(!t._start&&jm(t)&&!(!t._initted&&Xl(t))||(t._ts<0||t._dp._ts<0)&&!Xl(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=Yr(0,t._tDur,e),h=Hs(l,o),t._yoyo&&h&1&&(a=1-a),h!==Hs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||nn||s||t._zTime===ge||!e&&t._zTime){if(!t._initted&&$u(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?ge:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Wl(t,e,n,!0),t._onUpdate&&!n&&An(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&An(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Oi(t,1),!n&&!nn&&(An(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},t0=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},Vs=function(t,e,n,s){var r=t._repeat,a=We(e)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:We(a*(r+1)+t._rDelay*r):a,o>0&&!s&&to(t,t._tTime=t._tDur*o),t.parent&&Qa(t),n||ls(t.parent,t),t},Pu=function(t){return t instanceof Ze?ls(t):Vs(t,t._dur)},e0={_start:0,endTime:Wr,totalDuration:Wr},Nn=function i(t,e,n){var s=t.labels,r=t._recent||e0,a=t.duration()>=On?r.endTime(!1):t._dur,o,l,c;return Fe(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in s||(s[e]=a),s[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(sn(n)?n[0]:n).totalDuration()),o>1?i(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Hr=function(t,e,n){var s=_i(e[1]),r=(s?2:1)+(t<2?0:1),a=e[r],o,l;if(s&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Mn(l.vars.inherit)&&l.parent;a.immediateRender=Mn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new De(e[0],a,e[r+1])},Fi=function(t,e){return t||t===0?e(t):e},Yr=function(t,e,n){return n<t?t:n>e?e:n},Je=function(t,e){return!Fe(t)||!(e=Wm.exec(t))?"":e[1]},n0=function(t,e,n){return Fi(n,function(s){return Yr(t,e,s)})},ql=[].slice,Zu=function(t,e){return t&&li(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&li(t[0]))&&!t.nodeType&&t!==ai},i0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return Fe(s)&&!e||Zu(s,1)?(r=n).push.apply(r,Fn(s)):n.push(s)})||n},Fn=function(t,e,n){return ve&&!e&&ve.selector?ve.selector(t):Fe(t)&&!n&&(Vl||!Gs())?ql.call((e||ec).querySelectorAll(t),0):sn(t)?i0(t,n):Zu(t)?ql.call(t,0):t?[t]:[]},Yl=function(t){return t=Fn(t)[0]||Gr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Fn(e,n.querySelectorAll?n:n===t?Gr("Invalid scope")||ec.createElement("div"):t)}},Ju=function(t){return t.sort(function(){return .5-Math.random()})},Ku=function(t){if(Ce(t))return t;var e=li(t)?t:{each:t},n=cs(e.ease),s=e.from||0,r=parseFloat(e.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,c=e.axis,h=s,u=s;return Fe(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(h=s[0],u=s[1]),function(f,d,g){var _=(g||e).length,p=a[_],m,v,x,M,E,S,T,I,y;if(!p){if(y=e.grid==="auto"?0:(e.grid||[1,On])[1],!y){for(T=-On;T<(T=g[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(p=a[_]=[],m=l?Math.min(y,_)*h-.5:s%y,v=y===On?0:l?_*u/y-.5:s/y|0,T=0,I=On,S=0;S<_;S++)x=S%y-m,M=v-(S/y|0),p[S]=E=c?Math.abs(c==="y"?M:x):Nu(x*x+M*M),E>T&&(T=E),E<I&&(I=E);s==="random"&&Ju(p),p.max=T-I,p.min=I,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(s==="edges"?-1:1),p.b=_<0?r-_:r,p.u=Je(e.amount||e.each)||0,n=n&&_<0?of(n):n}return _=(p[f]-p.min)/p.max||0,We(p.b+(n?n(_):_)*p.v)+p.u}},$l=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=We(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(_i(n)?0:Je(n))}},ju=function(t,e){var n=sn(t),s,r;return!n&&li(t)&&(s=n=t.radius||On,t.values?(t=Fn(t.values),(r=!_i(t[0]))&&(s*=s)):t=$l(t.increment)),Fi(e,n?Ce(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=On,h=0,u=t.length,f,d;u--;)r?(f=t[u].x-o,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-o),f<c&&(c=f,h=u);return h=!s||c<=s?t[h]:a,r||h===a||_i(a)?h:h+Je(a)}:$l(t))},Qu=function(t,e,n,s){return Fi(sn(t)?!e:n===!0?!!(n=0):!s,function(){return sn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},s0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,a){return a(r)},s)}},r0=function(t,e){return function(n){return t(parseFloat(n))+(e||Je(n))}},a0=function(t,e,n){return ef(t,e,0,1,n)},tf=function(t,e,n){return Fi(n,function(s){return t[~~e(s)]})},o0=function i(t,e,n){var s=e-t;return sn(t)?tf(t,i(0,t.length),e):Fi(n,function(r){return(s+(r-t)%s)%s+t})},l0=function i(t,e,n){var s=e-t,r=s*2;return sn(t)?tf(t,i(0,t.length-1),e):Fi(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},Ws=function(t){for(var e=0,n="",s,r,a,o;~(s=t.indexOf("random(",e));)a=t.indexOf(")",s),o=t.charAt(s+7)==="[",r=t.substr(s+7,a-s-7).match(o?Fu:Hl),n+=t.substr(e,s-e)+Qu(o?r:+r[0],o?0:+r[1],+r[2]||1e-5),e=a+1;return n+t.substr(e,t.length-e)},ef=function(t,e,n,s,r){var a=e-t,o=s-n;return Fi(r,function(l){return n+((l-t)/a*o||0)})},c0=function i(t,e,n,s){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var a=Fe(t),o={},l,c,h,u,f;if(n===!0&&(s=1)&&(n=null),a)t={p:t},e={p:e};else if(sn(t)&&!sn(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(g){g*=u;var _=Math.min(f,~~g);return h[_](g-_)},n=e}else s||(t=us(sn(t)?[]:{},t));if(!h){for(l in e)lc.call(o,t,l,"get",e[l]);r=function(g){return dc(g,o)||(a?t.p:t)}}}return Fi(n,r)},Iu=function(t,e,n){var s=t.labels,r=On,a,o,l;for(a in s)o=s[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},An=function(t,e,n){var s=t.vars,r=s[e],a=ve,o=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Ui.length&&qa(),o&&(ve=o),h=l?r.apply(c,l):r.call(c),ve=a,h},Br=function(t){return Oi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!nn),t.progress()<1&&An(t,"onInterrupt"),t},zs,nf=[],sf=function(t){if(t)if(t=!t.name&&t.default||t,jl()||t.headless){var e=t.name,n=Ce(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Wr,render:dc,add:lc,kill:T0,modifier:E0,rawVars:0},a={targetTest:0,get:0,getSetter:eo,aliases:{},register:0};if(Gs(),t!==s){if(vn[e])return;Bn(s,Bn(Ya(t,r),a)),us(s.prototype,us(r,Ya(t,a))),vn[s.prop=e]=s,t.targetTest&&(Ga.push(s),nc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}ku(e,s),t.register&&t.register(rn,s,pn)}else nf.push(t)},fe=255,zr={aqua:[0,fe,fe],lime:[0,fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,fe],navy:[0,0,128],white:[fe,fe,fe],olive:[128,128,0],yellow:[fe,fe,0],orange:[fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[fe,0,0],pink:[fe,192,203],cyan:[0,fe,fe],transparent:[fe,fe,fe,0]},Nl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*fe+.5|0},rf=function(t,e,n){var s=t?_i(t)?[t>>16,t>>8&fe,t&fe]:0:zr.black,r,a,o,l,c,h,u,f,d,g;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),zr[t])s=zr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&fe,s&fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&fe,t&fe]}else if(t.substr(0,3)==="hsl"){if(s=g=t.match(Hl),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,s.length>3&&(s[3]*=1),s[0]=Nl(l+1/3,r,a),s[1]=Nl(l,r,a),s[2]=Nl(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(Ql),n&&s.length<4&&(s[3]=1),s}else s=t.match(Hl)||zr.transparent;s=s.map(Number)}return e&&!g&&(r=s[0]/fe,a=s[1]/fe,o=s[2]/fe,u=Math.max(r,a,o),f=Math.min(r,a,o),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===r?(a-o)/d+(a<o?6:0):u===a?(o-r)/d+2:(r-a)/d+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},af=function(t){var e=[],n=[],s=-1;return t.split(gi).forEach(function(r){var a=r.match(fs)||[];e.push.apply(e,a),n.push(s+=a.length+1)}),e.c=n,e},Lu=function(t,e,n){var s="",r=(t+s).match(gi),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!r)return t;if(r=r.map(function(f){return(f=rf(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=af(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(gi,"1").split(fs),u=c.length-1;o<u;o++)s+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(gi),u=c.length-1;o<u;o++)s+=c[o]+r[o];return s+c[u]},gi=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in zr)i+="|"+t+"\\b";return new RegExp(i+")","gi")}(),h0=/hsl[a]?\(/,ac=function(t){var e=t.join(" "),n;if(gi.lastIndex=0,gi.test(e))return n=h0.test(e),t[1]=Lu(t[1],n),t[0]=Lu(t[0],n,af(t[1])),!0},Xr,yn=function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,a=r,o=[],l,c,h,u,f,d,g=function _(p){var m=i()-s,v=p===!0,x,M,E,S;if((m>t||m<0)&&(n+=m-e),s+=m,E=s-n,x=E-a,(x>0||v)&&(S=++u.frame,f=E-u.time*1e3,u.time=E=E/1e3,a+=x+(x>=r?4:r-x),M=1),v||(l=c(_)),M)for(d=0;d<o.length;d++)o[d](E,f,S,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Bu&&(!Vl&&jl()&&(ai=Vl=window,ec=ai.document||{},Rn.gsap=rn,(ai.gsapVersions||(ai.gsapVersions=[])).push(rn.version),zu(Xa||ai.GreenSockGlobals||!ai.gsap&&ai||{}),nf.forEach(sf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,a-u.time*1e3+1|0)},Xr=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Xr=0,c=Wr},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),a=u.time*1e3+r},add:function(p,m,v){var x=m?function(M,E,S,T){p(M,E,S,T),u.remove(x)}:p;return u.remove(p),o[v?"unshift":"push"](x),Gs(),x},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&d>=m&&d--},_listeners:o},u}(),Gs=function(){return!Xr&&yn.wake()},ae={},u0=/^[\d.\-M][\d.\-,\s]/,f0=/["']/g,d0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[s]=isNaN(c)?c.replace(f0,"").trim():+c,s=l.substr(o+1).trim();return e},p0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},m0=function(t){var e=(t+"").split("("),n=ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[d0(e[1])]:p0(t).split(",").map(Gu)):ae._CE&&u0.test(t)?ae._CE("",t):n},of=function(t){return function(e){return 1-t(1-e)}},lf=function i(t,e){for(var n=t._first,s;n;)n instanceof Ze?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(s=n._ease,n._ease=n._yEase,n._yEase=s,n._yoyo=e)),n=n._next},cs=function(t,e){return t&&(Ce(t)?t:ae[t]||m0(t))||e},ps=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},a;return dn(t,function(o){ae[o]=Rn[o]=r,ae[a=o.toLowerCase()]=n;for(var l in r)ae[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ae[o+"."+l]=r[l]}),r},cf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Ol=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/kl*(Math.asin(1/s)||0),o=function(h){return h===1?1:s*Math.pow(2,-10*h)*Gm((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:cf(o);return r=kl/r,l.config=function(c,h){return i(t,c,h)},l},Fl=function i(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:cf(n);return s.config=function(r){return i(t,r)},s};dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;ps(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ae.Linear.easeNone=ae.none=ae.Linear.easeIn;ps("Elastic",Ol("in"),Ol("out"),Ol());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(o){return o<e?i*o*o:o<n?i*Math.pow(o-1.5/t,2)+.75:o<s?i*(o-=2.25/t)*o+.9375:i*Math.pow(o-2.625/t,2)+.984375};ps("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ps("Expo",function(i){return i?Math.pow(2,10*(i-1)):0});ps("Circ",function(i){return-(Nu(1-i*i)-1)});ps("Sine",function(i){return i===1?1:-Vm(i*km)+1});ps("Back",Fl("in"),Fl("out"),Fl());ae.SteppedEase=ae.steps=Rn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,a=1-ge;return function(o){return((s*Yr(0,a,o)|0)+r)*n}}};ks.ease=ae["quad.out"];dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return ic+=i+","+i+"Params,"});var oc=function(t,e){this.id=Hm++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:rc,this.set=e?e.getSetter:eo},qr=function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Vs(this,+e.duration,1,1),this.data=e.data,ve&&(this._ctx=ve,ve.data.push(this)),Xr||yn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Vs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Gs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(to(this,n),!r._dp||r.parent||qu(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===ge||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Vu(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Cu(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Cu(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Hs(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-ge?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?$a(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ge?0:this._rts,this.totalTime(Yr(-Math.abs(this._delay),this._tDur,r),s!==!1),Qa(this),Jm(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Gs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ge&&(this._tTime-=ge)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&oi(s,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Mn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$a(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=qm);var s=nn;return nn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),nn=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Pu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,Pu(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(Nn(this,n),Mn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,Mn(s))},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ge:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ge,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-ge)},t.eventCallback=function(n,s,r){var a=this.vars;return arguments.length>1?(s?(a[n]=s,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete a[n],this):a[n]},t.then=function(n){var s=this;return new Promise(function(r){var a=Ce(n)?n:Wu,o=function(){var c=s.then;s.then=null,Ce(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=c),r(a),s.then=c};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?o():s._prom=o})},t.kill=function(){Br(this)},i}();Bn(qr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ge,_prom:0,_ps:!1,_rts:1});var Ze=function(i){Uu(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Mn(n.sortChildren),Se&&oi(n.parent||Se,mi(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Yu(mi(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,a){return Hr(0,arguments,this),this},e.from=function(s,r,a){return Hr(1,arguments,this),this},e.fromTo=function(s,r,a,o){return Hr(2,arguments,this),this},e.set=function(s,r,a){return r.duration=0,r.parent=this,kr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new De(s,r,Nn(this,a),1),this},e.call=function(s,r,a){return oi(this,De.delayedCall(0,s,r),a)},e.staggerTo=function(s,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new De(s,a,Nn(this,l)),this},e.staggerFrom=function(s,r,a,o,l,c,h){return a.runBackwards=1,kr(a).immediateRender=Mn(a.immediateRender),this.staggerTo(s,r,a,o,l,c,h)},e.staggerFromTo=function(s,r,a,o,l,c,h,u){return o.startAt=a,kr(o).immediateRender=Mn(o.immediateRender),this.staggerTo(s,r,o,l,c,h,u)},e.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:We(s),u=this._zTime<0!=s<0&&(this._initted||!c),f,d,g,_,p,m,v,x,M,E,S,T;if(this!==Se&&h>l&&s>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,s+=this._time-o),f=h,M=this._start,x=this._ts,m=!x,u&&(c||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(S=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,a);if(f=We(h%p),h===l?(_=this._repeat,f=c):(_=~~(h/p),_&&_===h/p&&(f=c,_--),f>c&&(f=c)),E=Hs(this._tTime,p),!o&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),S&&_&1&&(f=c-f,T=1),_!==E&&!this._lock){var I=S&&E&1,y=I===(S&&_&1);if(_<E&&(I=!I),o=I?0:h%c?c:h,this._lock=1,this.render(o||(T?0:We(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&An(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=I?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;lf(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=t0(this,We(o),We(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&f&&!r&&!_&&(An(this,"onStart"),this._tTime!==h))return this;if(f>=o&&s>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,a),f!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=-ge);break}}d=g}else{d=this._last;for(var A=s<0?s:f;d;){if(g=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,r,a||nn&&(d._initted||d._startAt)),f!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=A?-ge:ge);break}}d=g}}if(v&&!r&&(this.pause(),v.render(f>=o?0:-ge)._zTime=f>=o?1:-1,this._ts))return this._start=M,Qa(this),this.render(s,r,a);this._onUpdate&&!r&&An(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Oi(this,1),!r&&!(s<0&&!o)&&(h||o||!l)&&(An(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var a=this;if(_i(r)||(r=Nn(this,r,s)),!(s instanceof qr)){if(sn(s))return s.forEach(function(o){return a.add(o,r)}),this;if(Fe(s))return this.addLabel(s,r);if(Ce(s))s=De.delayedCall(0,s);else return this}return this!==s?oi(this,s,r):this},e.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-On);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof De?r&&l.push(c):(a&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},e.remove=function(s){return Fe(s)?this.removeLabel(s):Ce(s)?this.killTweensOf(s):(ja(this,s),s===this._recent&&(this._recent=this._last),ls(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=We(yn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=Nn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,a){var o=De.delayedCall(0,r||Wr,a);return o.data="isPause",this._hasPause=1,oi(this,o,Nn(this,s))},e.removePause=function(s){var r=this._first;for(s=Nn(this,s);r;)r._start===s&&r.data==="isPause"&&Oi(r),r=r._next},e.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)Di!==o[l]&&o[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var a=[],o=Fn(s),l=this._first,c=_i(r),h;l;)l instanceof De?Ym(l._targets,o)&&(c?(!Di||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(s,r){r=r||{};var a=this,o=Nn(a,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,g=De.to(a,Bn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||ge,onStart:function(){if(a.pause(),!d){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&Vs(g,p,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,u||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(s,r,a){return this.tweenTo(r,Bn({startAt:{time:Nn(this,s)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Iu(this,Nn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Iu(this,Nn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+ge)},e.shiftChildren=function(s,r,a){a===void 0&&(a=0);for(var o=this._first,l=this.labels,c;o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=s);return ls(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),ls(this)},e.totalDuration=function(s){var r=0,a=this,o=a._last,l=On,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,oi(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=h/a._ts,a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Vs(a,a===Se&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(Se._ts&&(Vu(Se,$a(s,Se)),Hu=yn.frame),yn.frame>=Au){Au+=bn.autoSleep||120;var r=Se._first;if((!r||!r._ts)&&bn.autoSleep&&yn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||yn.sleep()}}},t}(qr);Bn(Ze.prototype,{_lock:0,_hasPause:0,_forcing:0});var g0=function(t,e,n,s,r,a,o){var l=new pn(this._pt,t,e,0,1,fc,null,r),c=0,h=0,u,f,d,g,_,p,m,v;for(l.b=n,l.e=s,n+="",s+="",(m=~s.indexOf("random("))&&(s=Ws(s)),a&&(v=[n,s],a(v,t,e),n=v[0],s=v[1]),f=n.match(Dl)||[];u=Dl.exec(s);)g=u[0],_=s.substring(c,u.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:g.charAt(1)==="="?ds(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=Dl.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=o,(tc.test(s)||m)&&(l.e=0),this._pt=l,l},lc=function(t,e,n,s,r,a,o,l,c,h){Ce(s)&&(s=s(r||0,t,a));var u=t[e],f=n!=="get"?n:Ce(u)?c?t[e.indexOf("set")||!Ce(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=Ce(u)?c?M0:ff:uc,g;if(Fe(s)&&(~s.indexOf("random(")&&(s=Ws(s)),s.charAt(1)==="="&&(g=ds(f,s)+(Je(f)||0),(g||g===0)&&(s=g))),!h||f!==s||Zl)return!isNaN(f*s)&&s!==""?(g=new pn(this._pt,t,e,+f||0,s-(f||0),typeof u=="boolean"?S0:df,0,d),c&&(g.fp=c),o&&g.modifier(o,this,t),this._pt=g):(!u&&!(e in t)&&Ka(e,s),g0.call(this,t,e,f,s,d,l||bn.stringFilter,c))},_0=function(t,e,n,s,r){if(Ce(t)&&(t=Vr(t,r,e,n,s)),!li(t)||t.style&&t.nodeType||sn(t)||Ou(t))return Fe(t)?Vr(t,r,e,n,s):t;var a={},o;for(o in t)a[o]=Vr(t[o],r,e,n,s);return a},cc=function(t,e,n,s,r,a){var o,l,c,h;if(vn[t]&&(o=new vn[t]).init(r,o.rawVars?e[t]:_0(e[t],s,r,a,n),n,s,a)!==!1&&(n._pt=l=new pn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==zs))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Di,Zl,hc=function i(t,e,n){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,f=s.keyframes,d=s.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,v=m&&m.data==="nested"?m.vars.targets:p,x=t._overwrite==="auto"&&!Kl,M=t.timeline,E,S,T,I,y,A,N,V,J,L,F,k,Z;if(M&&(!f||!r)&&(r="none"),t._ease=cs(r,ks.ease),t._yEase=u?of(cs(u===!0?r:u,ks.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!M&&!!s.runBackwards,!M||f&&!s.stagger){if(V=p[0]?Ni(p[0]).harness:0,k=V&&s[V.prop],E=Ya(s,nc),_&&(_._zTime<0&&_.progress(1),e<0&&h&&o&&!d?_.render(-1,!0):_.revert(h&&g?Va:Xm),_._lazy=0),a){if(Oi(t._startAt=De.set(p,Bn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&Mn(l),startAt:null,delay:0,onUpdate:c&&function(){return An(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn||!o&&!d)&&t._startAt.revert(Va),o&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(o=!1),T=Bn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Mn(l),immediateRender:o,stagger:0,parent:m},E),k&&(T[V.prop]=k),Oi(t._startAt=De.set(p,T)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn?t._startAt.revert(Va):t._startAt.render(-1,!0)),t._zTime=e,!o)i(t._startAt,ge,ge);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Mn(l)||l&&!g,S=0;S<p.length;S++){if(y=p[S],N=y._gsap||sc(p)[S]._gsap,t._ptLookup[S]=L={},Gl[N.id]&&Ui.length&&qa(),F=v===p?S:v.indexOf(y),V&&(J=new V).init(y,k||E,t,F,v)!==!1&&(t._pt=I=new pn(t._pt,y,J.name,0,1,J.render,J,0,J.priority),J._props.forEach(function(Q){L[Q]=I}),J.priority&&(A=1)),!V||k)for(T in E)vn[T]&&(J=cc(T,E,t,F,y,v))?J.priority&&(A=1):L[T]=I=lc.call(t,y,T,"get",E[T],F,v,0,s.stringFilter);t._op&&t._op[S]&&t.kill(y,t._op[S]),x&&t._pt&&(Di=t,Se.killTweensOf(y,L,t.globalTime(e)),Z=!t.parent,Di=0),t._pt&&l&&(Gl[N.id]=1)}A&&pc(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Z,f&&e<=0&&M.render(On,!0,!0)},x0=function(t,e,n,s,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Zl=1,t.vars[e]="+=0",hc(t,o),Zl=0,l?Gr(e+" not eligible for reset"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=Pe(n)+Je(u.e)),u.b&&(u.b=h.s+Je(u.b))},v0=function(t,e){var n=t[0]?Ni(t[0]).harness:0,s=n&&n.aliases,r,a,o,l;if(!s)return e;r=us({},e);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},y0=function(t,e,n,s){var r=e.ease||s||"power1.inOut",a,o;if(sn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Vr=function(t,e,n,s,r){return Ce(t)?t.call(e,n,s,r):Fe(t)&&~t.indexOf("random(")?Ws(t):t},hf=ic+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",uf={};dn(hf+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return uf[i]=1});var De=function(i){Uu(t,i);function t(n,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=i.call(this,a?s:kr(s))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,v=s.parent||Se,x=(sn(n)||Ou(n)?_i(n[0]):"length"in s)?[n]:Fn(n),M,E,S,T,I,y,A,N;if(o._targets=x.length?sc(x):Gr("GSAP target "+n+" not found. https://gsap.com",!bn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,g||f||Ha(c)||Ha(h)){if(s=o.vars,M=o.timeline=new Ze({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:x}),M.kill(),M.parent=M._dp=mi(o),M._start=0,f||Ha(c)||Ha(h)){if(T=x.length,A=f&&Ku(f),li(f))for(I in f)~hf.indexOf(I)&&(N||(N={}),N[I]=f[I]);for(E=0;E<T;E++)S=Ya(s,uf),S.stagger=0,m&&(S.yoyoEase=m),N&&us(S,N),y=x[E],S.duration=+Vr(c,mi(o),E,y,x),S.delay=(+Vr(h,mi(o),E,y,x)||0)-o._delay,!f&&T===1&&S.delay&&(o._delay=h=S.delay,o._start+=h,S.delay=0),M.to(y,S,A?A(E,y,x):0),M._ease=ae.none;M.duration()?c=h=0:o.timeline=0}else if(g){kr(Bn(M.vars.defaults,{ease:"none"})),M._ease=cs(g.ease||s.ease||"none");var V=0,J,L,F;if(sn(g))g.forEach(function(k){return M.to(x,k,">")}),M.duration();else{S={};for(I in g)I==="ease"||I==="easeEach"||y0(I,g[I],S,g.easeEach);for(I in S)for(J=S[I].sort(function(k,Z){return k.t-Z.t}),V=0,E=0;E<J.length;E++)L=J[E],F={ease:L.e,duration:(L.t-(E?J[E-1].t:0))/100*c},F[I]=L.v,M.to(x,F,V),V+=F.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return d===!0&&!Kl&&(Di=mi(o),Se.killTweensOf(x),Di=0),oi(v,mi(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(u||!c&&!g&&o._start===We(v._time)&&Mn(u)&&Km(mi(o))&&v.data!=="nested")&&(o._tTime=-ge,o.render(Math.max(0,-h)||0)),p&&Yu(mi(o),p),o}var e=t.prototype;return e.render=function(s,r,a){var o=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-ge&&!h?l:s<ge?0:s,f,d,g,_,p,m,v,x,M;if(!c)Qm(this,s,r,a);else if(u!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(f=u,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,a);if(f=We(u%_),u===l?(g=this._repeat,f=c):(g=~~(u/_),g&&g===We(u/_)&&(f=c,g--),f>c&&(f=c)),m=this._yoyo&&g&1,m&&(M=this._yEase,f=c-f),p=Hs(this._tTime,_),f===o&&!a&&this._initted&&g===p)return this._tTime=u,this;g!==p&&(x&&this._yEase&&lf(x,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=a=1,this.render(We(_*g),!0).invalidate()._lock=0))}if(!this._initted){if($u(this,h?s:f,a,r,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(s,r,a)}if(this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(M||this._ease)(f/c),this._from&&(this.ratio=v=1-v),f&&!o&&!r&&!g&&(An(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;x&&x.render(s<0?s:x._dur*x._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&Wl(this,s,r,a),An(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&An(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Wl(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Oi(this,1),!r&&!(h&&!o)&&(u||o||m)&&(An(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,a,o,l){Xr||yn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||hc(this,c),h=this._ease(c/this._dur),x0(this,s,r,a,o,h,c,l)?this.resetTo(s,r,a,o,1):(to(this,0),this.parent||Xu(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Br(this):this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Di&&Di.vars.overwrite!==!0)._first||Br(this),this.parent&&a!==this.timeline.totalDuration()&&Vs(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?Fn(s):o,c=this._ptLookup,h=this._pt,u,f,d,g,_,p,m;if((!r||r==="all")&&Zm(o,l))return r==="all"&&(this._pt=0),Br(this);for(u=this._op=this._op||[],r!=="all"&&(Fe(r)&&(_={},dn(r,function(v){return _[v]=1}),r=_),r=v0(o,r)),m=o.length;m--;)if(~l.indexOf(o[m])){f=c[m],r==="all"?(u[m]=r,g=f,d={}):(d=u[m]=u[m]||{},g=r);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&ja(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&Br(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Hr(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return Hr(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return Se.killTweensOf(s,r,a)},t}(qr);Bn(De.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dn("staggerTo,staggerFrom,staggerFromTo",function(i){De[i]=function(){var t=new Ze,e=ql.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var uc=function(t,e,n){return t[e]=n},ff=function(t,e,n){return t[e](n)},M0=function(t,e,n,s){return t[e](s.fp,n)},b0=function(t,e,n){return t.setAttribute(e,n)},eo=function(t,e){return Ce(t[e])?ff:Ja(t[e])&&t.setAttribute?b0:uc},df=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},S0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},fc=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},dc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},E0=function(t,e,n,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,e,n),r=a},T0=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?ja(this,e,"_pt"):e.dep||(n=1),e=s;return!n},w0=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},pc=function(t){for(var e=t._pt,n,s,r,a;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:a)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:a=e,e=n}t._pt=r},pn=function(){function i(e,n,s,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=s,this.r=o||df,this.d=l||this,this.set=c||uc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=w0,this.m=n,this.mt=r,this.tween=s},i}();dn(ic+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return nc[i]=1});Rn.TweenMax=Rn.TweenLite=De;Rn.TimelineLite=Rn.TimelineMax=Ze;Se=new Ze({sortChildren:!1,defaults:ks,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});bn.stringFilter=ac;var hs=[],Wa={},A0=[],Du=0,R0=0,Bl=function(t){return(Wa[t]||A0).map(function(e){return e()})},Jl=function(){var t=Date.now(),e=[];t-Du>2&&(Bl("matchMediaInit"),hs.forEach(function(n){var s=n.queries,r=n.conditions,a,o,l,c;for(o in s)a=ai.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Bl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Du=t,Bl("matchMedia"))},pf=function(){function i(e,n){this.selector=n&&Yl(n),this.data=[],this._r=[],this.isReverted=!1,this.id=R0++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Ce(n)&&(r=s,s=n,n=Ce);var a=this,o=function(){var c=ve,h=a.selector,u;return c&&c!==a&&c.data.push(a),r&&(a.selector=Yl(r)),ve=a,u=s.apply(a,arguments),Ce(u)&&a._r.push(u),ve=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===Ce?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var s=ve;ve=null,n(this),ve=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof De&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Ze?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof De)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s)for(var a=hs.length;a--;)hs[a].id===this.id&&hs.splice(a,1)},t.revert=function(n){this.kill(n||{})},i}(),C0=function(){function i(e){this.contexts=[],this.scope=e,ve&&ve.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){li(n)||(n={matches:n});var a=new pf(0,r||this.scope),o=a.conditions={},l,c,h;ve&&!a.selector&&(a.selector=ve.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=n;for(c in n)c==="all"?h=1:(l=ai.matchMedia(n[c]),l&&(hs.indexOf(a)<0&&hs.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Jl):l.addEventListener("change",Jl)));return h&&s(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i}(),Za={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return sf(s)})},timeline:function(t){return new Ze(t)},getTweensOf:function(t,e){return Se.getTweensOf(t,e)},getProperty:function(t,e,n,s){Fe(t)&&(t=Fn(t)[0]);var r=Ni(t||{}).get,a=n?Wu:Gu;return n==="native"&&(n=""),t&&(e?a((vn[e]&&vn[e].get||r)(t,e,n,s)):function(o,l,c){return a((vn[o]&&vn[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Fn(t),t.length>1){var s=t.map(function(h){return rn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var a=vn[e],o=Ni(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;zs._pt=0,u.init(t,n?h+n:h,zs,0,[t]),u.render(1,u),zs._pt&&dc(1,zs)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var s,r=rn.to(t,us((s={},s[e]="+=0.1",s.paused=!0,s),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Se.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=cs(t.ease,ks.ease)),Ru(ks,t||{})},config:function(t){return Ru(bn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!vn[o]&&!Rn[o]&&Gr(e+" effect requires "+o+" plugin.")}),Ul[e]=function(o,l,c){return n(Fn(o),Bn(l||{},r),c)},a&&(Ze.prototype[e]=function(o,l,c){return this.add(Ul[e](o,li(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ae[t]=cs(e)},parseEase:function(t,e){return arguments.length?cs(t,e):ae},getById:function(t){return Se.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Ze(t),s,r;for(n.smoothChildTiming=Mn(t.smoothChildTiming),Se.remove(n),n._dp=0,n._time=n._tTime=Se._time,s=Se._first;s;)r=s._next,(e||!(!s._dur&&s instanceof De&&s.vars.onComplete===s._targets[0]))&&oi(n,s,s._start-s._delay),s=r;return oi(Se,n,0),n},context:function(t,e){return t?new pf(t,e):ve},matchMedia:function(t){return new C0(t)},matchMediaRefresh:function(){return hs.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||Jl()},addEventListener:function(t,e){var n=Wa[t]||(Wa[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Wa[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:o0,wrapYoyo:l0,distribute:Ku,random:Qu,snap:ju,normalize:a0,getUnit:Je,clamp:n0,splitColor:rf,toArray:Fn,selector:Yl,mapRange:ef,pipe:s0,unitize:r0,interpolate:c0,shuffle:Ju},install:zu,effects:Ul,ticker:yn,updateRoot:Ze.updateRoot,plugins:vn,globalTimeline:Se,core:{PropTween:pn,globals:ku,Tween:De,Timeline:Ze,Animation:qr,getCache:Ni,_removeLinkedListItem:ja,reverting:function(){return nn},context:function(t){return t&&ve&&(ve.data.push(t),t._ctx=ve),ve},suppressOverwrites:function(t){return Kl=t}}};dn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Za[i]=De[i]});yn.add(Ze.updateRoot);zs=Za.to({},{duration:0});var P0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},I0=function(t,e){var n=t._targets,s,r,a;for(s in e)for(r=n.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=P0(a,s)),a&&a.modifier&&a.modifier(e[s],t,n[r],s))},zl=function(t,e){return{name:t,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,c;if(Fe(r)&&(l={},dn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}I0(o,r)}}}},rn=Za.registerPlugin({name:"attr",init:function(t,e,n,s,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)nn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},zl("roundProps",$l),zl("modifiers"),zl("snap",ju))||Za;De.version=Ze.version=rn.version="3.12.5";Bu=1;jl()&&Gs();var L0=ae.Power0,D0=ae.Power1,U0=ae.Power2,N0=ae.Power3,O0=ae.Power4,F0=ae.Linear,B0=ae.Quad,z0=ae.Cubic,k0=ae.Quart,H0=ae.Quint,V0=ae.Strong,G0=ae.Elastic,W0=ae.Back,X0=ae.SteppedEase,q0=ae.Bounce,Y0=ae.Sine,$0=ae.Expo,Z0=ae.Circ;var mf,Bi,qs,Mc,xs,J0,gf,bc,K0=function(){return typeof window<"u"},vi={},_s=180/Math.PI,Ys=Math.PI/180,Xs=Math.atan2,_f=1e8,Sc=/([A-Z])/g,j0=/(left|right|width|margin|padding|x)/i,Q0=/[\s,\(]\S/,ci={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},_c=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},tg=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},eg=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ng=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Ef=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Tf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},ig=function(t,e,n){return t.style[e]=n},sg=function(t,e,n){return t.style.setProperty(e,n)},rg=function(t,e,n){return t._gsap[e]=n},ag=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},og=function(t,e,n,s,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},lg=function(t,e,n,s,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},Ee="transform",Sn=Ee+"Origin",cg=function i(t,e){var n=this,s=this.target,r=s.style,a=s._gsap;if(t in vi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ci[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=xi(s,o)}):this.tfm[t]=a.x?a[t]:xi(s,t),t===Sn&&(this.tfm.zOrigin=a.zOrigin);else return ci.transform.split(",").forEach(function(o){return i.call(n,o,e)});if(this.props.indexOf(Ee)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Sn,e,"")),t=Ee}(r||e)&&this.props.push(t,e,r[t])},wf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},hg=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Sc,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=bc(),(!r||!r.isStart)&&!n[Ee]&&(wf(n),s.zOrigin&&n[Sn]&&(n[Sn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Af=function(t,e){var n={target:t,props:[],revert:hg,save:cg};return t._gsap||rn.core.getCache(t),e&&e.split(",").forEach(function(s){return n.save(s)}),n},Rf,xc=function(t,e){var n=Bi.createElementNS?Bi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Bi.createElement(t);return n&&n.style?n:Bi.createElement(t)},hi=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Sc,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,$s(e)||e,1)||""},xf="O,Moz,ms,Ms,Webkit".split(","),$s=function(t,e,n){var s=e||xs,r=s.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(xf[a]+t in r););return a<0?null:(a===3?"ms":a>=0?xf[a]:"")+t},vc=function(){K0()&&window.document&&(mf=window,Bi=mf.document,qs=Bi.documentElement,xs=xc("div")||{style:{}},J0=xc("div"),Ee=$s(Ee),Sn=Ee+"Origin",xs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Rf=!!$s("perspective"),bc=rn.core.reverting,Mc=1)},mc=function i(t){var e=xc("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,s=this.nextSibling,r=this.style.cssText,a;if(qs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{a=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=i}catch{}else this._gsapBBox&&(a=this._gsapBBox());return n&&(s?n.insertBefore(this,s):n.appendChild(this)),qs.removeChild(e),this.style.cssText=r,a},vf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Cf=function(t){var e;try{e=t.getBBox()}catch{e=mc.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===mc||(e=mc.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+vf(t,["x","cx","x1"])||0,y:+vf(t,["y","cy","y1"])||0,width:0,height:0}:e},Pf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Cf(t))},vs=function(t,e){if(e){var n=t.style,s;e in vi&&e!==Sn&&(e=Ee),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Sc,"-$1").toLowerCase())):n.removeAttribute(e)}},zi=function(t,e,n,s,r,a){var o=new pn(t._pt,e,n,0,1,a?Tf:Ef);return t._pt=o,o.b=s,o.e=r,t._props.push(n),o},yf={deg:1,rad:1,turn:1},ug={grid:1,flex:1},ki=function i(t,e,n,s){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=xs.style,l=j0.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=s==="px",d=s==="%",g,_,p,m;if(s===a||!r||yf[s]||yf[a])return r;if(a!=="px"&&!f&&(r=i(t,e,n,"px")),m=t.getCTM&&Pf(t),(d||a==="%")&&(vi[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[h],Pe(d?r/g*u:r/100*g);if(o[l?"width":"height"]=u+(f?a:s),_=~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Bi||!_.appendChild)&&(_=Bi.body),p=_._gsap,p&&d&&p.width&&l&&p.time===yn.time&&!p.uncache)return Pe(r/p.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+s,g=t[h],v?t.style[e]=v:vs(t,e)}else(d||a==="%")&&!ug[hi(_,"display")]&&(o.position=hi(t,"position")),_===t&&(o.position="static"),_.appendChild(xs),g=xs[h],_.removeChild(xs),o.position="absolute";return l&&d&&(p=Ni(_),p.time=yn.time,p.width=_[h]),Pe(f?g*r/u:g&&r?u/g*r:0)},xi=function(t,e,n,s){var r;return Mc||vc(),e in ci&&e!=="transform"&&(e=ci[e],~e.indexOf(",")&&(e=e.split(",")[0])),vi[e]&&e!=="transform"?(r=Jr(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:io(hi(t,Sn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=no[e]&&no[e](t,e,n)||hi(t,e)||rc(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ki(t,e,r,n)+n:r},fg=function(t,e,n,s){if(!n||n==="none"){var r=$s(e,t,1),a=r&&hi(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var o=new pn(this._pt,t.style,e,0,1,fc),l=0,c=0,h,u,f,d,g,_,p,m,v,x,M,E;if(o.b=n,o.e=s,n+="",s+="",s==="auto"&&(_=t.style[e],t.style[e]=s,s=hi(t,e)||s,_?t.style[e]=_:vs(t,e)),h=[n,s],ac(h),n=h[0],s=h[1],f=n.match(fs)||[],E=s.match(fs)||[],E.length){for(;u=fs.exec(s);)p=u[0],v=s.substring(l,u.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,M=_.substr((d+"").length),p.charAt(1)==="="&&(p=ds(d,p)+M),m=parseFloat(p),x=p.substr((m+"").length),l=fs.lastIndex-x.length,x||(x=x||bn.units[e]||M,l===s.length&&(s+=x,o.e+=x)),M!==x&&(d=ki(t,e,_,x)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:m-d,m:g&&g<4||e==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=e==="display"&&s==="none"?Tf:Ef;return tc.test(s)&&(o.e=0),this._pt=o,o},Mf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},dg=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=Mf[n]||n,e[1]=Mf[s]||s,e.join(" ")},pg=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],vi[o]&&(l=1,o=o==="transformOrigin"?Sn:Ee),vs(n,o);l&&(vs(n,Ee),a&&(a.svg&&n.removeAttribute("transform"),Jr(n,1),a.uncache=1,wf(s)))}},no={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var a=t._pt=new pn(t._pt,e,n,0,0,pg);return a.u=s,a.pr=-10,a.tween=r,t._props.push(n),1}}},Zr=[1,0,0,1,0,0],If={},Lf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},bf=function(t){var e=hi(t,Ee);return Lf(e)?Zr:e.substr(7).match(Ql).map(Pe)},Ec=function(t,e){var n=t._gsap||Ni(t),s=t.style,r=bf(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Zr:r):(r===Zr&&!t.offsetParent&&t!==qs&&!n.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent)&&(c=1,o=t.nextElementSibling,qs.appendChild(t)),r=bf(t),l?s.display=l:vs(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):qs.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},yc=function(t,e,n,s,r,a){var o=t._gsap,l=r||Ec(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,f=o.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],v=l[5],x=e.split(" "),M=parseFloat(x[0])||0,E=parseFloat(x[1])||0,S,T,I,y;n?l!==Zr&&(T=d*p-g*_)&&(I=M*(p/T)+E*(-_/T)+(_*v-p*m)/T,y=M*(-g/T)+E*(d/T)-(d*v-g*m)/T,M=I,E=y):(S=Cf(t),M=S.x+(~x[0].indexOf("%")?M/100*S.width:M),E=S.y+(~(x[1]||x[0]).indexOf("%")?E/100*S.height:E)),s||s!==!1&&o.smooth?(m=M-c,v=E-h,o.xOffset=u+(m*d+v*_)-m,o.yOffset=f+(m*g+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=E,o.smooth=!!s,o.origin=e,o.originIsAbsolute=!!n,t.style[Sn]="0px 0px",a&&(zi(a,o,"xOrigin",c,M),zi(a,o,"yOrigin",h,E),zi(a,o,"xOffset",u,o.xOffset),zi(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+E)},Jr=function(t,e){var n=t._gsap||new oc(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=hi(t,Sn)||"0",h,u,f,d,g,_,p,m,v,x,M,E,S,T,I,y,A,N,V,J,L,F,k,Z,Q,j,nt,O,et,B,$,X;return h=u=f=_=p=m=v=x=M=0,d=g=1,n.svg=!!(t.getCTM&&Pf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Ee]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ee]!=="none"?l[Ee]:"")),s.scale=s.rotate=s.translate="none"),T=Ec(t,n.svg),n.svg&&(n.uncache?(Q=t.getBBox(),c=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",Z=""):Z=!e&&t.getAttribute("data-svg-origin"),yc(t,Z||c,!!Z||n.originIsAbsolute,n.smooth!==!1,T)),E=n.xOrigin||0,S=n.yOrigin||0,T!==Zr&&(N=T[0],V=T[1],J=T[2],L=T[3],h=F=T[4],u=k=T[5],T.length===6?(d=Math.sqrt(N*N+V*V),g=Math.sqrt(L*L+J*J),_=N||V?Xs(V,N)*_s:0,v=J||L?Xs(J,L)*_s+_:0,v&&(g*=Math.abs(Math.cos(v*Ys))),n.svg&&(h-=E-(E*N+S*J),u-=S-(E*V+S*L))):(X=T[6],B=T[7],nt=T[8],O=T[9],et=T[10],$=T[11],h=T[12],u=T[13],f=T[14],I=Xs(X,et),p=I*_s,I&&(y=Math.cos(-I),A=Math.sin(-I),Z=F*y+nt*A,Q=k*y+O*A,j=X*y+et*A,nt=F*-A+nt*y,O=k*-A+O*y,et=X*-A+et*y,$=B*-A+$*y,F=Z,k=Q,X=j),I=Xs(-J,et),m=I*_s,I&&(y=Math.cos(-I),A=Math.sin(-I),Z=N*y-nt*A,Q=V*y-O*A,j=J*y-et*A,$=L*A+$*y,N=Z,V=Q,J=j),I=Xs(V,N),_=I*_s,I&&(y=Math.cos(I),A=Math.sin(I),Z=N*y+V*A,Q=F*y+k*A,V=V*y-N*A,k=k*y-F*A,N=Z,F=Q),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=Pe(Math.sqrt(N*N+V*V+J*J)),g=Pe(Math.sqrt(k*k+X*X)),I=Xs(F,k),v=Math.abs(I)>2e-4?I*_s:0,M=$?1/($<0?-$:$):0),n.svg&&(Z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Lf(hi(t,Ee)),Z&&t.setAttribute("transform",Z))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Pe(d),n.scaleY=Pe(g),n.rotation=Pe(_)+o,n.rotationX=Pe(p)+o,n.rotationY=Pe(m)+o,n.skewX=v+o,n.skewY=x+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[Sn]=io(c)),n.xOffset=n.yOffset=0,n.force3D=bn.force3D,n.renderTransform=n.svg?gg:Rf?Df:mg,n.uncache=0,n},io=function(t){return(t=t.split(" "))[0]+" "+t[1]},gc=function(t,e,n){var s=Je(e);return Pe(parseFloat(e)+parseFloat(ki(t,"x",n+"px",s)))+s},mg=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Df(t,e)},ms="0deg",$r="0px",gs=") ",Df=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,x=n.zOrigin,M="",E=m==="auto"&&t&&t!==1||m===!0;if(x&&(u!==ms||h!==ms)){var S=parseFloat(h)*Ys,T=Math.sin(S),I=Math.cos(S),y;S=parseFloat(u)*Ys,y=Math.cos(S),a=gc(v,a,T*y*-x),o=gc(v,o,-Math.sin(S)*-x),l=gc(v,l,I*y*-x+x)}p!==$r&&(M+="perspective("+p+gs),(s||r)&&(M+="translate("+s+"%, "+r+"%) "),(E||a!==$r||o!==$r||l!==$r)&&(M+=l!==$r||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+gs),c!==ms&&(M+="rotate("+c+gs),h!==ms&&(M+="rotateY("+h+gs),u!==ms&&(M+="rotateX("+u+gs),(f!==ms||d!==ms)&&(M+="skew("+f+", "+d+gs),(g!==1||_!==1)&&(M+="scale("+g+", "+_+gs),v.style[Ee]=M||"translate(0, 0)"},gg=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,x=parseFloat(a),M=parseFloat(o),E,S,T,I,y;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ys,c*=Ys,E=Math.cos(l)*u,S=Math.sin(l)*u,T=Math.sin(l-c)*-f,I=Math.cos(l-c)*f,c&&(h*=Ys,y=Math.tan(c-h),y=Math.sqrt(1+y*y),T*=y,I*=y,h&&(y=Math.tan(h),y=Math.sqrt(1+y*y),E*=y,S*=y)),E=Pe(E),S=Pe(S),T=Pe(T),I=Pe(I)):(E=u,I=f,S=T=0),(x&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(x=ki(d,"x",a,"px"),M=ki(d,"y",o,"px")),(g||_||p||m)&&(x=Pe(x+g-(g*E+_*T)+p),M=Pe(M+_-(g*S+_*I)+m)),(s||r)&&(y=d.getBBox(),x=Pe(x+s/100*y.width),M=Pe(M+r/100*y.height)),y="matrix("+E+","+S+","+T+","+I+","+x+","+M+")",d.setAttribute("transform",y),v&&(d.style[Ee]=y)},_g=function(t,e,n,s,r){var a=360,o=Fe(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?_s:1),c=l-s,h=s+c+"deg",u,f;return o&&(u=r.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*_f)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*_f)%a-~~(c/a)*a)),t._pt=f=new pn(t._pt,e,n,s,c,tg),f.e=h,f.u="deg",t._props.push(n),f},Sf=function(t,e){for(var n in e)t[n]=e[n];return t},xg=function(t,e,n){var s=Sf({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,u,f,d,g;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ee]=e,o=Jr(n,1),vs(n,Ee),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ee],a[Ee]=e,o=Jr(n,1),a[Ee]=c);for(l in vi)c=s[l],h=o[l],c!==h&&r.indexOf(l)<0&&(d=Je(c),g=Je(h),u=d!==g?ki(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new pn(t._pt,o,l,u,f-u,_c),t._pt.u=g||0,t._props.push(l));Sf(o,s)};dn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",a=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(o){return t<2?i+o:"border"+o+i});no[t>1?"border"+i:i]=function(o,l,c,h,u){var f,d;if(arguments.length<4)return f=a.map(function(g){return xi(o,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},a.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,d,u)}});var Tc={name:"css",register:vc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,u,f,d,g,_,p,m,v,x,M,E,S,T,I;Mc||vc(),this.styles=this.styles||Af(t),I=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(vn[_]&&cc(_,e,n,s,t,r)))){if(d=typeof h,g=no[_],d==="function"&&(h=h.call(n,s,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=Ws(h)),g)g(this,t,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",gi.lastIndex=0,gi.test(c)||(p=Je(c),m=Je(h)),m?p!==m&&(c=ki(t,_,c,m)+m):p&&(h+=p),this.add(o,"setProperty",c,h,s,r,0,0,_),a.push(_),I.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],Fe(c)&&~c.indexOf("random(")&&(c=Ws(c)),Je(c+"")||c==="auto"||(c+=bn.units[_]||Je(xi(t,_))||""),(c+"").charAt(1)==="="&&(c=xi(t,_))):c=xi(t,_),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),_ in ci&&(_==="autoAlpha"&&(f===1&&xi(t,"visibility")==="hidden"&&u&&(f=0),I.push("visibility",0,o.visibility),zi(this,o,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=ci[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in vi,x){if(this.styles.save(_),M||(E=t._gsap,E.renderTransform&&!e.parseTransform||Jr(t,e.parseTransform),S=e.smoothOrigin!==!1&&E.smooth,M=this._pt=new pn(this._pt,o,Ee,0,1,E.renderTransform,E,0,-1),M.dep=1),_==="scale")this._pt=new pn(this._pt,E,"scaleY",E.scaleY,(v?ds(E.scaleY,v+u):u)-E.scaleY||0,_c),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){I.push(Sn,0,o[Sn]),h=dg(h),E.svg?yc(t,h,0,S,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==E.zOrigin&&zi(this,E,"zOrigin",E.zOrigin,m),zi(this,o,_,io(c),io(h)));continue}else if(_==="svgOrigin"){yc(t,h,1,S,0,this);continue}else if(_ in If){_g(this,E,_,f,v?ds(f,v+h):h);continue}else if(_==="smoothOrigin"){zi(this,E,"smooth",E.smooth,h);continue}else if(_==="force3D"){E[_]=h;continue}else if(_==="transform"){xg(this,h,t);continue}}else _ in o||(_=$s(_)||_);if(x||(u||u===0)&&(f||f===0)&&!Q0.test(h)&&_ in o)p=(c+"").substr((f+"").length),u||(u=0),m=Je(h)||(_ in bn.units?bn.units[_]:p),p!==m&&(f=ki(t,_,c,m)),this._pt=new pn(this._pt,x?E:o,_,f,(v?ds(f,v+u):u)-f,!x&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?ng:_c),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=eg);else if(_ in o)fg.call(this,t,_,c,v?v+h:h);else if(_ in t)this.add(t,_,c||t[_],v?v+h:h,s,r);else if(_!=="parseTransform"){Ka(_,h);continue}x||(_ in o?I.push(_,0,o[_]):I.push(_,1,c||t[_])),a.push(_)}}T&&pc(this)},render:function(t,e){if(e.tween._time||!bc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:xi,aliases:ci,getSetter:function(t,e,n){var s=ci[e];return s&&s.indexOf(",")<0&&(e=s),e in vi&&e!==Sn&&(t._gsap.x||xi(t,"x"))?n&&gf===n?e==="scale"?ag:rg:(gf=n||{})&&(e==="scale"?og:lg):t.style&&!Ja(t.style[e])?ig:~e.indexOf("-")?sg:eo(t,e)},core:{_removeProperty:vs,_getMatrix:Ec}};rn.utils.checkPrefix=$s;rn.core.getStyleSaver=Af;(function(i,t,e,n){var s=dn(i+","+t+","+e,function(r){vi[r]=1});dn(t,function(r){bn.units[r]="deg",If[r]=1}),ci[s[13]]=i+","+t,dn(n,function(r){var a=r.split(":");ci[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){bn.units[i]="px"});rn.registerPlugin(Tc);var Ke=rn.registerPlugin(Tc)||rn,Xb=Ke.core.Tween;var Zh="160";var vg=0,Uf=1,yg=2;var mp=1,Mg=2,Ti=3,fi=0,Ne=1,In=2;var $i=0,gr=1,Nf=2,Of=3,Ff=4,bg=5,Ts=100,Sg=101,Eg=102,Bf=103,zf=104,Tg=200,wg=201,Ag=202,Rg=203,oh=204,lh=205,Cg=206,Pg=207,Ig=208,Lg=209,Dg=210,Ug=211,Ng=212,Og=213,Fg=214,Bg=0,zg=1,kg=2,Lo=3,Hg=4,Vg=5,Gg=6,Wg=7,gp=0,Xg=1,qg=2,Zi=0,Yg=1,$g=2,Zg=3,Jh=4,Jg=5,Kg=6;var _p=300,vr=301,yr=302,ch=303,hh=304,fl=306,ca=1e3,jn=1001,uh=1002,_n=1003,kf=1004;var wc=1005;var kn=1006,jg=1007;var ha=1008;var Ji=1009,Qg=1010,t_=1011,Kh=1012,xp=1013,qi=1014,Yi=1015,ua=1016,vp=1017,yp=1018,As=1020,e_=1021,Qn=1023,n_=1024,i_=1025,Rs=1026,Mr=1027,s_=1028,Mp=1029,r_=1030,bp=1031,Sp=1033,Ac=33776,Rc=33777,Cc=33778,Pc=33779,Hf=35840,Vf=35841,Gf=35842,Wf=35843,Ep=36196,Xf=37492,qf=37496,Yf=37808,$f=37809,Zf=37810,Jf=37811,Kf=37812,jf=37813,Qf=37814,td=37815,ed=37816,nd=37817,id=37818,sd=37819,rd=37820,ad=37821,Ic=36492,od=36494,ld=36495,a_=36283,cd=36284,hd=36285,ud=36286;var Do=2300,Uo=2301,Lc=2302,fd=2400,dd=2401,pd=2402;var Tp=3e3,Cs=3001,o_=3200,l_=3201,wp=0,c_=1,Hn="",Ie="srgb",Ri="srgb-linear",jh="display-p3",dl="display-p3-linear",No="linear",xe="srgb",Oo="rec709",Fo="p3";var Zs=7680;var md=519,h_=512,u_=513,f_=514,Ap=515,d_=516,p_=517,m_=518,g_=519,gd=35044;var _d="300 es",fh=1035,Ai=2e3,Bo=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,na=Math.PI/180,fa=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Qh(i,t){return(i%t+t)%t}function __(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function x_(i,t,e){return i!==t?(e-i)/(t-i):0}function ia(i,t,e){return(1-e)*i+e*t}function v_(i,t,e,n){return ia(i,t,1-Math.exp(-e*n))}function y_(i,t=1){return t-Math.abs(Qh(i,t*2)-t)}function M_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function b_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function E_(i,t){return i+Math.random()*(t-i)}function T_(i){return i*(.5-Math.random())}function w_(i){i!==void 0&&(xd=i);let t=xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A_(i){return i*na}function R_(i){return i*fa}function dh(i){return(i&i-1)===0&&i!==0}function C_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P_(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:na,RAD2DEG:fa,generateUUID:Us,clamp:qe,euclideanModulo:Qh,mapLinear:__,inverseLerp:x_,lerp:ia,damp:v_,pingpong:y_,smoothstep:M_,smootherstep:b_,randInt:S_,randFloat:E_,randFloatSpread:T_,seededRandom:w_,degToRad:A_,radToDeg:R_,isPowerOfTwo:dh,ceilPowerOfTwo:C_,floorPowerOfTwo:zo,setQuaternionFromProperEuler:P_,normalize:mn,denormalize:ur},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],M=s[7],E=s[2],S=s[5],T=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*p+o*x+l*S,r[6]=a*m+o*M+l*T,r[1]=c*_+h*v+u*E,r[4]=c*p+h*x+u*S,r[7]=c*m+h*M+u*T,r[2]=f*_+d*v+g*E,r[5]=f*p+d*x+g*S,r[8]=f*m+d*M+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new ne;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I_(){let i=ko("canvas");return i.style.display="block",i}var vd={};function sa(i){i in vd||(vd[i]=!0,console.warn(i))}var yd=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Md=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),so={[Ri]:{transfer:No,primaries:Oo,toReference:i=>i,fromReference:i=>i},[Ie]:{transfer:xe,primaries:Oo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[dl]:{transfer:No,primaries:Fo,toReference:i=>i.applyMatrix3(Md),fromReference:i=>i.applyMatrix3(yd)},[jh]:{transfer:xe,primaries:Fo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Md),fromReference:i=>i.applyMatrix3(yd).convertLinearToSRGB()}},L_=new Set([Ri,dl]),he={enabled:!0,_workingColorSpace:Ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!L_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=so[t].toReference,s=so[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return so[i].primaries},getTransfer:function(i){return i===Hn?No:so[i].transfer}};function _r(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Ho=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=ko("canvas")),Js.width=t.width,Js.height=t.height;let n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_r(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_r(e[n]/255)*255):e[n]=_r(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},D_=0,Vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Us(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U_=0,Vn=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=kn,a=ha,o=Qn,l=Ji,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Us(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Cs?Ie:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ie?Cs:Tp}set encoding(t){sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Cs?Ie:Hn}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=_p;Vn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,M=(d+1)/2,E=(m+1)/2,S=(h+f)/4,T=(u+_)/4,I=(g+p)/4;return x>M&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=T/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(sa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Cs?Ie:Hn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mh=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let p=1-o,m=l*f+c*d+h*g+u*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let E=Math.sqrt(x),S=Math.atan2(E,m*v);p=Math.sin(p*S)/E,o=Math.sin(o*S)/E}let M=o*v;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+_*M,p===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new P,bd=new ji,je=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),ao.subVectors(this.max,Kr),Ks.subVectors(t.a,Kr),js.subVectors(t.b,Kr),Qs.subVectors(t.c,Kr),Hi.subVectors(js,Ks),Vi.subVectors(Qs,js),ys.subVectors(Ks,Qs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-ys.z,ys.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,ys.z,0,-ys.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-ys.y,ys.x,0];return!Fc(e,Ks,js,Qs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,Ks,js,Qs,ao))?!1:(oo.crossVectors(Hi,Vi),e=[oo.x,oo.y,oo.z],Fc(e,Ks,js,Qs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,ro=new je,Ks=new P,js=new P,Qs=new P,Hi=new P,Vi=new P,ys=new P,Kr=new P,ao=new P,oo=new P,Ms=new P;function Fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var N_=new je,jr=new P,Bc=new P,Qi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):N_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Bc)),this.expandByPoint(jr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new P,zc=new P,lo=new P,Gi=new P,kc=new P,co=new P,Hc=new P,da=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=Gi.dot(this.direction),l=-Gi.dot(lo),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(lo,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){kc.subVectors(e,t),co.subVectors(n,t),Hc.crossVectors(kc,co);let a=this.direction.dot(Hc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,t);let l=o*this.direction.dot(co.crossVectors(Gi,co));if(l<0)return null;let c=o*this.direction.dot(kc.cross(Gi));if(c<0||l+c>a)return null;let h=-o*Gi.dot(Hc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,F_)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Wi.crossVectors(n,Cn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Wi.crossVectors(n,Cn)),Wi.normalize(),ho.crossVectors(Cn,Wi),s[0]=Wi.x,s[4]=ho.x,s[8]=Cn.x,s[1]=Wi.y,s[5]=ho.y,s[9]=Cn.y,s[2]=Wi.z,s[6]=ho.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],M=n[11],E=n[15],S=s[0],T=s[4],I=s[8],y=s[12],A=s[1],N=s[5],V=s[9],J=s[13],L=s[2],F=s[6],k=s[10],Z=s[14],Q=s[3],j=s[7],nt=s[11],O=s[15];return r[0]=a*S+o*A+l*L+c*Q,r[4]=a*T+o*N+l*F+c*j,r[8]=a*I+o*V+l*k+c*nt,r[12]=a*y+o*J+l*Z+c*O,r[1]=h*S+u*A+f*L+d*Q,r[5]=h*T+u*N+f*F+d*j,r[9]=h*I+u*V+f*k+d*nt,r[13]=h*y+u*J+f*Z+d*O,r[2]=g*S+_*A+p*L+m*Q,r[6]=g*T+_*N+p*F+m*j,r[10]=g*I+_*V+p*k+m*nt,r[14]=g*y+_*J+p*Z+m*O,r[3]=v*S+x*A+M*L+E*Q,r[7]=v*T+x*N+M*F+E*j,r[11]=v*I+x*V+M*k+E*nt,r[15]=v*y+x*J+M*Z+E*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=u*p*c-_*f*c+_*l*d-o*p*d-u*l*m+o*f*m,x=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,M=h*_*c-g*u*c+g*o*d-a*_*d-h*o*m+a*u*m,E=g*u*l-h*_*l-g*o*f+a*_*f+h*o*p-a*u*p,S=e*v+n*x+s*M+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*T,t[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,t[4]=x*T,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*T,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*m-e*l*m)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*T,t[8]=M*T,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*m+e*o*m)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=E*T,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*p-e*o*p)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,p=a*u,m=o*u,v=l*c,x=l*h,M=l*u,E=n.x,S=n.y,T=n.z;return s[0]=(1-(_+m))*E,s[1]=(d+M)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+x)*T,s[9]=(p-v)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),o=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/a,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===Ai)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Bo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ai){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,_;if(o===Ai)g=(a+r)*u,_=-2*u;else if(o===Bo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new P,Jn=new we,O_=new P(0,0,0),F_=new P(1,1,1),Wi=new P,ho=new P,Cn=new P,Sd=new we,Ed=new ji,Wo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wo.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B_=0,Td=new P,er=new ji,bi=new we,uo=new P,Qr=new P,z_=new P,k_=new ji,wd=new P(1,0,0),Ad=new P(0,1,0),Rd=new P(0,0,1),H_={type:"added"},V_={type:"removed"},cn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Wo,n=new ji,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ne}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Qr,uo,this.up):bi.lookAt(uo,Qr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(bi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(H_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,z_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,k_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new P(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new P,Si=new P,Vc=new P,Ei=new P,nr=new P,ir=new P,Cd=new P,Gc=new P,Wc=new P,Xc=new P,fo=!1,fr=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Si.subVectors(n,e),Vc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Si),l=Kn.dot(Vc),c=Si.dot(Si),h=Si.dot(Vc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getUV(t,e,n,s,r,a,o,l){return fo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fo=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return fo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Gc.subVectors(t,n);let l=nr.dot(Gc),c=ir.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Wc.subVectors(t,s);let h=nr.dot(Wc),u=ir.dot(Wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(nr,a);Xc.subVectors(t,r);let d=nr.dot(Xc),g=ir.dot(Xc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ir,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Cd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Cd,o);let m=1/(p+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},po={h:0,s:0,l:0};function qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Qh(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qc(a,r,t+1/3),this.g=qc(a,r,t),this.b=qc(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}copyLinearToSRGB(t){return this.r=Uc(t.r),this.g=Uc(t.g),this.b=Uc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return he.fromWorkingColorSpace(on.copy(this),t),Math.round(qe(on.r*255,0,255))*65536+Math.round(qe(on.g*255,0,255))*256+Math.round(qe(on.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ie){he.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(po);let n=ia(Xi.h,po.h,e),s=ia(Xi.s,po.s,e),r=ia(Xi.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qt;qt.NAMES=Cp;var G_=0,ts=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=gr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oh&&(n.blendSrc=this.blendSrc),this.blendDst!==lh&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==md&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new P,mo=new mt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gd&&(t.usage=this.usage),t}};var Xo=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}};var W_=0,zn=new we,Yc=new cn,sr=new P,Pn=new je,ta=new je,Xe=new P,Qe=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?qo:Xo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Pn.min,ta.min),Pn.expandByPoint(Xe),Xe.addVectors(Pn.max,ta.max),Pn.expandByPoint(Xe)):(Pn.expandByPoint(ta.min),Pn.expandByPoint(ta.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),Xe.add(sr)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<o;A++)c[A]=new P,h[A]=new P;let u=new P,f=new P,d=new P,g=new mt,_=new mt,p=new mt,m=new P,v=new P;function x(A,N,V){u.fromArray(s,A*3),f.fromArray(s,N*3),d.fromArray(s,V*3),g.fromArray(a,A*2),_.fromArray(a,N*2),p.fromArray(a,V*2),f.sub(u),d.sub(u),_.sub(g),p.sub(g);let J=1/(_.x*p.y-p.x*_.y);isFinite(J)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(J),v.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(J),c[A].add(m),c[N].add(m),c[V].add(m),h[A].add(v),h[N].add(v),h[V].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,N=M.length;A<N;++A){let V=M[A],J=V.start,L=V.count;for(let F=J,k=J+L;F<k;F+=3)x(n[F+0],n[F+1],n[F+2])}let E=new P,S=new P,T=new P,I=new P;function y(A){T.fromArray(r,A*3),I.copy(T);let N=c[A];E.copy(N),E.sub(T.multiplyScalar(T.dot(N))).normalize(),S.crossVectors(I,N);let J=S.dot(h[A])<0?-1:1;l[A*4]=E.x,l[A*4+1]=E.y,l[A*4+2]=E.z,l[A*4+3]=J}for(let A=0,N=M.length;A<N;++A){let V=M[A],J=V.start,L=V.count;for(let F=J,k=J+L;F<k;F+=3)y(n[F+0]),y(n[F+1]),y(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new we,bs=new da,go=new Qi,Id=new P,rr=new P,ar=new P,or=new P,$c=new P,_o=new P,xo=new mt,vo=new mt,yo=new mt,Ld=new P,Dd=new P,Ud=new P,Mo=new P,bo=new P,Ct=class extends cn{constructor(t=new Qe,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),a?_o.addScaledVector($c,h):_o.addScaledVector($c.sub(e),h))}e.add(_o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(go.containsPoint(bs.origin)===!1&&(bs.intersectSphere(go,Id)===null||bs.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=x;M<E;M+=3){let S=o.getX(M),T=o.getX(M+1),I=o.getX(M+2);s=So(this,m,t,n,c,h,u,S,T,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);s=So(this,a,t,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=x;M<E;M+=3){let S=M,T=M+1,I=M+2;s=So(this,m,t,n,c,h,u,S,T,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=p,x=p+1,M=p+2;s=So(this,a,t,n,c,h,u,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function X_(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function So(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,rr),i.getVertexPosition(l,ar),i.getVertexPosition(c,or);let h=X_(i,t,e,n,rr,ar,or,Mo);if(h){s&&(xo.fromBufferAttribute(s,o),vo.fromBufferAttribute(s,l),yo.fromBufferAttribute(s,c),h.uv=fr.getInterpolation(Mo,rr,ar,or,xo,vo,yo,new mt)),r&&(xo.fromBufferAttribute(r,o),vo.fromBufferAttribute(r,l),yo.fromBufferAttribute(r,c),h.uv1=fr.getInterpolation(Mo,rr,ar,or,xo,vo,yo,new mt),h.uv2=h.uv1),a&&(Ld.fromBufferAttribute(a,o),Dd.fromBufferAttribute(a,l),Ud.fromBufferAttribute(a,c),h.normal=fr.getInterpolation(Mo,rr,ar,or,Ld,Dd,Ud,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};fr.getNormal(rr,ar,or,u.normal),h.face=u}return h}var ti=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(_,p,m,v,x,M,E,S,T,I,y){let A=M/T,N=E/I,V=M/2,J=E/2,L=S/2,F=T+1,k=I+1,Z=0,Q=0,j=new P;for(let nt=0;nt<k;nt++){let O=nt*N-J;for(let et=0;et<F;et++){let B=et*A-V;j[_]=B*v,j[p]=O*x,j[m]=L,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(et/T),u.push(1-nt/I),Z+=1}}for(let nt=0;nt<I;nt++)for(let O=0;O<T;O++){let et=f+O+F*nt,B=f+O+F*(nt+1),$=f+(O+1)+F*(nt+1),X=f+(O+1)+F*nt;l.push(et,B,X),l.push(B,$,X),Q+=6}o.addGroup(d,Q,y),d+=Q,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function q_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pp(i){return i.getRenderTarget()===null?i.outputColorSpace:he.workingColorSpace}var Y_={clone:br,merge:gn},$_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$_,this.fragmentShader=Z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=q_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends Yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,cr=1,gh=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new ln(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new ln(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new ln(lr,cr,t,e);o.layers=this.layers,this.add(o);let l=new ln(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new ln(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$o=class extends Vn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_h=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(sa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Cs?Ie:Hn),this.texture=new $o(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:$i});r.uniforms.tEquirect.value=e;let a=new Ct(s,r),o=e.minFilter;return e.minFilter===ha&&(e.minFilter=kn),new gh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zc=new P,J_=new P,K_=new ne,wi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(J_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K_.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Qi,Eo=new P,ma=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,p-d,M-m).normalize(),n[1].setComponents(l+r,f+c,p+d,M+m).normalize(),n[2].setComponents(l+a,f+h,p+g,M+v).normalize(),n[3].setComponents(l-a,f-h,p-g,M-v).normalize(),n[4].setComponents(l-o,f-u,p-_,M-x).normalize(),e===Ai)n[5].setComponents(l+o,f+u,p+_,M+x).normalize();else if(e===Bo)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ip(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function j_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var En=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let x=0;x<c;x++){let M=x*u-r;g.push(M,-v,0),_.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let x=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),S=v+1+c*m;d.push(x,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`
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
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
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
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fv=`float getShadowMask() {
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
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,vy=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,My=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,Sy=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Ty=`#define TOON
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
}`,wy=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Q_,alphahash_pars_fragment:tx,alphamap_fragment:ex,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ax,batching_pars_vertex:ox,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:_x,color_fragment:xx,color_pars_fragment:vx,color_pars_vertex:yx,color_vertex:Mx,common:bx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Tx,displacementmap_vertex:wx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Px,envmap_fragment:Ix,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:Ox,fog_pars_vertex:Fx,fog_fragment:Bx,fog_pars_fragment:zx,gradientmap_pars_fragment:kx,lightmap_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:$x,lights_phong_fragment:Zx,lights_phong_pars_fragment:Jx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:tv,lights_fragment_end:ev,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:av,map_pars_fragment:ov,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:hv,metalnessmap_pars_fragment:uv,morphcolor_vertex:fv,morphnormal_vertex:dv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:gv,normal_fragment_maps:_v,normal_pars_fragment:xv,normal_pars_vertex:vv,normal_vertex:yv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:bv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Tv,opaque_fragment:wv,packing:Av,premultiplied_alpha_fragment:Rv,project_vertex:Cv,dithering_fragment:Pv,dithering_pars_fragment:Iv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Fv,skinbase_vertex:Bv,skinning_pars_vertex:zv,skinning_vertex:kv,skinnormal_vertex:Hv,specularmap_fragment:Vv,specularmap_pars_fragment:Gv,tonemapping_fragment:Wv,tonemapping_pars_fragment:Xv,transmission_fragment:qv,transmission_pars_fragment:Yv,uv_pars_fragment:$v,uv_pars_vertex:Zv,uv_vertex:Jv,worldpos_vertex:Kv,background_vert:jv,background_frag:Qv,backgroundCube_vert:ty,backgroundCube_frag:ey,cube_vert:ny,cube_frag:iy,depth_vert:sy,depth_frag:ry,distanceRGBA_vert:ay,distanceRGBA_frag:oy,equirect_vert:ly,equirect_frag:cy,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:fy,meshbasic_frag:dy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:_y,meshnormal_vert:xy,meshnormal_frag:vy,meshphong_vert:yy,meshphong_frag:My,meshphysical_vert:by,meshphysical_frag:Sy,meshtoon_vert:Ey,meshtoon_frag:Ty,points_vert:wy,points_frag:Ay,shadow_vert:Ry,shadow_frag:Cy,sprite_vert:Py,sprite_frag:Iy},pt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ui={basic:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:gn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:gn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:gn([pt.points,pt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:gn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:gn([pt.common,pt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:gn([pt.sprite,pt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:gn([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:gn([pt.lights,pt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var To={r:0,b:0,g:0};function Ly(i,t,e,n,s,r,a){let o=new qt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let v=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===fl)?(h===void 0&&(h=new Ct(new ti(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:br(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ct(new En(2,2),new Pi({name:"BackgroundMaterial",uniforms:br(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=he.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(To,Pp(i)),n.buffers.color.setClear(To.r,To.g,To.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:g}}function Dy(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(L,F,k,Z,Q){let j=!1;if(a){let nt=_(Z,k,F);c!==nt&&(c=nt,d(c.object)),j=m(L,Z,k,Q),j&&v(L,Z,k,Q)}else{let nt=F.wireframe===!0;(c.geometry!==Z.id||c.program!==k.id||c.wireframe!==nt)&&(c.geometry=Z.id,c.program=k.id,c.wireframe=nt,j=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,I(L,F,k,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,F,k){let Z=k.wireframe===!0,Q=o[L.id];Q===void 0&&(Q={},o[L.id]=Q);let j=Q[F.id];j===void 0&&(j={},Q[F.id]=j);let nt=j[Z];return nt===void 0&&(nt=p(f()),j[Z]=nt),nt}function p(L){let F=[],k=[],Z=[];for(let Q=0;Q<s;Q++)F[Q]=0,k[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:Z,object:L,attributes:{},index:null}}function m(L,F,k,Z){let Q=c.attributes,j=F.attributes,nt=0,O=k.getAttributes();for(let et in O)if(O[et].location>=0){let $=Q[et],X=j[et];if(X===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),$===void 0||$.attribute!==X||X&&$.data!==X.data)return!0;nt++}return c.attributesNum!==nt||c.index!==Z}function v(L,F,k,Z){let Q={},j=F.attributes,nt=0,O=k.getAttributes();for(let et in O)if(O[et].location>=0){let $=j[et];$===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let X={};X.attribute=$,$&&$.data&&(X.data=$.data),Q[et]=X,nt++}c.attributes=Q,c.attributesNum=nt,c.index=Z}function x(){let L=c.newAttributes;for(let F=0,k=L.length;F<k;F++)L[F]=0}function M(L){E(L,0)}function E(L,F){let k=c.newAttributes,Z=c.enabledAttributes,Q=c.attributeDivisors;k[L]=1,Z[L]===0&&(i.enableVertexAttribArray(L),Z[L]=1),Q[L]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,F),Q[L]=F)}function S(){let L=c.newAttributes,F=c.enabledAttributes;for(let k=0,Z=F.length;k<Z;k++)F[k]!==L[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function T(L,F,k,Z,Q,j,nt){nt===!0?i.vertexAttribIPointer(L,F,k,Q,j):i.vertexAttribPointer(L,F,k,Z,Q,j)}function I(L,F,k,Z){if(n.isWebGL2===!1&&(L.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Q=Z.attributes,j=k.getAttributes(),nt=F.defaultAttributeValues;for(let O in j){let et=j[O];if(et.location>=0){let B=Q[O];if(B===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let $=B.normalized,X=B.itemSize,ut=e.get(B);if(ut===void 0)continue;let ht=ut.buffer,bt=ut.type,Tt=ut.bytesPerElement,it=n.isWebGL2===!0&&(bt===i.INT||bt===i.UNSIGNED_INT||B.gpuType===xp);if(B.isInterleavedBufferAttribute){let Mt=B.data,C=Mt.stride,Y=B.offset;if(Mt.isInstancedInterleavedBuffer){for(let K=0;K<et.locationSize;K++)E(et.location+K,Mt.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let K=0;K<et.locationSize;K++)M(et.location+K);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let K=0;K<et.locationSize;K++)T(et.location+K,X/et.locationSize,bt,$,C*Tt,(Y+X/et.locationSize*K)*Tt,it)}else{if(B.isInstancedBufferAttribute){for(let Mt=0;Mt<et.locationSize;Mt++)E(et.location+Mt,B.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Mt=0;Mt<et.locationSize;Mt++)M(et.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Mt=0;Mt<et.locationSize;Mt++)T(et.location+Mt,X/et.locationSize,bt,$,X*Tt,X/et.locationSize*Mt*Tt,it)}}else if(nt!==void 0){let $=nt[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(et.location,$);break;case 3:i.vertexAttrib3fv(et.location,$);break;case 4:i.vertexAttrib4fv(et.location,$);break;default:i.vertexAttrib1fv(et.location,$)}}}}S()}function y(){V();for(let L in o){let F=o[L];for(let k in F){let Z=F[k];for(let Q in Z)g(Z[Q].object),delete Z[Q];delete F[k]}delete o[L]}}function A(L){if(o[L.id]===void 0)return;let F=o[L.id];for(let k in F){let Z=F[k];for(let Q in Z)g(Z[Q].object),delete Z[Q];delete F[k]}delete o[L.id]}function N(L){for(let F in o){let k=o[F];if(k[L.id]===void 0)continue;let Z=k[L.id];for(let Q in Z)g(Z[Q].object),delete Z[Q];delete k[L.id]}}function V(){J(),h=!0,c!==l&&(c=l,d(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:J,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:M,disableUnusedAttributes:S}}function Uy(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ny(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=a||t.has("OES_texture_float"),E=x&&M,S=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:S}}function Oy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wi,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,x=v*4,M=m.clippingState||null;l.value=M,M=h(g,f,x,d);for(let E=0;E!==x;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==_;++x,M+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Fy(i){let t=new WeakMap;function e(a,o){return o===ch?a.mapping=vr:o===hh&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ch||o===hh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _h(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zo=class extends Yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dr=4,Nd=[.125,.215,.35,.446,.526,.582],ws=20,Jc=new Zo,Od=new qt,Kc=null,jc=0,Qc=0,Es=(1+Math.sqrt(5))/2,hr=1/Es,Fd=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Es,hr),new P(0,Es,-hr),new P(hr,0,Es),new P(-hr,0,Es),new P(Es,hr,0),new P(-Es,hr,0)],Sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,jc,Qc),t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:ua,format:Qn,colorSpace:Ri,depthBuffer:!1},s=Bd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(r)),this._blurMaterial=zy(r,t,e)}return s}_compileMaterial(t){let e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,Jc)}_sceneToCubeUV(t,e,n,s){let o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Od),h.toneMapping=Zi,h.autoClear=!1;let d=new Ln({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Ct(new ti,d),_=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(Od),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):v===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let x=this._cubeSize;wo(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vr||t.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Jc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fd[(s-1)%Fd.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ct(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ws;p>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ws}`);let m=[],v=0;for(let T=0;T<ws;++T){let I=T/_,y=Math.exp(-I*I/2);m.push(y),T===0?v+=y:T<p&&(v+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let M=this._sizeLods[s],E=3*M*(s>x-dr?s-x+dr:0),S=4*(this._cubeSize-M);wo(e,E,S,3*M,2*M),l.setRenderTarget(e),l.render(u,Jc)}};function By(i){let t=[],e=[],n=[],s=i,r=i-dr+1+Nd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-dr?l=Nd[a-i+dr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,I=S>2?0:-1,y=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];v.set(y,_*g*S),x.set(f,p*g*S);let A=[S,S,S,S,S,S];M.set(A,m*g*S)}let E=new Qe;E.setAttribute("position",new Ye(v,_)),E.setAttribute("uv",new Ye(x,p)),E.setAttribute("faceIndex",new Ye(M,m)),t.push(E),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bd(i,t,e){let n=new Ci(i,t,e);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zy(i,t,e){let n=new Float32Array(ws),s=new P(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function zd(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function kd(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function ky(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ch||l===hh,h=l===vr||l===yr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Sr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Sr(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vy(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){let E=v[x+0],S=v[x+1],T=v[x+2];f.push(E,S,S,T,T,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let E=x+0,S=x+1,T=x+2;f.push(E,S,S,T,T,E)}}else return;let p=new(Rp(f)?qo:Xo)(f,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Gy(i,t,e,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,o,d*l),e.update(g,r,1)}function u(d,g,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,d*l,_),e.update(g,r,_)}function f(d,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,d,0,_);let m=0;for(let v=0;v<_;v++)m+=g[v];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Wy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xy(i,t){return i[0]-t[0]}function qy(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Yy(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Me,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],I=0;v===!0&&(I=1),x===!0&&(I=2),M===!0&&(I=3);let y=h.attributes.position.count*I,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*A*4*g),V=new Go(N,y,A,g);V.type=Yi,V.needsUpdate=!0;let J=I*4;for(let F=0;F<g;F++){let k=E[F],Z=S[F],Q=T[F],j=y*A*4*F;for(let nt=0;nt<k.count;nt++){let O=nt*J;v===!0&&(a.fromBufferAttribute(k,nt),N[j+O+0]=a.x,N[j+O+1]=a.y,N[j+O+2]=a.z,N[j+O+3]=0),x===!0&&(a.fromBufferAttribute(Z,nt),N[j+O+4]=a.x,N[j+O+5]=a.y,N[j+O+6]=a.z,N[j+O+7]=0),M===!0&&(a.fromBufferAttribute(Q,nt),N[j+O+8]=a.x,N[j+O+9]=a.y,N[j+O+10]=a.z,N[j+O+11]=Q.itemSize===4?a.w:1)}}_={count:g,texture:V,size:new mt(y,A)},r.set(h,_),h.addEventListener("dispose",L)}let p=0;for(let v=0;v<f.length;v++)p+=f[v];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let M=g[x];M[0]=x,M[1]=f[x]}g.sort(qy);for(let x=0;x<8;x++)x<d&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Xy);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let M=o[x],E=M[0],S=M[1];E!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+x)!==_[E]&&h.setAttribute("morphTarget"+x,_[E]),p&&h.getAttribute("morphNormal"+x)!==p[E]&&h.setAttribute("morphNormal"+x,p[E]),s[x]=S,m+=S):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function $y(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Jo=class extends Vn{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Rs,h!==Rs&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=qi),n===void 0&&h===Mr&&(n=As),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lp=new Vn,Dp=new Jo(1,1);Dp.compareFunction=Ap;var Up=new Go,Np=new mh,Op=new $o,Hd=[],Vd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),ze(e,n)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),ze(e,n)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),ze(e,n)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function a1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Dp:Lp;e.setTexture2D(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Np,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Op,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Up,s)}function p1(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return jy;case 35674:return Qy;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(i,t){i.uniform1fv(this.addr,t)}function g1(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function _1(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function x1(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function v1(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y1(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M1(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function E1(i,t){i.uniform3iv(this.addr,t)}function T1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function A1(i,t){i.uniform2uiv(this.addr,t)}function R1(i,t){i.uniform3uiv(this.addr,t)}function C1(i,t){i.uniform4uiv(this.addr,t)}function P1(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Lp,r[a])}function I1(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function L1(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Op,r[a])}function D1(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Up,r[a])}function U1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return _1;case 35666:return x1;case 35674:return v1;case 35675:return y1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return w1;case 36294:return A1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function qd(i,t){i.seq.push(t),i.map[t.id]=t}function N1(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),a=th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qd(e,c===void 0?new xh(o,i,t):new vh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new yh(o),qd(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);N1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O1=37297,F1=0;function B1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function z1(i){let t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(i),n;switch(t===e?n="":t===Fo&&e===Oo?n="LinearDisplayP3ToLinearSRGB":t===Oo&&e===Fo&&(n="LinearSRGBToLinearDisplayP3"),i){case Ri:case dl:return[n,"LinearTransferOETF"];case Ie:case jh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function $d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B1(i.getShaderSource(t),a)}else return s}function k1(i,t){let e=z1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function H1(i,t){let e;switch(t){case Yg:e="Linear";break;case $g:e="Reinhard";break;case Zg:e="OptimizedCineon";break;case Jh:e="ACESFilmic";break;case Kg:e="AgX";break;case Jg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function V1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(pr).join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(pr).join(`
`)}function W1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function Zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(q1,$1)}var Y1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $1(i,t){let e=Kt[t];if(e===void 0){let n=Y1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(Z1,J1)}function J1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case yr:t="ENVMAP_TYPE_CUBE";break;case fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:t="ENVMAP_MODE_REFRACTION";break}return t}function tM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gp:t="ENVMAP_BLENDING_MULTIPLY";break;case Xg:t="ENVMAP_BLENDING_MIX";break;case qg:t="ENVMAP_BLENDING_ADD";break}return t}function eM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function nM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=K1(e),c=j1(e),h=Q1(e),u=tM(e),f=eM(e),d=e.isWebGL2?"":V1(e),g=G1(e),_=W1(r),p=s.createProgram(),m,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(pr).join(`
`),m.length>0&&(m+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(pr).join(`
`),v.length>0&&(v+=`
`)):(m=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),v=[d,jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Zi?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,k1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Mh(a),a=Zd(a,e),a=Jd(a,e),o=Mh(o),o=Zd(o,e),o=Jd(o,e),a=Kd(a),o=Kd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+m+a,E=x+v+o,S=Yd(s,s.VERTEX_SHADER,M),T=Yd(s,s.FRAGMENT_SHADER,E);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(V){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(S).trim(),F=s.getShaderInfoLog(T).trim(),k=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let Q=$d(s,S,"vertex"),j=$d(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+Q+`
`+j)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||F==="")&&(Z=!1);Z&&(V.diagnostics={runnable:k,programLog:J,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:v}})}s.deleteShader(S),s.deleteShader(T),y=new xr(s,p),A=X1(s,p)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,O1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var iM=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=iM++,this.code=t,this.usedTimes=0}};function sM(i,t,e,n,s,r,a){let o=new pa,l=new bh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function p(y,A,N,V,J){let L=V.fog,F=J.geometry,k=y.isMeshStandardMaterial?V.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),Q=Z&&Z.mapping===fl?Z.image.height:null,j=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=nt!==void 0?nt.length:0,et=0;F.morphAttributes.position!==void 0&&(et=1),F.morphAttributes.normal!==void 0&&(et=2),F.morphAttributes.color!==void 0&&(et=3);let B,$,X,ut;if(j){let un=ui[j];B=un.vertexShader,$=un.fragmentShader}else B=y.vertexShader,$=y.fragmentShader,l.update(y),X=l.getVertexShaderID(y),ut=l.getFragmentShaderID(y);let ht=i.getRenderTarget(),bt=J.isInstancedMesh===!0,Tt=J.isBatchedMesh===!0,it=!!y.map,Mt=!!y.matcap,C=!!Z,Y=!!y.aoMap,K=!!y.lightMap,rt=!!y.bumpMap,tt=!!y.normalMap,Et=!!y.displacementMap,ft=!!y.emissiveMap,w=!!y.metalnessMap,b=!!y.roughnessMap,H=y.anisotropy>0,lt=y.clearcoat>0,at=y.iridescence>0,st=y.sheen>0,Pt=y.transmission>0,gt=H&&!!y.anisotropyMap,St=lt&&!!y.clearcoatMap,Dt=lt&&!!y.clearcoatNormalMap,$t=lt&&!!y.clearcoatRoughnessMap,ot=at&&!!y.iridescenceMap,oe=at&&!!y.iridescenceThicknessMap,ie=st&&!!y.sheenColorMap,Vt=st&&!!y.sheenRoughnessMap,Lt=!!y.specularMap,wt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,ce=Pt&&!!y.transmissionMap,Ae=Pt&&!!y.thicknessMap,te=!!y.gradientMap,dt=!!y.alphaMap,U=y.alphaTest>0,_t=!!y.alphaHash,xt=!!y.extensions,Ot=!!F.attributes.uv1,Ut=!!F.attributes.uv2,de=!!F.attributes.uv3,pe=Zi;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(pe=i.toneMapping),{isWebGL2:h,shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:B,fragmentShader:$,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Tt,instancing:bt,instancingColor:bt&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ri,map:it,matcap:Mt,envMap:C,envMapMode:C&&Z.mapping,envMapCubeUVHeight:Q,aoMap:Y,lightMap:K,bumpMap:rt,normalMap:tt,displacementMap:f&&Et,emissiveMap:ft,normalMapObjectSpace:tt&&y.normalMapType===c_,normalMapTangentSpace:tt&&y.normalMapType===wp,metalnessMap:w,roughnessMap:b,anisotropy:H,anisotropyMap:gt,clearcoat:lt,clearcoatMap:St,clearcoatNormalMap:Dt,clearcoatRoughnessMap:$t,iridescence:at,iridescenceMap:ot,iridescenceThicknessMap:oe,sheen:st,sheenColorMap:ie,sheenRoughnessMap:Vt,specularMap:Lt,specularColorMap:wt,specularIntensityMap:Jt,transmission:Pt,transmissionMap:ce,thicknessMap:Ae,gradientMap:te,opaque:y.transparent===!1&&y.blending===gr,alphaMap:dt,alphaTest:U,alphaHash:_t,combine:y.combine,mapUv:it&&_(y.map.channel),aoMapUv:Y&&_(y.aoMap.channel),lightMapUv:K&&_(y.lightMap.channel),bumpMapUv:rt&&_(y.bumpMap.channel),normalMapUv:tt&&_(y.normalMap.channel),displacementMapUv:Et&&_(y.displacementMap.channel),emissiveMapUv:ft&&_(y.emissiveMap.channel),metalnessMapUv:w&&_(y.metalnessMap.channel),roughnessMapUv:b&&_(y.roughnessMap.channel),anisotropyMapUv:gt&&_(y.anisotropyMap.channel),clearcoatMapUv:St&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(y.sheenRoughnessMap.channel),specularMapUv:Lt&&_(y.specularMap.channel),specularColorMapUv:wt&&_(y.specularColorMap.channel),specularIntensityMapUv:Jt&&_(y.specularIntensityMap.channel),transmissionMapUv:ce&&_(y.transmissionMap.channel),thicknessMapUv:Ae&&_(y.thicknessMap.channel),alphaMapUv:dt&&_(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Ut,vertexUv3s:de,pointsUvs:J.isPoints===!0&&!!F.attributes.uv&&(it||dt),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:et,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:it&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===In,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:xt&&y.extensions.derivatives===!0,extensionFragDepth:xt&&y.extensions.fragDepth===!0,extensionDrawBuffers:xt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)A.push(N),A.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(A,y),x(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function v(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function x(y,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function M(y){let A=g[y.type],N;if(A){let V=ui[A];N=Y_.clone(V.uniforms)}else N=y.uniforms;return N}function E(y,A){let N;for(let V=0,J=c.length;V<J;V++){let L=c[V];if(L.cacheKey===A){N=L,++N.usedTimes;break}}return N===void 0&&(N=new nM(i,A,y,r),c.push(N)),N}function S(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),y.destroy()}}function T(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:I}}function rM(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function aM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function o(u,f,d,g,_,p){let m=a(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,_,p){let m=a(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||aM),n.length>1&&n.sort(f||Qd),s.length>1&&s.sort(f||Qd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function oM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tp,i.set(n,[a])):s>=r.length?(a=new tp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new qt};break;case"SpotLight":e={position:new P,direction:new P,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function cM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hM=0;function uM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fM(i,t){let e=new lM,n=cM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new we,o=new we;function l(h,u){let f=0,d=0,g=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let _=0,p=0,m=0,v=0,x=0,M=0,E=0,S=0,T=0,I=0,y=0;h.sort(uM);let A=u===!0?Math.PI:1;for(let V=0,J=h.length;V<J;V++){let L=h[V],F=L.color,k=L.intensity,Z=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=F.r*k*A,d+=F.g*k*A,g+=F.b*k*A;else if(L.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(L.sh.coefficients[j],k);y++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity*A),L.castShadow){let nt=L.shadow,O=n.get(L);O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,s.directionalShadow[_]=O,s.directionalShadowMap[_]=Q,s.directionalShadowMatrix[_]=L.shadow.matrix,M++}s.directional[_]=j,_++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(k*A),j.distance=Z,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,s.spot[m]=j;let nt=L.shadow;if(L.map&&(s.spotLightMap[T]=L.map,T++,nt.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[m]=nt.matrix,L.castShadow){let O=n.get(L);O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,s.spotShadow[m]=O,s.spotShadowMap[m]=Q,S++}m++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=j,v++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity*A),j.distance=L.distance,j.decay=L.decay,L.castShadow){let nt=L.shadow,O=n.get(L);O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,O.shadowCameraNear=nt.camera.near,O.shadowCameraFar=nt.camera.far,s.pointShadow[p]=O,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=L.shadow.matrix,E++}s.point[p]=j,p++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(k*A),j.groundColor.copy(L.groundColor).multiplyScalar(k*A),s.hemi[x]=j,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==_||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==v||N.hemiLength!==x||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==S||N.numSpotMaps!==T||N.numLightProbes!==y)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=v,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=S+T-I,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=y,N.directionalLength=_,N.pointLength=p,N.spotLength=m,N.rectAreaLength=v,N.hemiLength=x,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=S,N.numSpotMaps=T,N.numLightProbes=y,s.version=hM++)}function c(h,u){let f=0,d=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let M=h[v];if(M.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=s.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),a.copy(M.matrixWorld),a.premultiply(m),o.extractRotation(a),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=s.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=s.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function ep(i,t){let e=new fM(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dM(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new ep(i,t),e.set(r,[l])):a>=o.length?(l=new ep(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Eh=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Th=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`;function gM(i,t,e){let n=new ma,s=new mt,r=new mt,a=new Me,o=new Eh({depthPacking:l_}),l=new Th,c={},h=e.maxTextureSize,u={[fi]:Ne,[Ne]:fi,[In]:In},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mp;let m=this.type;this.render=function(S,T,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending($i),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=m!==Ti&&this.type===Ti,L=m===Ti&&this.type!==Ti;for(let F=0,k=S.length;F<k;F++){let Z=S[F],Q=Z.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let j=Q.getFrameExtents();if(s.multiply(j),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,Q.mapSize.y=r.y)),Q.map===null||J===!0||L===!0){let O=this.type!==Ti?{minFilter:_n,magFilter:_n}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ci(s.x,s.y,O),Q.map.texture.name=Z.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let nt=Q.getViewportCount();for(let O=0;O<nt;O++){let et=Q.getViewport(O);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a),Q.updateMatrices(Z,O),n=Q.getFrustum(),M(T,I,Q.camera,Z,this.type)}Q.isPointLightShadow!==!0&&this.type===Ti&&v(Q,I),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,A,N)};function v(S,T){let I=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,I,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,I,d,_,null)}function x(S,T,I,y){let A=null,N=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=I.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=A.uuid,J=T.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let F=L[J];F===void 0&&(F=A.clone(),L[J]=F,T.addEventListener("dispose",E)),A=F}if(A.visible=T.visible,A.wireframe=T.wireframe,y===Ti?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:u[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=i.properties.get(A);V.light=I}return A}function M(S,T,I,y,A){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Ti)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let J=t.update(S),L=S.material;if(Array.isArray(L)){let F=J.groups;for(let k=0,Z=F.length;k<Z;k++){let Q=F[k],j=L[Q.materialIndex];if(j&&j.visible){let nt=x(S,j,y,A);S.onBeforeShadow(i,S,T,I,J,nt,Q),i.renderBufferDirect(I,null,J,nt,S,Q),S.onAfterShadow(i,S,T,I,J,nt,Q)}}}else if(L.visible){let F=x(S,L,y,A);S.onBeforeShadow(i,S,T,I,J,F,null),i.renderBufferDirect(I,null,J,F,S,null),S.onAfterShadow(i,S,T,I,J,F,null)}}let V=S.children;for(let J=0,L=V.length;J<L;J++)M(V[J],T,I,y,A)}function E(S){S.target.removeEventListener("dispose",E);for(let I in c){let y=c[I],A=S.target.uuid;A in y&&(y[A].dispose(),delete y[A])}}}function _M(i,t,e){let n=e.isWebGL2;function s(){let U=!1,_t=new Me,xt=null,Ot=new Me(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!U&&(i.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){U=Ut},setClear:function(Ut,de,pe,Ve,un){un===!0&&(Ut*=Ve,de*=Ve,pe*=Ve),_t.set(Ut,de,pe,Ve),Ot.equals(_t)===!1&&(i.clearColor(Ut,de,pe,Ve),Ot.copy(_t))},reset:function(){U=!1,xt=null,Ot.set(-1,0,0,0)}}}function r(){let U=!1,_t=null,xt=null,Ot=null;return{setTest:function(Ut){Ut?Tt(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!U&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(xt!==Ut){switch(Ut){case Bg:i.depthFunc(i.NEVER);break;case zg:i.depthFunc(i.ALWAYS);break;case kg:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case Hg:i.depthFunc(i.EQUAL);break;case Vg:i.depthFunc(i.GEQUAL);break;case Gg:i.depthFunc(i.GREATER);break;case Wg:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ut}},setLocked:function(Ut){U=Ut},setClear:function(Ut){Ot!==Ut&&(i.clearDepth(Ut),Ot=Ut)},reset:function(){U=!1,_t=null,xt=null,Ot=null}}}function a(){let U=!1,_t=null,xt=null,Ot=null,Ut=null,de=null,pe=null,Ve=null,un=null;return{setTest:function(me){U||(me?Tt(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(me){_t!==me&&!U&&(i.stencilMask(me),_t=me)},setFunc:function(me,fn,ri){(xt!==me||Ot!==fn||Ut!==ri)&&(i.stencilFunc(me,fn,ri),xt=me,Ot=fn,Ut=ri)},setOp:function(me,fn,ri){(de!==me||pe!==fn||Ve!==ri)&&(i.stencilOp(me,fn,ri),de=me,pe=fn,Ve=ri)},setLocked:function(me){U=me},setClear:function(me){un!==me&&(i.clearStencil(me),un=me)},reset:function(){U=!1,_t=null,xt=null,Ot=null,Ut=null,de=null,pe=null,Ve=null,un=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,_=[],p=null,m=!1,v=null,x=null,M=null,E=null,S=null,T=null,I=null,y=new qt(0,0,0),A=0,N=!1,V=null,J=null,L=null,F=null,k=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,j=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Q=j>=1):nt.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Q=j>=2);let O=null,et={},B=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),X=new Me().fromArray(B),ut=new Me().fromArray($);function ht(U,_t,xt,Ot){let Ut=new Uint8Array(4),de=i.createTexture();i.bindTexture(U,de),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<xt;pe++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(_t+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return de}let bt={};bt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(bt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Tt(i.DEPTH_TEST),l.setFunc(Lo),ft(!1),w(Uf),Tt(i.CULL_FACE),tt($i);function Tt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function it(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Mt(U,_t){return d[U]!==_t?(i.bindFramebuffer(U,_t),d[U]=_t,n&&(U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function C(U,_t){let xt=_,Ot=!1;if(U)if(xt=g.get(_t),xt===void 0&&(xt=[],g.set(_t,xt)),U.isWebGLMultipleRenderTargets){let Ut=U.texture;if(xt.length!==Ut.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let de=0,pe=Ut.length;de<pe;de++)xt[de]=i.COLOR_ATTACHMENT0+de;xt.length=Ut.length,Ot=!0}}else xt[0]!==i.COLOR_ATTACHMENT0&&(xt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else xt[0]!==i.BACK&&(xt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function Y(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let K={[Ts]:i.FUNC_ADD,[Sg]:i.FUNC_SUBTRACT,[Eg]:i.FUNC_REVERSE_SUBTRACT};if(n)K[Bf]=i.MIN,K[zf]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(K[Bf]=U.MIN_EXT,K[zf]=U.MAX_EXT)}let rt={[Tg]:i.ZERO,[wg]:i.ONE,[Ag]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Dg]:i.SRC_ALPHA_SATURATE,[Ig]:i.DST_COLOR,[Cg]:i.DST_ALPHA,[Rg]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[Lg]:i.ONE_MINUS_DST_COLOR,[Pg]:i.ONE_MINUS_DST_ALPHA,[Ug]:i.CONSTANT_COLOR,[Ng]:i.ONE_MINUS_CONSTANT_COLOR,[Og]:i.CONSTANT_ALPHA,[Fg]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(U,_t,xt,Ot,Ut,de,pe,Ve,un,me){if(U===$i){m===!0&&(it(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),U!==bg){if(U!==v||me!==N){if((x!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),x=Ts,S=Ts),me)switch(U){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nf:i.blendFunc(i.ONE,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ff:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,E=null,T=null,I=null,y.set(0,0,0),A=0,v=U,N=me}return}Ut=Ut||_t,de=de||xt,pe=pe||Ot,(_t!==x||Ut!==S)&&(i.blendEquationSeparate(K[_t],K[Ut]),x=_t,S=Ut),(xt!==M||Ot!==E||de!==T||pe!==I)&&(i.blendFuncSeparate(rt[xt],rt[Ot],rt[de],rt[pe]),M=xt,E=Ot,T=de,I=pe),(Ve.equals(y)===!1||un!==A)&&(i.blendColor(Ve.r,Ve.g,Ve.b,un),y.copy(Ve),A=un),v=U,N=!1}function Et(U,_t){U.side===In?it(i.CULL_FACE):Tt(i.CULL_FACE);let xt=U.side===Ne;_t&&(xt=!xt),ft(xt),U.blending===gr&&U.transparent===!1?tt($i):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Ot=U.stencilWrite;c.setTest(Ot),Ot&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),H(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function w(U){U!==vg?(Tt(i.CULL_FACE),U!==J&&(U===Uf?i.cullFace(i.BACK):U===yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),J=U}function b(U){U!==L&&(Q&&i.lineWidth(U),L=U)}function H(U,_t,xt){U?(Tt(i.POLYGON_OFFSET_FILL),(F!==_t||k!==xt)&&(i.polygonOffset(_t,xt),F=_t,k=xt)):it(i.POLYGON_OFFSET_FILL)}function lt(U){U?Tt(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function at(U){U===void 0&&(U=i.TEXTURE0+Z-1),O!==U&&(i.activeTexture(U),O=U)}function st(U,_t,xt){xt===void 0&&(O===null?xt=i.TEXTURE0+Z-1:xt=O);let Ot=et[xt];Ot===void 0&&(Ot={type:void 0,texture:void 0},et[xt]=Ot),(Ot.type!==U||Ot.texture!==_t)&&(O!==xt&&(i.activeTexture(xt),O=xt),i.bindTexture(U,_t||bt[U]),Ot.type=U,Ot.texture=_t)}function Pt(){let U=et[O];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(U){X.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function ce(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function Ae(U,_t){let xt=u.get(_t);xt===void 0&&(xt=new WeakMap,u.set(_t,xt));let Ot=xt.get(U);Ot===void 0&&(Ot=i.getUniformBlockIndex(_t,U.name),xt.set(U,Ot))}function te(U,_t){let Ot=u.get(_t).get(U);h.get(_t)!==Ot&&(i.uniformBlockBinding(_t,Ot,U.__bindingPointIndex),h.set(_t,Ot))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},O=null,et={},d={},g=new WeakMap,_=[],p=null,m=!1,v=null,x=null,M=null,E=null,S=null,T=null,I=null,y=new qt(0,0,0),A=0,N=!1,V=null,J=null,L=null,F=null,k=null,X.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Tt,disable:it,bindFramebuffer:Mt,drawBuffers:C,useProgram:Y,setBlending:tt,setMaterial:Et,setFlipSided:ft,setCullFace:w,setLineWidth:b,setPolygonOffset:H,setScissorTest:lt,activeTexture:at,bindTexture:st,unbindTexture:Pt,compressedTexImage2D:gt,compressedTexImage3D:St,texImage2D:Lt,texImage3D:wt,updateUBOMapping:Ae,uniformBlockBinding:te,texStorage2D:ie,texStorage3D:Vt,texSubImage2D:Dt,texSubImage3D:$t,compressedTexSubImage2D:ot,compressedTexSubImage3D:oe,scissor:Jt,viewport:ce,reset:dt}}function xM(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return d?new OffscreenCanvas(w,b):ko("canvas")}function _(w,b,H,lt){let at=1;if((w.width>lt||w.height>lt)&&(at=lt/Math.max(w.width,w.height)),at<1||b===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let st=b?zo:Math.floor,Pt=st(at*w.width),gt=st(at*w.height);u===void 0&&(u=g(Pt,gt));let St=H?g(Pt,gt):u;return St.width=Pt,St.height=gt,St.getContext("2d").drawImage(w,0,0,Pt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Pt+"x"+gt+")."),St}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function p(w){return dh(w.width)&&dh(w.height)}function m(w){return o?!1:w.wrapS!==jn||w.wrapT!==jn||w.minFilter!==_n&&w.minFilter!==kn}function v(w,b){return w.generateMipmaps&&b&&w.minFilter!==_n&&w.minFilter!==kn}function x(w){i.generateMipmap(w)}function M(w,b,H,lt,at=!1){if(o===!1)return b;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let st=b;if(b===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),b===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RGBA){let Pt=at?No:he.getTransfer(lt);H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=Pt===xe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function E(w,b,H){return v(w,H)===!0||w.isFramebufferTexture&&w.minFilter!==_n&&w.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function S(w){return w===_n||w===kf||w===wc?i.NEAREST:i.LINEAR}function T(w){let b=w.target;b.removeEventListener("dispose",T),y(b),b.isVideoTexture&&h.delete(b)}function I(w){let b=w.target;b.removeEventListener("dispose",I),N(b)}function y(w){let b=n.get(w);if(b.__webglInit===void 0)return;let H=w.source,lt=f.get(H);if(lt){let at=lt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&A(w),Object.keys(lt).length===0&&f.delete(H)}n.remove(w)}function A(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let H=w.source,lt=f.get(H);delete lt[b.__cacheKey],a.memory.textures--}function N(w){let b=w.texture,H=n.get(w),lt=n.get(b);if(lt.__webglTexture!==void 0&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(H.__webglFramebuffer[at]))for(let st=0;st<H.__webglFramebuffer[at].length;st++)i.deleteFramebuffer(H.__webglFramebuffer[at][st]);else i.deleteFramebuffer(H.__webglFramebuffer[at]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[at])}else{if(Array.isArray(H.__webglFramebuffer))for(let at=0;at<H.__webglFramebuffer.length;at++)i.deleteFramebuffer(H.__webglFramebuffer[at]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let at=0;at<H.__webglColorRenderbuffer.length;at++)H.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[at]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let at=0,st=b.length;at<st;at++){let Pt=n.get(b[at]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(b[at])}n.remove(b),n.remove(w)}let V=0;function J(){V=0}function L(){let w=V;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function F(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function k(w,b){let H=n.get(w);if(w.isVideoTexture&&Et(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){let lt=w.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,w,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function Z(w,b){let H=n.get(w);if(w.version>0&&H.__version!==w.version){X(H,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Q(w,b){let H=n.get(w);if(w.version>0&&H.__version!==w.version){X(H,w,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function j(w,b){let H=n.get(w);if(w.version>0&&H.__version!==w.version){ut(H,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let nt={[ca]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[uh]:i.MIRRORED_REPEAT},O={[_n]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[jg]:i.LINEAR_MIPMAP_NEAREST,[ha]:i.LINEAR_MIPMAP_LINEAR},et={[h_]:i.NEVER,[g_]:i.ALWAYS,[u_]:i.LESS,[Ap]:i.LEQUAL,[f_]:i.EQUAL,[m_]:i.GEQUAL,[d_]:i.GREATER,[p_]:i.NOTEQUAL};function B(w,b,H){if(H?(i.texParameteri(w,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,nt[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,O[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,O[b.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==jn||b.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,S(b.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==_n&&b.minFilter!==kn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===_n||b.minFilter!==wc&&b.minFilter!==ha||b.type===Yi&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===ua&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(w,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function $(w,b){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));let lt=b.source,at=f.get(lt);at===void 0&&(at={},f.set(lt,at));let st=F(b);if(st!==w.__cacheKey){at[st]===void 0&&(at[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[st].usedTimes++;let Pt=at[w.__cacheKey];Pt!==void 0&&(at[w.__cacheKey].usedTimes--,Pt.usedTimes===0&&A(b)),w.__cacheKey=st,w.__webglTexture=at[st].texture}return H}function X(w,b,H){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let at=$(w,b),st=b.source;e.bindTexture(lt,w.__webglTexture,i.TEXTURE0+H);let Pt=n.get(st);if(st.version!==Pt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let gt=he.getPrimaries(he.workingColorSpace),St=b.colorSpace===Hn?null:he.getPrimaries(b.colorSpace),Dt=b.colorSpace===Hn||gt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let $t=m(b)&&p(b.image)===!1,ot=_(b.image,$t,!1,s.maxTextureSize);ot=ft(b,ot);let oe=p(ot)||o,ie=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Lt=M(b.internalFormat,ie,Vt,b.colorSpace,b.isVideoTexture);B(lt,b,oe);let wt,Jt=b.mipmaps,ce=o&&b.isVideoTexture!==!0&&Lt!==Ep,Ae=Pt.__version===void 0||at===!0,te=E(b,ot,oe);if(b.isDepthTexture)Lt=i.DEPTH_COMPONENT,o?b.type===Yi?Lt=i.DEPTH_COMPONENT32F:b.type===qi?Lt=i.DEPTH_COMPONENT24:b.type===As?Lt=i.DEPTH24_STENCIL8:Lt=i.DEPTH_COMPONENT16:b.type===Yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Rs&&Lt===i.DEPTH_COMPONENT&&b.type!==Kh&&b.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=qi,Vt=r.convert(b.type)),b.format===Mr&&Lt===i.DEPTH_COMPONENT&&(Lt=i.DEPTH_STENCIL,b.type!==As&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=As,Vt=r.convert(b.type))),Ae&&(ce?e.texStorage2D(i.TEXTURE_2D,1,Lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Lt,ot.width,ot.height,0,ie,Vt,null));else if(b.isDataTexture)if(Jt.length>0&&oe){ce&&Ae&&e.texStorage2D(i.TEXTURE_2D,te,Lt,Jt[0].width,Jt[0].height);for(let dt=0,U=Jt.length;dt<U;dt++)wt=Jt[dt],ce?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,ie,Vt,wt.data):e.texImage2D(i.TEXTURE_2D,dt,Lt,wt.width,wt.height,0,ie,Vt,wt.data);b.generateMipmaps=!1}else ce?(Ae&&e.texStorage2D(i.TEXTURE_2D,te,Lt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,ie,Vt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,ot.width,ot.height,0,ie,Vt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Lt,Jt[0].width,Jt[0].height,ot.depth);for(let dt=0,U=Jt.length;dt<U;dt++)wt=Jt[dt],b.format!==Qn?ie!==null?ce?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,ie,wt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Lt,wt.width,wt.height,ot.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,ie,Vt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Lt,wt.width,wt.height,ot.depth,0,ie,Vt,wt.data)}else{ce&&Ae&&e.texStorage2D(i.TEXTURE_2D,te,Lt,Jt[0].width,Jt[0].height);for(let dt=0,U=Jt.length;dt<U;dt++)wt=Jt[dt],b.format!==Qn?ie!==null?ce?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,ie,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Lt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,ie,Vt,wt.data):e.texImage2D(i.TEXTURE_2D,dt,Lt,wt.width,wt.height,0,ie,Vt,wt.data)}else if(b.isDataArrayTexture)ce?(Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Lt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,ie,Vt,ot.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,ot.width,ot.height,ot.depth,0,ie,Vt,ot.data);else if(b.isData3DTexture)ce?(Ae&&e.texStorage3D(i.TEXTURE_3D,te,Lt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,ie,Vt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,ot.width,ot.height,ot.depth,0,ie,Vt,ot.data);else if(b.isFramebufferTexture){if(Ae)if(ce)e.texStorage2D(i.TEXTURE_2D,te,Lt,ot.width,ot.height);else{let dt=ot.width,U=ot.height;for(let _t=0;_t<te;_t++)e.texImage2D(i.TEXTURE_2D,_t,Lt,dt,U,0,ie,Vt,null),dt>>=1,U>>=1}}else if(Jt.length>0&&oe){ce&&Ae&&e.texStorage2D(i.TEXTURE_2D,te,Lt,Jt[0].width,Jt[0].height);for(let dt=0,U=Jt.length;dt<U;dt++)wt=Jt[dt],ce?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ie,Vt,wt):e.texImage2D(i.TEXTURE_2D,dt,Lt,ie,Vt,wt);b.generateMipmaps=!1}else ce?(Ae&&e.texStorage2D(i.TEXTURE_2D,te,Lt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,Vt,ot)):e.texImage2D(i.TEXTURE_2D,0,Lt,ie,Vt,ot);v(b,oe)&&x(lt),Pt.__version=st.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ut(w,b,H){if(b.image.length!==6)return;let lt=$(w,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);let st=n.get(at);if(at.version!==st.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);let Pt=he.getPrimaries(he.workingColorSpace),gt=b.colorSpace===Hn?null:he.getPrimaries(b.colorSpace),St=b.colorSpace===Hn||Pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,$t=b.image[0]&&b.image[0].isDataTexture,ot=[];for(let dt=0;dt<6;dt++)!Dt&&!$t?ot[dt]=_(b.image[dt],!1,!0,s.maxCubemapSize):ot[dt]=$t?b.image[dt].image:b.image[dt],ot[dt]=ft(b,ot[dt]);let oe=ot[0],ie=p(oe)||o,Vt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),wt=M(b.internalFormat,Vt,Lt,b.colorSpace),Jt=o&&b.isVideoTexture!==!0,ce=st.__version===void 0||lt===!0,Ae=E(b,oe,ie);B(i.TEXTURE_CUBE_MAP,b,ie);let te;if(Dt){Jt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,wt,oe.width,oe.height);for(let dt=0;dt<6;dt++){te=ot[dt].mipmaps;for(let U=0;U<te.length;U++){let _t=te[U];b.format!==Qn?Vt!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,wt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,_t.width,_t.height,Vt,Lt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,wt,_t.width,_t.height,0,Vt,Lt,_t.data)}}}else{te=b.mipmaps,Jt&&ce&&(te.length>0&&Ae++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,wt,ot[0].width,ot[0].height));for(let dt=0;dt<6;dt++)if($t){Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot[dt].width,ot[dt].height,Vt,Lt,ot[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,ot[dt].width,ot[dt].height,0,Vt,Lt,ot[dt].data);for(let U=0;U<te.length;U++){let xt=te[U].image[dt].image;Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,xt.width,xt.height,Vt,Lt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,wt,xt.width,xt.height,0,Vt,Lt,xt.data)}}else{Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Vt,Lt,ot[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,Vt,Lt,ot[dt]);for(let U=0;U<te.length;U++){let _t=te[U];Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,Vt,Lt,_t.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,wt,Vt,Lt,_t.image[dt])}}}v(b,ie)&&x(i.TEXTURE_CUBE_MAP),st.__version=at.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ht(w,b,H,lt,at,st){let Pt=r.convert(H.format,H.colorSpace),gt=r.convert(H.type),St=M(H.internalFormat,Pt,gt,H.colorSpace);if(!n.get(b).__hasExternalTextures){let $t=Math.max(1,b.width>>st),ot=Math.max(1,b.height>>st);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,st,St,$t,ot,b.depth,0,Pt,gt,null):e.texImage2D(at,st,St,$t,ot,0,Pt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,at,n.get(H).__webglTexture,0,rt(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,at,n.get(H).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(w,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer&&!b.stencilBuffer){let lt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(H||tt(b)){let at=b.depthTexture;at&&at.isDepthTexture&&(at.type===Yi?lt=i.DEPTH_COMPONENT32F:at.type===qi&&(lt=i.DEPTH_COMPONENT24));let st=rt(b);tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,lt,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,lt,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(b.depthBuffer&&b.stencilBuffer){let lt=rt(b);H&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,b.width,b.height):tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let lt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let at=0;at<lt.length;at++){let st=lt[at],Pt=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),St=M(st.internalFormat,Pt,gt,st.colorSpace),Dt=rt(b);H&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,St,b.width,b.height):tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);let lt=n.get(b.depthTexture).__webglTexture,at=rt(b);if(b.depthTexture.format===Rs)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(b.depthTexture.format===Mr)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function it(w){let b=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,w)}else if(H){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]=i.createRenderbuffer(),bt(b.__webglDepthbuffer[lt],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),bt(b.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(w,b,H){let lt=n.get(w);b!==void 0&&ht(lt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&it(w)}function C(w){let b=w.texture,H=n.get(w),lt=n.get(b);w.addEventListener("dispose",I),w.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,a.memory.textures++);let at=w.isWebGLCubeRenderTarget===!0,st=w.isWebGLMultipleRenderTargets===!0,Pt=p(w)||o;if(at){H.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(o&&b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[gt]=[];for(let St=0;St<b.mipmaps.length;St++)H.__webglFramebuffer[gt][St]=i.createFramebuffer()}else H.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)H.__webglFramebuffer[gt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let gt=w.texture;for(let St=0,Dt=gt.length;St<Dt;St++){let $t=n.get(gt[St]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&tt(w)===!1){let gt=st?b:[b];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let St=0;St<gt.length;St++){let Dt=gt[St];H.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[St]);let $t=r.convert(Dt.format,Dt.colorSpace),ot=r.convert(Dt.type),oe=M(Dt.internalFormat,$t,ot,Dt.colorSpace,w.isXRRenderTarget===!0),ie=rt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,H.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(H.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),B(i.TEXTURE_CUBE_MAP,b,Pt);for(let gt=0;gt<6;gt++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(H.__webglFramebuffer[gt][St],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,St);else ht(H.__webglFramebuffer[gt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);v(b,Pt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let gt=w.texture;for(let St=0,Dt=gt.length;St<Dt;St++){let $t=gt[St],ot=n.get($t);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),B(i.TEXTURE_2D,$t,Pt),ht(H.__webglFramebuffer,w,$t,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),v($t,Pt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?gt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,lt.__webglTexture),B(gt,b,Pt),o&&b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(H.__webglFramebuffer[St],w,b,i.COLOR_ATTACHMENT0,gt,St);else ht(H.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,gt,0);v(b,Pt)&&x(gt),e.unbindTexture()}w.depthBuffer&&it(w)}function Y(w){let b=p(w)||o,H=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let lt=0,at=H.length;lt<at;lt++){let st=H[lt];if(v(st,b)){let Pt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,gt=n.get(st).__webglTexture;e.bindTexture(Pt,gt),x(Pt),e.unbindTexture()}}}function K(w){if(o&&w.samples>0&&tt(w)===!1){let b=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],H=w.width,lt=w.height,at=i.COLOR_BUFFER_BIT,st=[],Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(w),St=w.isWebGLMultipleRenderTargets===!0;if(St)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){st.push(i.COLOR_ATTACHMENT0+Dt),w.depthBuffer&&st.push(Pt);let $t=gt.__ignoreDepthValues!==void 0?gt.__ignoreDepthValues:!1;if($t===!1&&(w.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),St&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Dt]),$t===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Pt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Pt])),St){let ot=n.get(b[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Dt]);let $t=n.get(b[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}}function rt(w){return Math.min(s.maxSamples,w.samples)}function tt(w){let b=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(w){let b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function ft(w,b){let H=w.colorSpace,lt=w.format,at=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===fh||H!==Ri&&H!==Hn&&(he.getTransfer(H)===xe?o===!1?t.has("EXT_sRGB")===!0&&lt===Qn?(w.format=fh,w.minFilter=kn,w.generateMipmaps=!1):b=Ho.sRGBToLinear(b):(lt!==Qn||at!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=Mt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=tt}function vM(i,t,e){let n=e.isWebGL2;function s(r,a=Hn){let o,l=he.getTransfer(a);if(r===Ji)return i.UNSIGNED_BYTE;if(r===vp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===yp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Qg)return i.BYTE;if(r===t_)return i.SHORT;if(r===Kh)return i.UNSIGNED_SHORT;if(r===xp)return i.INT;if(r===qi)return i.UNSIGNED_INT;if(r===Yi)return i.FLOAT;if(r===ua)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===e_)return i.ALPHA;if(r===Qn)return i.RGBA;if(r===n_)return i.LUMINANCE;if(r===i_)return i.LUMINANCE_ALPHA;if(r===Rs)return i.DEPTH_COMPONENT;if(r===Mr)return i.DEPTH_STENCIL;if(r===fh)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===s_)return i.RED;if(r===Mp)return i.RED_INTEGER;if(r===r_)return i.RG;if(r===bp)return i.RG_INTEGER;if(r===Sp)return i.RGBA_INTEGER;if(r===Ac||r===Rc||r===Cc||r===Pc)if(l===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ac)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ac)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Rc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hf||r===Vf||r===Gf||r===Wf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Hf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ep)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Xf||r===qf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Xf)return l===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===qf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yf||r===$f||r===Zf||r===Jf||r===Kf||r===jf||r===Qf||r===td||r===ed||r===nd||r===id||r===sd||r===rd||r===ad)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Yf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$f)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Jf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qf)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===td)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ed)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nd)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===id)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sd)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rd)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ad)return l===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ic||r===od||r===ld)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ic)return l===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===od)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ld)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===a_||r===cd||r===hd||r===ud)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ic)return o.COMPRESSED_RED_RGTC1_EXT;if(r===cd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ud)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===As?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var wh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Yt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yM={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ah=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=e.getContextAttributes(),p=null,m=null,v=[],x=[],M=new mt,E=null,S=new ln;S.layers.enable(1),S.viewport=new Me;let T=new ln;T.layers.enable(2),T.viewport=new Me;let I=[S,T],y=new wh;y.layers.enable(1),y.layers.enable(2);let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=v[B];return $===void 0&&($=new ra,v[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=v[B];return $===void 0&&($=new ra,v[B]=$),$.getGripSpace()},this.getHand=function(B){let $=v[B];return $===void 0&&($=new ra,v[B]=$),$.getHandSpace()};function V(B){let $=x.indexOf(B.inputSource);if($===-1)return;let X=v[$];X!==void 0&&(X.update(B.inputSource,B.frame,c||a),X.dispatchEvent({type:B.type,data:B.inputSource}))}function J(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",L);for(let B=0;B<v.length;B++){let $=x[B];$!==null&&(x[B]=null,v[B].disconnect($))}A=null,N=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",J),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ci(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,X=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=_.stencil?Mr:Rs,X=_.stencil?As:qi);let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new Ci(f.textureWidth,f.textureHeight,{format:Qn,type:Ji,depthTexture:new Jo(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let bt=t.properties.get(m);bt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(B){for(let $=0;$<B.removed.length;$++){let X=B.removed[$],ut=x.indexOf(X);ut>=0&&(x[ut]=null,v[ut].disconnect(X))}for(let $=0;$<B.added.length;$++){let X=B.added[$],ut=x.indexOf(X);if(ut===-1){for(let bt=0;bt<v.length;bt++)if(bt>=x.length){x.push(X),ut=bt;break}else if(x[bt]===null){x[bt]=X,ut=bt;break}if(ut===-1)break}let ht=v[ut];ht&&ht.connect(X)}}let F=new P,k=new P;function Z(B,$,X){F.setFromMatrixPosition($.matrixWorld),k.setFromMatrixPosition(X.matrixWorld);let ut=F.distanceTo(k),ht=$.projectionMatrix.elements,bt=X.projectionMatrix.elements,Tt=ht[14]/(ht[10]-1),it=ht[14]/(ht[10]+1),Mt=(ht[9]+1)/ht[5],C=(ht[9]-1)/ht[5],Y=(ht[8]-1)/ht[0],K=(bt[8]+1)/bt[0],rt=Tt*Y,tt=Tt*K,Et=ut/(-Y+K),ft=Et*-Y;$.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ft),B.translateZ(Et),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let w=Tt+Et,b=it+Et,H=rt-ft,lt=tt+(ut-ft),at=Mt*it/b*w,st=C*it/b*w;B.projectionMatrix.makePerspective(H,lt,at,st,w,b),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function Q(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;y.near=T.near=S.near=B.near,y.far=T.far=S.far=B.far,(A!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,N=y.far);let $=B.parent,X=y.cameras;Q(y,$);for(let ut=0;ut<X.length;ut++)Q(X[ut],$);X.length===2?Z(y,S,T):y.projectionMatrix.copy(S.projectionMatrix),j(B,y,$)};function j(B,$,X){X===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(X.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=fa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let nt=null;function O(B,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let ut=!1;X.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let ht=0;ht<X.length;ht++){let bt=X[ht],Tt=null;if(d!==null)Tt=d.getViewport(bt);else{let Mt=u.getViewSubImage(f,bt);Tt=Mt.viewport,ht===0&&(t.setRenderTargetTextures(m,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(m))}let it=I[ht];it===void 0&&(it=new ln,it.layers.enable(ht),it.viewport=new Me,I[ht]=it),it.matrix.fromArray(bt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(bt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ht===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(it)}}for(let X=0;X<v.length;X++){let ut=x[X],ht=v[X];ut!==null&&ht!==void 0&&ht.update(ut,$,c||a)}nt&&nt(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let et=new Ip;et.setAnimationLoop(O),this.setAnimationLoop=function(B){nt=B},this.dispose=function(){}}};function MM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Pp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ne&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ne&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*x,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ne&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bM(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let M=x.program;n.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",p));let E=x.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let x=u();v.__bindingPointIndex=x;let M=i.createBuffer(),E=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=M.length;S<T;S++){let I=Array.isArray(M[S])?M[S]:[M[S]];for(let y=0,A=I.length;y<A;y++){let N=I[y];if(d(N,S,y,E)===!0){let V=N.__offset,J=Array.isArray(N.value)?N.value:[N.value],L=0;for(let F=0;F<J.length;F++){let k=J[F],Z=_(k);typeof k=="number"||typeof k=="boolean"?(N.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+L,N.__data)):k.isMatrix3?(N.__data[0]=k.elements[0],N.__data[1]=k.elements[1],N.__data[2]=k.elements[2],N.__data[3]=0,N.__data[4]=k.elements[3],N.__data[5]=k.elements[4],N.__data[6]=k.elements[5],N.__data[7]=0,N.__data[8]=k.elements[6],N.__data[9]=k.elements[7],N.__data[10]=k.elements[8],N.__data[11]=0):(k.toArray(N.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,M,E){let S=v.value,T=x+"_"+M;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let I=E[T];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return E[T]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(v){let x=v.uniforms,M=0,E=16;for(let T=0,I=x.length;T<I;T++){let y=Array.isArray(x[T])?x[T]:[x[T]];for(let A=0,N=y.length;A<N;A++){let V=y[A],J=Array.isArray(V.value)?V.value:[V.value];for(let L=0,F=J.length;L<F;L++){let k=J[L],Z=_(k),Q=M%E;Q!==0&&E-Q<Z.boundary&&(M+=E-Q),V.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=Z.storage}}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ga=class{constructor(t={}){let{canvas:e=I_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let x=this,M=!1,E=0,S=0,T=null,I=-1,y=null,A=new Me,N=new Me,V=null,J=new qt(0),L=0,F=e.width,k=e.height,Z=1,Q=null,j=null,nt=new Me(0,0,F,k),O=new Me(0,0,F,k),et=!1,B=new ma,$=!1,X=!1,ut=null,ht=new we,bt=new mt,Tt=new P,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Mt(){return T===null?Z:1}let C=n;function Y(R,z){for(let W=0;W<R.length;W++){let q=R[W],G=e.getContext(q,z);if(G!==null)return G}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zh}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),C=Y(z,R),C===null)throw Y(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,rt,tt,Et,ft,w,b,H,lt,at,st,Pt,gt,St,Dt,$t,ot,oe,ie,Vt,Lt,wt,Jt,ce;function Ae(){K=new Hy(C),rt=new Ny(C,K,t),K.init(rt),wt=new vM(C,K,rt),tt=new _M(C,K,rt),Et=new Wy(C),ft=new rM,w=new xM(C,K,tt,ft,rt,wt,Et),b=new Fy(x),H=new ky(x),lt=new j_(C,rt),Jt=new Dy(C,K,lt,rt),at=new Vy(C,lt,Et,Jt),st=new $y(C,at,lt,Et),ie=new Yy(C,rt,w),$t=new Oy(ft),Pt=new sM(x,b,H,K,rt,Jt,$t),gt=new MM(x,ft),St=new oM,Dt=new dM(K,rt),oe=new Ly(x,b,H,tt,st,f,l),ot=new gM(x,st,rt),ce=new bM(C,Et,rt,tt),Vt=new Uy(C,K,Et,rt),Lt=new Gy(C,K,Et,rt),Et.programs=Pt.programs,x.capabilities=rt,x.extensions=K,x.properties=ft,x.renderLists=St,x.shadowMap=ot,x.state=tt,x.info=Et}Ae();let te=new Ah(x,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(F,k,!1))},this.getSize=function(R){return R.set(F,k)},this.setSize=function(R,z,W=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,k=z,e.width=Math.floor(R*Z),e.height=Math.floor(z*Z),W===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(F*Z,k*Z).floor()},this.setDrawingBufferSize=function(R,z,W){F=R,k=z,Z=W,e.width=Math.floor(R*W),e.height=Math.floor(z*W),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(nt)},this.setViewport=function(R,z,W,q){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,z,W,q),tt.viewport(A.copy(nt).multiplyScalar(Z).floor())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,z,W,q){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,z,W,q),tt.scissor(N.copy(O).multiplyScalar(Z).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){tt.setScissorTest(et=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(R=!0,z=!0,W=!0){let q=0;if(R){let G=!1;if(T!==null){let yt=T.texture.format;G=yt===Sp||yt===bp||yt===Mp}if(G){let yt=T.texture.type,It=yt===Ji||yt===qi||yt===Kh||yt===As||yt===vp||yt===yp,Nt=oe.getClearColor(),Ft=oe.getClearAlpha(),jt=Nt.r,Xt=Nt.g,Zt=Nt.b;It?(d[0]=jt,d[1]=Xt,d[2]=Zt,d[3]=Ft,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=jt,g[1]=Xt,g[2]=Zt,g[3]=Ft,C.clearBufferiv(C.COLOR,0,g))}else q|=C.COLOR_BUFFER_BIT}z&&(q|=C.DEPTH_BUFFER_BIT),W&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),Dt.dispose(),ft.dispose(),b.dispose(),H.dispose(),st.dispose(),Jt.dispose(),ce.dispose(),Pt.dispose(),te.dispose(),te.removeEventListener("sessionstart",un),te.removeEventListener("sessionend",me),ut&&(ut.dispose(),ut=null),fn.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Et.autoReset,z=ot.enabled,W=ot.autoUpdate,q=ot.needsUpdate,G=ot.type;Ae(),Et.autoReset=R,ot.enabled=z,ot.autoUpdate=W,ot.needsUpdate=q,ot.type=G}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let z=R.target;z.removeEventListener("dispose",xt),Ot(z)}function Ot(R){Ut(R),ft.remove(R)}function Ut(R){let z=ft.get(R).programs;z!==void 0&&(z.forEach(function(W){Pt.releaseProgram(W)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,W,q,G,yt){z===null&&(z=it);let It=G.isMesh&&G.matrixWorld.determinant()<0,Nt=Om(R,z,W,q,G);tt.setMaterial(q,It);let Ft=W.index,jt=1;if(q.wireframe===!0){if(Ft=at.getWireframeAttribute(W),Ft===void 0)return;jt=2}let Xt=W.drawRange,Zt=W.attributes.position,Le=Xt.start*jt,wn=(Xt.start+Xt.count)*jt;yt!==null&&(Le=Math.max(Le,yt.start*jt),wn=Math.min(wn,(yt.start+yt.count)*jt)),Ft!==null?(Le=Math.max(Le,0),wn=Math.min(wn,Ft.count)):Zt!=null&&(Le=Math.max(Le,0),wn=Math.min(wn,Zt.count));let Ge=wn-Le;if(Ge<0||Ge===1/0)return;Jt.setup(G,q,Nt,W,Ft);let pi,be=Vt;if(Ft!==null&&(pi=lt.get(Ft),be=Lt,be.setIndex(pi)),G.isMesh)q.wireframe===!0?(tt.setLineWidth(q.wireframeLinewidth*Mt()),be.setMode(C.LINES)):be.setMode(C.TRIANGLES);else if(G.isLine){let ee=q.linewidth;ee===void 0&&(ee=1),tt.setLineWidth(ee*Mt()),G.isLineSegments?be.setMode(C.LINES):G.isLineLoop?be.setMode(C.LINE_LOOP):be.setMode(C.LINE_STRIP)}else G.isPoints?be.setMode(C.POINTS):G.isSprite&&be.setMode(C.TRIANGLES);if(G.isBatchedMesh)be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)be.renderInstances(Le,Ge,G.count);else if(W.isInstancedBufferGeometry){let ee=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Cl=Math.min(W.instanceCount,ee);be.renderInstances(Le,Ge,Cl)}else be.render(Le,Ge)};function de(R,z,W){R.transparent===!0&&R.side===In&&R.forceSinglePass===!1?(R.side=Ne,R.needsUpdate=!0,ka(R,z,W),R.side=fi,R.needsUpdate=!0,ka(R,z,W),R.side=In):ka(R,z,W)}this.compile=function(R,z,W=null){W===null&&(W=R),p=Dt.get(W),p.init(),v.push(p),W.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==W&&R.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(x._useLegacyLights);let q=new Set;return R.traverse(function(G){let yt=G.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Nt=yt[It];de(Nt,W,G),q.add(Nt)}else de(yt,W,G),q.add(yt)}),v.pop(),p=null,q},this.compileAsync=function(R,z,W=null){let q=this.compile(R,z,W);return new Promise(G=>{function yt(){if(q.forEach(function(It){ft.get(It).currentProgram.isReady()&&q.delete(It)}),q.size===0){G(R);return}setTimeout(yt,10)}K.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let pe=null;function Ve(R){pe&&pe(R)}function un(){fn.stop()}function me(){fn.start()}let fn=new Ip;fn.setAnimationLoop(Ve),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(R){pe=R,te.setAnimationLoop(R),R===null?fn.stop():fn.start()},te.addEventListener("sessionstart",un),te.addEventListener("sessionend",me),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(z),z=te.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,z,T),p=Dt.get(R,v.length),p.init(),v.push(p),ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B.setFromProjectionMatrix(ht),X=this.localClippingEnabled,$=$t.init(this.clippingPlanes,X),_=St.get(R,m.length),_.init(),m.push(_),ri(R,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Q,j),this.info.render.frame++,$===!0&&$t.beginShadows();let W=p.state.shadowsArray;if(ot.render(W,R,z),$===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(_,R),p.setupLights(x._useLegacyLights),z.isArrayCamera){let q=z.cameras;for(let G=0,yt=q.length;G<yt;G++){let It=q[G];Mu(_,R,It,It.viewport)}}else Mu(_,R,z);T!==null&&(w.updateMultisampleRenderTarget(T),w.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,z),Jt.resetDefaultState(),I=-1,y=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function ri(R,z,W,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){q&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);let It=st.update(R),Nt=R.material;Nt.visible&&_.push(R,It,Nt,W,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){let It=st.update(R),Nt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Tt.copy(It.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Nt)){let Ft=It.groups;for(let jt=0,Xt=Ft.length;jt<Xt;jt++){let Zt=Ft[jt],Le=Nt[Zt.materialIndex];Le&&Le.visible&&_.push(R,It,Le,W,Tt.z,Zt)}}else Nt.visible&&_.push(R,It,Nt,W,Tt.z,null)}}let yt=R.children;for(let It=0,Nt=yt.length;It<Nt;It++)ri(yt[It],z,W,q)}function Mu(R,z,W,q){let G=R.opaque,yt=R.transmissive,It=R.transparent;p.setupLightsView(W),$===!0&&$t.setGlobalState(x.clippingPlanes,W),yt.length>0&&Nm(G,yt,z,W),q&&tt.viewport(A.copy(q)),G.length>0&&za(G,z,W),yt.length>0&&za(yt,z,W),It.length>0&&za(It,z,W),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Nm(R,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let yt=rt.isWebGL2;ut===null&&(ut=new Ci(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?ua:Ji,minFilter:ha,samples:yt?4:0})),x.getDrawingBufferSize(bt),yt?ut.setSize(bt.x,bt.y):ut.setSize(zo(bt.x),zo(bt.y));let It=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(J),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Nt=x.toneMapping;x.toneMapping=Zi,za(R,W,q),w.updateMultisampleRenderTarget(ut),w.updateRenderTargetMipmap(ut);let Ft=!1;for(let jt=0,Xt=z.length;jt<Xt;jt++){let Zt=z[jt],Le=Zt.object,wn=Zt.geometry,Ge=Zt.material,pi=Zt.group;if(Ge.side===In&&Le.layers.test(q.layers)){let be=Ge.side;Ge.side=Ne,Ge.needsUpdate=!0,bu(Le,W,q,wn,Ge,pi),Ge.side=be,Ge.needsUpdate=!0,Ft=!0}}Ft===!0&&(w.updateMultisampleRenderTarget(ut),w.updateRenderTargetMipmap(ut)),x.setRenderTarget(It),x.setClearColor(J,L),x.toneMapping=Nt}function za(R,z,W){let q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,yt=R.length;G<yt;G++){let It=R[G],Nt=It.object,Ft=It.geometry,jt=q===null?It.material:q,Xt=It.group;Nt.layers.test(W.layers)&&bu(Nt,z,W,Ft,jt,Xt)}}function bu(R,z,W,q,G,yt){R.onBeforeRender(x,z,W,q,G,yt),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(x,z,W,q,R,yt),G.transparent===!0&&G.side===In&&G.forceSinglePass===!1?(G.side=Ne,G.needsUpdate=!0,x.renderBufferDirect(W,z,q,G,R,yt),G.side=fi,G.needsUpdate=!0,x.renderBufferDirect(W,z,q,G,R,yt),G.side=In):x.renderBufferDirect(W,z,q,G,R,yt),R.onAfterRender(x,z,W,q,G,yt)}function ka(R,z,W){z.isScene!==!0&&(z=it);let q=ft.get(R),G=p.state.lights,yt=p.state.shadowsArray,It=G.state.version,Nt=Pt.getParameters(R,G.state,yt,z,W),Ft=Pt.getProgramCacheKey(Nt),jt=q.programs;q.environment=R.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(R.isMeshStandardMaterial?H:b).get(R.envMap||q.environment),jt===void 0&&(R.addEventListener("dispose",xt),jt=new Map,q.programs=jt);let Xt=jt.get(Ft);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===It)return Eu(R,Nt),Xt}else Nt.uniforms=Pt.getUniforms(R),R.onBuild(W,Nt,x),R.onBeforeCompile(Nt,x),Xt=Pt.acquireProgram(Nt,Ft),jt.set(Ft,Xt),q.uniforms=Nt.uniforms;let Zt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=$t.uniform),Eu(R,Nt),q.needsLights=Bm(R),q.lightsStateVersion=It,q.needsLights&&(Zt.ambientLightColor.value=G.state.ambient,Zt.lightProbe.value=G.state.probe,Zt.directionalLights.value=G.state.directional,Zt.directionalLightShadows.value=G.state.directionalShadow,Zt.spotLights.value=G.state.spot,Zt.spotLightShadows.value=G.state.spotShadow,Zt.rectAreaLights.value=G.state.rectArea,Zt.ltc_1.value=G.state.rectAreaLTC1,Zt.ltc_2.value=G.state.rectAreaLTC2,Zt.pointLights.value=G.state.point,Zt.pointLightShadows.value=G.state.pointShadow,Zt.hemisphereLights.value=G.state.hemi,Zt.directionalShadowMap.value=G.state.directionalShadowMap,Zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Zt.spotShadowMap.value=G.state.spotShadowMap,Zt.spotLightMatrix.value=G.state.spotLightMatrix,Zt.spotLightMap.value=G.state.spotLightMap,Zt.pointShadowMap.value=G.state.pointShadowMap,Zt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Xt,q.uniformsList=null,Xt}function Su(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=xr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Eu(R,z){let W=ft.get(R);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Om(R,z,W,q,G){z.isScene!==!0&&(z=it),w.resetTextureUnits();let yt=z.fog,It=q.isMeshStandardMaterial?z.environment:null,Nt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ri,Ft=(q.isMeshStandardMaterial?H:b).get(q.envMap||It),jt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Zt=!!W.morphAttributes.position,Le=!!W.morphAttributes.normal,wn=!!W.morphAttributes.color,Ge=Zi;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ge=x.toneMapping);let pi=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,be=pi!==void 0?pi.length:0,ee=ft.get(q),Cl=p.state.lights;if($===!0&&(X===!0||R!==y)){let Un=R===y&&q.id===I;$t.setState(q,R,Un)}let Re=!1;q.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Cl.state.version||ee.outputColorSpace!==Nt||G.isBatchedMesh&&ee.batching===!1||!G.isBatchedMesh&&ee.batching===!0||G.isInstancedMesh&&ee.instancing===!1||!G.isInstancedMesh&&ee.instancing===!0||G.isSkinnedMesh&&ee.skinning===!1||!G.isSkinnedMesh&&ee.skinning===!0||G.isInstancedMesh&&ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ee.instancingColor===!1&&G.instanceColor!==null||ee.envMap!==Ft||q.fog===!0&&ee.fog!==yt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==$t.numPlanes||ee.numIntersection!==$t.numIntersection)||ee.vertexAlphas!==jt||ee.vertexTangents!==Xt||ee.morphTargets!==Zt||ee.morphNormals!==Le||ee.morphColors!==wn||ee.toneMapping!==Ge||rt.isWebGL2===!0&&ee.morphTargetsCount!==be)&&(Re=!0):(Re=!0,ee.__version=q.version);let as=ee.currentProgram;Re===!0&&(as=ka(q,z,G));let Tu=!1,Fr=!1,Pl=!1,en=as.getUniforms(),os=ee.uniforms;if(tt.useProgram(as.program)&&(Tu=!0,Fr=!0,Pl=!0),q.id!==I&&(I=q.id,Fr=!0),Tu||y!==R){en.setValue(C,"projectionMatrix",R.projectionMatrix),en.setValue(C,"viewMatrix",R.matrixWorldInverse);let Un=en.map.cameraPosition;Un!==void 0&&Un.setValue(C,Tt.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&en.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&en.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Fr=!0,Pl=!0)}if(G.isSkinnedMesh){en.setOptional(C,G,"bindMatrix"),en.setOptional(C,G,"bindMatrixInverse");let Un=G.skeleton;Un&&(rt.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),en.setValue(C,"boneTexture",Un.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(en.setOptional(C,G,"batchingTexture"),en.setValue(C,"batchingTexture",G._matricesTexture,w));let Il=W.morphAttributes;if((Il.position!==void 0||Il.normal!==void 0||Il.color!==void 0&&rt.isWebGL2===!0)&&ie.update(G,W,as),(Fr||ee.receiveShadow!==G.receiveShadow)&&(ee.receiveShadow=G.receiveShadow,en.setValue(C,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(os.envMap.value=Ft,os.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Fr&&(en.setValue(C,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&Fm(os,Pl),yt&&q.fog===!0&&gt.refreshFogUniforms(os,yt),gt.refreshMaterialUniforms(os,q,Z,k,ut),xr.upload(C,Su(ee),os,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xr.upload(C,Su(ee),os,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&en.setValue(C,"center",G.center),en.setValue(C,"modelViewMatrix",G.modelViewMatrix),en.setValue(C,"normalMatrix",G.normalMatrix),en.setValue(C,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Un=q.uniformsGroups;for(let Ll=0,zm=Un.length;Ll<zm;Ll++)if(rt.isWebGL2){let wu=Un[Ll];ce.update(wu,as),ce.bind(wu,as)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return as}function Fm(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Bm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,z,W){ft.get(R.texture).__webglTexture=z,ft.get(R.depthTexture).__webglTexture=W;let q=ft.get(R);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,z){let W=ft.get(R);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,W=0){T=R,E=z,S=W;let q=!0,G=null,yt=!1,It=!1;if(R){let Ft=ft.get(R);Ft.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(C.FRAMEBUFFER,null),q=!1):Ft.__webglFramebuffer===void 0?w.setupRenderTarget(R):Ft.__hasExternalTextures&&w.rebindTextures(R,ft.get(R.texture).__webglTexture,ft.get(R.depthTexture).__webglTexture);let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);let Xt=ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?G=Xt[z][W]:G=Xt[z],yt=!0):rt.isWebGL2&&R.samples>0&&w.useMultisampledRTT(R)===!1?G=ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[W]:G=Xt,A.copy(R.viewport),N.copy(R.scissor),V=R.scissorTest}else A.copy(nt).multiplyScalar(Z).floor(),N.copy(O).multiplyScalar(Z).floor(),V=et;if(tt.bindFramebuffer(C.FRAMEBUFFER,G)&&rt.drawBuffers&&q&&tt.drawBuffers(R,G),tt.viewport(A),tt.scissor(N),tt.setScissorTest(V),yt){let Ft=ft.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,W)}else if(It){let Ft=ft.get(R.texture),jt=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ft.__webglTexture,W||0,jt)}I=-1},this.readRenderTargetPixels=function(R,z,W,q,G,yt,It){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){tt.bindFramebuffer(C.FRAMEBUFFER,Nt);try{let Ft=R.texture,jt=Ft.format,Xt=Ft.type;if(jt!==Qn&&wt.convert(jt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=Xt===ua&&(K.has("EXT_color_buffer_half_float")||rt.isWebGL2&&K.has("EXT_color_buffer_float"));if(Xt!==Ji&&wt.convert(Xt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===Yi&&(rt.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&W>=0&&W<=R.height-G&&C.readPixels(z,W,q,G,wt.convert(jt),wt.convert(Xt),yt)}finally{let Ft=T!==null?ft.get(T).__webglFramebuffer:null;tt.bindFramebuffer(C.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(R,z,W=0){let q=Math.pow(2,-W),G=Math.floor(z.image.width*q),yt=Math.floor(z.image.height*q);w.setTexture2D(z,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,R.x,R.y,G,yt),tt.unbindTexture()},this.copyTextureToTexture=function(R,z,W,q=0){let G=z.image.width,yt=z.image.height,It=wt.convert(W.format),Nt=wt.convert(W.type);w.setTexture2D(W,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment),z.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,q,R.x,R.y,G,yt,It,Nt,z.image.data):z.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,q,R.x,R.y,z.mipmaps[0].width,z.mipmaps[0].height,It,z.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,q,R.x,R.y,It,Nt,z.image),q===0&&W.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,z,W,q,G=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=R.max.x-R.min.x+1,It=R.max.y-R.min.y+1,Nt=R.max.z-R.min.z+1,Ft=wt.convert(q.format),jt=wt.convert(q.type),Xt;if(q.isData3DTexture)w.setTexture3D(q,0),Xt=C.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)w.setTexture2DArray(q,0),Xt=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let Zt=C.getParameter(C.UNPACK_ROW_LENGTH),Le=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ge=C.getParameter(C.UNPACK_SKIP_ROWS),pi=C.getParameter(C.UNPACK_SKIP_IMAGES),be=W.isCompressedTexture?W.mipmaps[G]:W.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,be.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,be.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,R.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R.min.z),W.isDataTexture||W.isData3DTexture?C.texSubImage3D(Xt,G,z.x,z.y,z.z,yt,It,Nt,Ft,jt,be.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(Xt,G,z.x,z.y,z.z,yt,It,Nt,Ft,be.data)):C.texSubImage3D(Xt,G,z.x,z.y,z.z,yt,It,Nt,Ft,jt,be),C.pixelStorei(C.UNPACK_ROW_LENGTH,Zt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,pi),G===0&&q.generateMipmaps&&C.generateMipmap(Xt),tt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,tt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===jh?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===dl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ie?Cs:Tp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Cs?Ie:Ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Rh=class extends ga{};Rh.prototype.isWebGL1Renderer=!0;var Er=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var _a=class extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},np=new P,ip=new P,sp=new we,eh=new da,Ao=new Qi,Ch=class extends cn{constructor(t=new Qe,e=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)np.fromBufferAttribute(e,s-1),ip.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=np.distanceTo(ip);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;sp.copy(s).invert(),eh.copy(t.ray).applyMatrix4(sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,h=new P,u=new P,f=new P,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=m,M=v-1;x<M;x+=d){let E=g.getX(x),S=g.getX(x+1);if(c.fromBufferAttribute(p,E),h.fromBufferAttribute(p,S),eh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(f);I<t.near||I>t.far||e.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let x=m,M=v-1;x<M;x+=d){if(c.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),eh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},rp=new P,ap=new P,Ko=class extends Ch{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rp.fromBufferAttribute(e,s),ap.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rp.distanceTo(ap);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ps=class extends Vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,l=new we;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xa=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ph=class extends xa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ro=new P,nh=new eu,ih=new eu,sh=new eu,va=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),c=Ro);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),nh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),ih.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),sh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),sh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function op(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function SM(i,t){let e=1-i;return e*e*t}function EM(i,t){return 2*(1-i)*i*t}function TM(i,t){return i*i*t}function aa(i,t,e,n){return SM(i,t)+EM(i,e)+TM(i,n)}function wM(i,t){let e=1-i;return e*e*e*t}function AM(i,t){let e=1-i;return 3*e*e*i*t}function RM(i,t){return 3*(1-i)*i*i*t}function CM(i,t){return i*i*i*t}function oa(i,t,e,n,s){return wM(i,t)+AM(i,e)+RM(i,n)+CM(i,s)}var jo=class extends Gn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(t,s.x,r.x,a.x,o.x),oa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ih=class extends Gn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(t,s.x,r.x,a.x,o.x),oa(t,s.y,r.y,a.y,o.y),oa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Gn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends Gn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Gn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(t,s.x,r.x,a.x),aa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Gn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(t,s.x,r.x,a.x),aa(t,s.y,r.y,a.y),aa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(op(o,l.x,c.x,h.x,u.x),op(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:Ph,CatmullRomCurve3:va,CubicBezierCurve:jo,CubicBezierCurve3:Ih,EllipseCurve:xa,LineCurve:Qo,LineCurve3:Lh,QuadraticBezierCurve:tl,QuadraticBezierCurve3:el,SplineCurve:nl}),Dh=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new il[s.type]().fromJSON(s))}return this}},sl=class extends Dh{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qo(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new tl(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new jo(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new xa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Tr=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function v(){let M=new P,E=new P,S=0,T=(e-t)/n;for(let I=0;I<=r;I++){let y=[],A=I/r,N=A*(e-t)+t;for(let V=0;V<=s;V++){let J=V/s,L=J*l+o,F=Math.sin(L),k=Math.cos(L);E.x=N*F,E.y=-A*n+p,E.z=N*k,u.push(E.x,E.y,E.z),M.set(F,T,k).normalize(),f.push(M.x,M.y,M.z),d.push(J,1-A),y.push(g++)}_.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let A=_[y][I],N=_[y+1][I],V=_[y+1][I+1],J=_[y][I+1];h.push(A,N,J),h.push(N,V,J),S+=6}c.addGroup(m,S,0),m+=S}function x(M){let E=g,S=new mt,T=new P,I=0,y=M===!0?t:e,A=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let N=g;for(let V=0;V<=s;V++){let L=V/s*l+o,F=Math.cos(L),k=Math.sin(L);T.x=y*k,T.y=p*A,T.z=y*F,u.push(T.x,T.y,T.z),f.push(0,A,0),S.x=F*.5+.5,S.y=k*.5*A+.5,d.push(S.x,S.y),g++}for(let V=0;V<s;V++){let J=E+V,L=N+V;M===!0?h.push(L,L+1,J):h.push(L+1,L,J),I+=3}c.addGroup(m,I,M===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class i extends Tr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ma=class extends sl{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new sl().fromJSON(s))}return this}},PM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=NM(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return ba(r,a,e,o,l,d,0),a}};function Fp(i,t,e,n,s){let r,a;if(s===qM(i,t,e,n)>0)for(r=t;r<e;r+=n)a=lp(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=lp(r,i[r],i[r+1],a);return a&&ml(a,a.next)&&(Ea(a),a=a.next),a}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ml(e,e.next)||Te(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kM(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?LM(i,n,s,r):IM(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=DM(Is(i),t,e),ba(i,t,e,n,s,r,2)):a===2&&UM(i,t,e,n,s,r):ba(Is(i),t,e,n,s,r,1);break}}}function IM(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&mr(s,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function LM(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Uh(d,g,t,e,n),v=Uh(_,p,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=m&&M&&M.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&mr(o,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&mr(o,h,l,u,c,f,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&mr(o,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&mr(o,h,l,u,c,f,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function DM(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ml(s,r)&&Bp(s,n,n.next,r)&&Sa(s,r)&&Sa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ea(n),Ea(n.next),n=i=r),n=n.next}while(n!==i);return Is(n)}function UM(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&GM(a,o)){let l=zp(a,o);a=Is(a,a.next),l=Is(l,l.next),ba(a,t,e,n,s,r,0),ba(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function NM(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Fp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(VM(c));for(s.sort(OM),r=0;r<s.length;r++)e=FM(s[r],e);return e}function OM(i,t){return i.x-t.x}function FM(i,t){let e=BM(i,t);if(!e)return t;let n=zp(e,i);return Is(n,n.next),Is(e,e.next)}function BM(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&mr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Sa(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&zM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function zM(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function kM(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,HM(s)}function HM(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function VM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function GM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!WM(i,t)&&(Sa(i,t)&&Sa(t,i)&&XM(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||ml(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ml(i,t){return i.x===t.x&&i.y===t.y}function Bp(i,t,e,n){let s=Po(Te(i,t,e)),r=Po(Te(i,t,n)),a=Po(Te(e,n,i)),o=Po(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&Co(i,e,t)||r===0&&Co(i,n,t)||a===0&&Co(e,i,n)||o===0&&Co(e,t,n))}function Co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Po(i){return i>0?1:i<0?-1:0}function WM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function XM(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zp(i,t){let e=new Nh(i.i,i.x,i.y),n=new Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lp(i,t,e,n){let s=new Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qM(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var la=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cp(t),hp(n,t);let a=t.length;e.forEach(cp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,hp(n,e[l]);let o=PM.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rl=class i extends Qe{constructor(t=new Ma([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:YM,x,M=!1,E,S,T,I;m&&(x=m.getSpacedPoints(h),M=!0,f=!1,E=m.computeFrenetFrames(h,!1),S=new P,T=new P,I=new P),f||(p=0,d=0,g=0,_=0);let y=o.extractPoints(c),A=y.shape,N=y.holes;if(!la.isClockWise(A)){A=A.reverse();for(let C=0,Y=N.length;C<Y;C++){let K=N[C];la.isClockWise(K)&&(N[C]=K.reverse())}}let J=la.triangulateShape(A,N),L=A;for(let C=0,Y=N.length;C<Y;C++){let K=N[C];A=A.concat(K)}function F(C,Y,K){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(Y,K)}let k=A.length,Z=J.length;function Q(C,Y,K){let rt,tt,Et,ft=C.x-Y.x,w=C.y-Y.y,b=K.x-C.x,H=K.y-C.y,lt=ft*ft+w*w,at=ft*H-w*b;if(Math.abs(at)>Number.EPSILON){let st=Math.sqrt(lt),Pt=Math.sqrt(b*b+H*H),gt=Y.x-w/st,St=Y.y+ft/st,Dt=K.x-H/Pt,$t=K.y+b/Pt,ot=((Dt-gt)*H-($t-St)*b)/(ft*H-w*b);rt=gt+ft*ot-C.x,tt=St+w*ot-C.y;let oe=rt*rt+tt*tt;if(oe<=2)return new mt(rt,tt);Et=Math.sqrt(oe/2)}else{let st=!1;ft>Number.EPSILON?b>Number.EPSILON&&(st=!0):ft<-Number.EPSILON?b<-Number.EPSILON&&(st=!0):Math.sign(w)===Math.sign(H)&&(st=!0),st?(rt=-w,tt=ft,Et=Math.sqrt(lt)):(rt=ft,tt=w,Et=Math.sqrt(lt/2))}return new mt(rt/Et,tt/Et)}let j=[];for(let C=0,Y=L.length,K=Y-1,rt=C+1;C<Y;C++,K++,rt++)K===Y&&(K=0),rt===Y&&(rt=0),j[C]=Q(L[C],L[K],L[rt]);let nt=[],O,et=j.concat();for(let C=0,Y=N.length;C<Y;C++){let K=N[C];O=[];for(let rt=0,tt=K.length,Et=tt-1,ft=rt+1;rt<tt;rt++,Et++,ft++)Et===tt&&(Et=0),ft===tt&&(ft=0),O[rt]=Q(K[rt],K[Et],K[ft]);nt.push(O),et=et.concat(O)}for(let C=0;C<p;C++){let Y=C/p,K=d*Math.cos(Y*Math.PI/2),rt=g*Math.sin(Y*Math.PI/2)+_;for(let tt=0,Et=L.length;tt<Et;tt++){let ft=F(L[tt],j[tt],rt);ht(ft.x,ft.y,-K)}for(let tt=0,Et=N.length;tt<Et;tt++){let ft=N[tt];O=nt[tt];for(let w=0,b=ft.length;w<b;w++){let H=F(ft[w],O[w],rt);ht(H.x,H.y,-K)}}}let B=g+_;for(let C=0;C<k;C++){let Y=f?F(A[C],et[C],B):A[C];M?(T.copy(E.normals[0]).multiplyScalar(Y.x),S.copy(E.binormals[0]).multiplyScalar(Y.y),I.copy(x[0]).add(T).add(S),ht(I.x,I.y,I.z)):ht(Y.x,Y.y,0)}for(let C=1;C<=h;C++)for(let Y=0;Y<k;Y++){let K=f?F(A[Y],et[Y],B):A[Y];M?(T.copy(E.normals[C]).multiplyScalar(K.x),S.copy(E.binormals[C]).multiplyScalar(K.y),I.copy(x[C]).add(T).add(S),ht(I.x,I.y,I.z)):ht(K.x,K.y,u/h*C)}for(let C=p-1;C>=0;C--){let Y=C/p,K=d*Math.cos(Y*Math.PI/2),rt=g*Math.sin(Y*Math.PI/2)+_;for(let tt=0,Et=L.length;tt<Et;tt++){let ft=F(L[tt],j[tt],rt);ht(ft.x,ft.y,u+K)}for(let tt=0,Et=N.length;tt<Et;tt++){let ft=N[tt];O=nt[tt];for(let w=0,b=ft.length;w<b;w++){let H=F(ft[w],O[w],rt);M?ht(H.x,H.y+x[h-1].y,x[h-1].x+K):ht(H.x,H.y,u+K)}}}$(),X();function $(){let C=s.length/3;if(f){let Y=0,K=k*Y;for(let rt=0;rt<Z;rt++){let tt=J[rt];bt(tt[2]+K,tt[1]+K,tt[0]+K)}Y=h+p*2,K=k*Y;for(let rt=0;rt<Z;rt++){let tt=J[rt];bt(tt[0]+K,tt[1]+K,tt[2]+K)}}else{for(let Y=0;Y<Z;Y++){let K=J[Y];bt(K[2],K[1],K[0])}for(let Y=0;Y<Z;Y++){let K=J[Y];bt(K[0]+k*h,K[1]+k*h,K[2]+k*h)}}n.addGroup(C,s.length/3-C,0)}function X(){let C=s.length/3,Y=0;ut(L,Y),Y+=L.length;for(let K=0,rt=N.length;K<rt;K++){let tt=N[K];ut(tt,Y),Y+=tt.length}n.addGroup(C,s.length/3-C,1)}function ut(C,Y){let K=C.length;for(;--K>=0;){let rt=K,tt=K-1;tt<0&&(tt=C.length-1);for(let Et=0,ft=h+p*2;Et<ft;Et++){let w=k*Et,b=k*(Et+1),H=Y+rt+w,lt=Y+tt+w,at=Y+tt+b,st=Y+rt+b;Tt(H,lt,at,st)}}}function ht(C,Y,K){l.push(C),l.push(Y),l.push(K)}function bt(C,Y,K){it(C),it(Y),it(K);let rt=s.length/3,tt=v.generateTopUV(n,s,rt-3,rt-2,rt-1);Mt(tt[0]),Mt(tt[1]),Mt(tt[2])}function Tt(C,Y,K,rt){it(C),it(Y),it(rt),it(Y),it(K),it(rt);let tt=s.length/3,Et=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Mt(Et[0]),Mt(Et[1]),Mt(Et[3]),Mt(Et[1]),Mt(Et[2]),Mt(Et[3])}function it(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Mt(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $M(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,t.options)}},YM={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(f,1-g),new mt(_,1-m)]:[new mt(o,1-l),new mt(h,1-u),new mt(d,1-g),new mt(p,1-m)]}};function $M(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var di=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],x=m/n,M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(S+M,1-x),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let x=h[m][v+1],M=h[m][v],E=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(x,M,S),(m!==n-1||l<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;a.push(_,p,v),a.push(p,m,v)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var al=class i extends Qe{constructor(t=new el(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new mt,h=new P,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),v(),m()}function p(x){h=t.getPointAt(x/e,h);let M=a.normals[x],E=a.binormals[x];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,I=Math.sin(T),y=-Math.cos(T);l.x=y*M.x+I*E.x,l.y=y*M.y+I*E.y,l.z=y*M.z+I*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let E=(s+1)*(x-1)+(M-1),S=(s+1)*x+(M-1),T=(s+1)*x+M,I=(s+1)*(x-1)+M;g.push(E,S,I),g.push(S,T,I)}}function v(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)c.x=x/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wn=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wp,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wr=class extends Wn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Io(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ZM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oh=class extends Ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:r=t,o=2*e-n;break;case pd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dd:a=t,l=2*n-e;break;case pd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*_+.5*g,M=d*p-d*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+x*a[l+E]+M*a[u+E];return r}},Fh=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Bh=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ZM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Uo;var Ls=class extends ei{};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Do;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zh=class extends ei{};zh.prototype.ValueTypeName="color";var kh=class extends ei{};kh.prototype.ValueTypeName="number";var Hh=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ji.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends ei{InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.DefaultInterpolation=Uo;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ei{};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Do;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends ei{};Vh.prototype.ValueTypeName="vector";var Gh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},JM=new Gh,Wh=class{constructor(t){this.manager=t!==void 0?t:JM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wh.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ol=class extends wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rh=new we,up=new P,fp=new P,ll=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fp),e.updateMatrixWorld(),rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dp=new we,ea=new P,ah=new P,Xh=class extends ll{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ea.setFromMatrixPosition(t.matrixWorld),n.position.copy(ea),ah.copy(n.position),ah.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ah),n.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp)}},cl=class extends wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qh=class extends ll{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nu="\\[\\]\\.:\\/",KM=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",jM="[^"+nu.replace("\\.","")+"]",QM=/((?:WC+[\/:])*)/.source.replace("WC",iu),tb=/(WCOD+)?/.source.replace("WCOD",jM),eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),ib=new RegExp("^"+QM+tb+eb+nb+"$"),sb=["material","materials","bones","map"],Yh=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(KM,"")}static parseTrackName(t){let e=ib.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Yh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yb=new Float32Array(1);var ul=class{constructor(t,e,n=0,s=1/0){this.ray=new da(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(pp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,n,e);return n.sort(pp),n}};function pp(i,t){return i.distance-t.distance}function $h(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)$h(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);var gl=class extends Er{constructor(t=null){super();let e=new ti;e.deleteAttribute("uv");let n=new Wn({side:Ne}),s=new Wn,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new cl(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Ct(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Ct(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Ct(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Ct(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ct(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Ct(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Ct(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new Ct(e,Cr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new Ct(e,Cr(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let p=new Ct(e,Cr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ct(e,Cr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let v=new Ct(e,Cr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let x=new Ct(e,Cr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cr(i){let t=new Ln;return t.color.setScalar(i),t}function kp(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new P,new P,new P],r=new P,a=new P,o=new P,l=new P;function c(_){let p=~~(_.x*n),m=~~(_.y*n),v=~~(_.z*n);return`${p},${m},${v}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let _=0,p=u.count/3;_<p;_++){let m=3*_,v=s[0].fromBufferAttribute(u,m+0),x=s[1].fromBufferAttribute(u,m+1),M=s[2].fromBufferAttribute(u,m+2);r.subVectors(M,x),a.subVectors(v,x);let E=new P().crossVectors(r,a).normalize();for(let S=0;S<3;S++){let T=s[S],I=c(T);I in f||(f[I]=[]),f[I].push(E)}}let d=new Float32Array(u.count*3),g=new Ye(d,3,!1);for(let _=0,p=u.count/3;_<p;_++){let m=3*_,v=s[0].fromBufferAttribute(u,m+0),x=s[1].fromBufferAttribute(u,m+1),M=s[2].fromBufferAttribute(u,m+2);r.subVectors(M,x),a.subVectors(v,x),o.crossVectors(r,a).normalize();for(let E=0;E<3;E++){let S=s[E],T=c(S),I=f[T];l.set(0,0,0);for(let y=0,A=I.length;y<A;y++){let N=I[y];o.dot(N)>e&&l.add(N)}l.normalize(),g.setXYZ(m+E,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}var Aa=new P;function Xn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Aa.copy(t),Aa[n]=0,Aa.normalize();let c=.5*a/(a+o),h=1-Aa.angleTo(i)/l;return Math.sign(Aa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var _l=class extends ti{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new P,_=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*r,h[p+1]=c.y*Math.sign(o.y)+l.y*r,h[p+2]=c.z*Math.sign(o.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=Xn(g,l,"z","y",r,n),f[m+1]=1-Xn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[m+0]=1-Xn(g,l,"z","y",r,n),f[m+1]=1-Xn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[m+0]=1-Xn(g,l,"x","z",r,t),f[m+1]=Xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Xn(g,l,"x","z",r,t),f[m+1]=1-Xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-Xn(g,l,"x","y",r,t),f[m+1]=1-Xn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[m+0]=Xn(g,l,"x","y",r,t),f[m+1]=1-Xn(g,l,"y","x",r,e);break}}};var Ra=null,Hp=i=>Ra=i;function At(i,t,e,n=5,s=!1){let r=Math.round(i*n),a=Math.round(t*n),o=Math.min(1,2048/Math.max(r,a));r=Math.max(8,Math.round(r*o)),a=Math.max(8,Math.round(a*o));let l=document.createElement("canvas");l.width=r,l.height=a;let c=l.getContext("2d");c.scale(r/i,a/t),e(c,i,t);let h=new Ps(l);return h.colorSpace=Ie,h.anisotropy=8,h.userData.alpha=s,h}var le=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)};function rb(i){let t=[1e9,1e9,-1e9,-1e9];for(let e of i)for(let n of Ra[e])for(let[s,r]of n.outer)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],r),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],r);return t}function zt(i,t,e,n,s,r=["icon","arabic","latin"]){let a=rb(r);i.save(),i.translate(t,e),i.scale(n,-n),i.translate(-(a[0]+a[2])/2,-(a[1]+a[3])/2),i.fillStyle=s;for(let o of r)for(let l of Ra[o]){i.beginPath();let c=h=>{h.forEach(([u,f],d)=>d?i.lineTo(u,f):i.moveTo(u,f)),i.closePath()};c(l.outer),(l.holes||[]).forEach(c),i.fill("evenodd")}i.restore()}function vt(i,t,e,n,s,r,a={}){i.save(),i.fillStyle=r,i.font=`${a.w||""} ${s}px ${a.latin?'"Helvetica Neue",Arial,sans-serif':'"AlDonya","Geeza Pro",Arial,sans-serif'}`,i.textAlign=a.align||"center",i.textBaseline="middle",i.direction=a.latin?"ltr":"rtl",a.ls&&(i.letterSpacing=a.ls+"px"),a.rot?(i.translate(e,n),i.rotate(a.rot),i.fillText(t,0,0)):i.fillText(t,e,n),i.restore()}function qn(i,t,e,n,s,r,a=1.45,o={}){t.forEach((l,c)=>vt(i,l,e,n+c*s*a,s,r,o))}function Qt(i,t,e,n,s,r,a=0){i.fillStyle=r,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,a):i.rect(t,e,n,s),i.fill()}function Ca(i,t,e,n,s,r,a=.5,o=0){i.strokeStyle=r,i.lineWidth=a,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,o):i.rect(t,e,n,s),i.stroke()}function ni(i,t,e,n,s,r,a=.5,o=[2.4,1.6]){i.save(),i.setLineDash(o),Ca(i,t,e,n,s,r,a,2),i.restore()}function tn(i,t,e,n,s=800,r=.6,a=.08){i.save(),i.fillStyle=n,i.globalAlpha=a;for(let o=0;o<s;o++)i.fillRect(Math.random()*t,Math.random()*e,r,r);i.restore()}function Pr(i,t,e,n,s=60,r=.1){i.save(),i.strokeStyle=n,i.globalAlpha=r,i.lineWidth=.4;for(let a=0;a<s;a++){let o=Math.random()*e;i.beginPath(),i.moveTo(0,o);for(let l=0;l<=t;l+=8)i.lineTo(l,o+Math.sin(l/23+a)*1.4);i.stroke()}i.restore()}function xl(i,t,e,n,s,r,a=3.2,o=.25){i.save(),i.globalAlpha=o,i.fillStyle=r;for(let l=t;l<t+n;l+=a)i.fillRect(l,e,a*.32,s);i.restore()}function Pa(i,t,e,n,s,r={}){let a=r.r||"#8e1b22",o=r.k||"#141414",l=r.w||"#f1ebe0";i.save(),i.beginPath(),i.rect(t,e,n,s),i.clip(),Qt(i,t,e,n,s,a);let c=Math.max(1,Math.round(s/26)),h=s/c;for(let u=0;u<c;u++){let f=e+u*h,d=u%3;if(d===0){let g=h/4;for(let _=0;_*g<n;_++)for(let p=0;p<4;p++)(_+p)%2===0&&Qt(i,t+_*g,f+p*g,g,g,p%2?o:l)}else if(d===1){Qt(i,t,f+h*.18,n,h*.64,l);let g=h*.7;for(let _=0;_*g<n;_++){i.fillStyle=o,i.beginPath();let p=t+_*g;i.moveTo(p,f+h*.18),i.lineTo(p+g/2,f+h*.5),i.lineTo(p+g,f+h*.18),i.fill(),i.beginPath(),i.moveTo(p,f+h*.82),i.lineTo(p+g/2,f+h*.5),i.lineTo(p+g,f+h*.82),i.fill(),_%4===1&&Qt(i,p+g*.3,f+h*.42,g*.4,h*.16,a)}}else{let g=h/5;for(let _=0;_*g*2<n;_++){let p=t+_*g*2;for(let m=0;m<3;m++)Qt(i,p+m*g*.5,f+h-(m+1)*g*1.4,g*(2-m),g*1.4,o)}}}i.restore()}function Ia(i,t,e,n,s,r,a=.35){i.save(),i.strokeStyle=r,i.lineWidth=a;let o=4,l=n*.62,c=s*.7/o,h=t+n*.04,u=e+s*.82;for(let d=0;d<=o;d++)i.beginPath(),i.moveTo(h,u-d*c),i.lineTo(h+l,u-d*c),i.stroke();i.strokeRect(h,u-o*c,l,o*c);for(let d=0;d<o;d++)for(let g=0;g<6;g++)i.strokeRect(h+l*(.06+g*.155),u-(d+.75)*c,l*.09,c*.5);i.beginPath(),i.moveTo(t,u),i.lineTo(t+n,u),i.stroke();let f=t+n*.8;i.beginPath(),i.moveTo(f,u),i.lineTo(f,e+s*.05),i.moveTo(f-n*.35,e+s*.12),i.lineTo(f+n*.1,e+s*.12),i.moveTo(f,e+s*.05),i.lineTo(f-n*.3,e+s*.12),i.moveTo(f-n*.2,e+s*.12),i.lineTo(f-n*.2,e+s*.3),i.stroke();for(let d=0;d<6;d++){let g=h+l*(d/5);i.beginPath(),i.arc(g,u+s*.08,s*.035,0,6.3),i.stroke()}i.restore()}function Vp(i,t,e,n,s,r,a){let o=["\u0627\u0644\u0623\u062D\u062F","\u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062E\u0645\u064A\u0633","\u0627\u0644\u062C\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062A"],l=n/7,c=s/6;o.forEach((f,d)=>vt(i,f,t+n-(d+.5)*l,e+c*.5,c*.38,d>4?a:r)),i.strokeStyle=r,i.globalAlpha=.25,i.lineWidth=.25;for(let f=1;f<=6;f++)i.beginPath(),i.moveTo(t,e+f*c),i.lineTo(t+n,e+f*c),i.stroke();i.globalAlpha=1;let h=1,u=5;for(let f=1;f<6;f++)for(let d=0;d<7;d++){let g=(f-1)*7+d-u+1;g>=1&&g<=31&&vt(i,String(g),t+n-(d+.5)*l,e+(f+.55)*c,c*.4,d>4?a:r,{latin:!0})}}function ru(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.strokeStyle=r,i.fillStyle=r,i.lineWidth=.14,i.lineCap="round",i.lineJoin="round";let a=(...o)=>{i.beginPath(),o.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.stroke()};if(t==="camel"&&(i.beginPath(),i.ellipse(0,0,.55,.28,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(-.05,-.25,.22,.18,0,0,6.3),i.fill(),a([.5,-.05],[.75,-.55],[.95,-.55]),a([-.35,.2],[-.38,.75]),a([-.15,.2],[-.14,.75]),a([.2,.2],[.2,.75]),a([.4,.2],[.44,.75])),t==="ibex"&&(i.beginPath(),i.ellipse(0,0,.5,.2,0,0,6.3),i.fill(),a([.45,-.05],[.6,-.4]),i.beginPath(),i.arc(.35,-.55,.4,-.2,1.4),i.stroke(),a([-.3,.15],[-.32,.7]),a([-.1,.15],[-.1,.7]),a([.15,.15],[.18,.7]),a([.35,.15],[.38,.7])),t==="archer"&&(i.beginPath(),i.arc(0,-.75,.12,0,6.3),i.fill(),a([0,-.6],[0,.1],[-.25,.7]),a([0,.1],[.25,.7]),a([0,-.4],[.45,-.4]),i.beginPath(),i.arc(.35,-.4,.35,-1.2,1.2),i.stroke()),t==="palm"){a([0,.8],[0,-.5]);for(let o of[-2.6,-2.1,-1.6,-1.1,-.6])i.beginPath(),i.moveTo(0,-.5),i.quadraticCurveTo(Math.cos(o)*.4,-.5+Math.sin(o)*.4,Math.cos(o)*.7,-.3+Math.sin(o)*.35),i.stroke()}i.restore()}var ct=(i,t={})=>new Wn(Object.assign({color:i,roughness:.62,metalness:0},t)),es=(i,t={})=>new Wn(Object.assign({map:i,roughness:.6,metalness:0,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},t)),Yn=()=>ct("#c9a24e",{roughness:.28,metalness:.9}),ns=()=>ct("#c9ccd2",{roughness:.25,metalness:.9});function Ht(i,t,e,n,s,r=3){return new Ct(new _l(i,t,e,r,Math.min(n,i/2-.01,t/2-.01,e/2-.01)),s)}function Bt(i,t,e,n){return new Ct(new ti(i,t,e),n)}function Gt(i,t,e,n,s=48,r=!1){return new Ct(new Tr(i,t,e,s,1,r,-Math.PI,Math.PI*2),n)}function kt(i,t,e,n="top",s={}){let r=new Ct(new En(i,t),es(e,s));return n==="top"&&(r.rotation.x=-Math.PI/2),n==="bottom"&&(r.rotation.x=Math.PI/2),n==="back"&&(r.rotation.y=Math.PI),n==="left"&&(r.rotation.y=-Math.PI/2),n==="right"&&(r.rotation.y=Math.PI/2),r}function au(i,t,e,n=0,s={}){let r=new Ct(new Tr(i,i,t,64,1,!0,-Math.PI,Math.PI*2),es(e,Object.assign({side:fi},s)));return r.position.y=n+t/2,r}var Rt=(...i)=>{let t=new Yt;return i.forEach(e=>e&&t.add(e)),t},D=(i,t=0,e=0,n=0,s=0,r=0,a=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,a),i);function se(i,t,e,n){let s=new je().setFromObject(i);return i.position.x+=t-(s.min.x+s.max.x)/2,i.position.y+=e-s.min.y,i.position.z+=n-(s.min.z+s.max.z)/2,i}function Ns(i,t,e,n={}){let s=ct(n.cover||"#555",{roughness:n.rough??.7}),r=Rt(D(Ht(i,e,t,1.6,s),0,e/2,0));if(r.add(D(Bt(i-4,e-3,t-3,ct(n.pages||"#f6f1e6",{roughness:.9})),-1.2,e/2,0)),n.art&&r.add(D(kt(i-.4,t-.4,At(i,t,n.art,5)),0,e+.05,0,-Math.PI/2)),n.elastic){let a=ct(n.elastic,{roughness:.5});r.add(D(Bt(5,e+1.2,t+1.2,a),n.elasticX??i/2-14,e/2,0))}return n.spine&&r.add(D(Bt(n.spineW||12,e+.4,t+.4,ct(n.spine,{roughness:.6})),(n.spineSide||-1)*(i/2-(n.spineW||12)/2+.1),e/2,0)),r}function Os(i,t,e,n={}){let s=new Yt,r=ct(e,{roughness:n.rough??.35,metalness:n.metal??.2}),a=n.accent==="steel"?ns():Yn(),o=i*.62;return s.add(D(Gt(t,t,o,r),-i*.08,0,0,0,0,Math.PI/2)),s.add(D(Gt(t*.98,t*.98,i*.26,n.cap?ct(n.cap,{roughness:.35,metalness:.2}):r),i*.36,0,0,0,0,Math.PI/2)),s.add(D(Gt(t*1.03,t*1.03,i*.025,a),i*.22,0,0,0,0,Math.PI/2)),s.add(D(new Ct(new ya(t*.95,i*.12,32),a),-i*.45,0,0,0,0,Math.PI/2)),s.add(D(Bt(i*.3,t*.35,t*.55,a),i*.3,t*1.1,0)),n.print&&s.add(D(au(t+.06,o*.8,At(o*.8,2*Math.PI*t,n.print,8,!0)),-i*.08,0,0,0,0,Math.PI/2)),s.position.y=t,Rt(s)}function vl(i,t,e,n={}){let s=ct(e,{roughness:n.rough??.35}),r=Rt(D(Gt(i,i*.96,t,s,64,!0),0,t/2,0),D(Gt(i-3,i-3.4,t-4,ct(n.inner||e,{roughness:.3,side:Ne}),64,!0),0,t/2+2,0),D(Gt(i-3.4,i-3.4,1,ct(n.inner||e)),0,4,0),D(Gt(i*.96,i*.96,2,s),0,1,0),D(new Ct(new Dn(i-1.5,1.5,12,64),s),0,t,0,Math.PI/2));return n.handle!==!1&&r.add(D(new Ct(new Dn(t*.27,4.2,16,40,Math.PI*1.15),s),i+t*.12,t*.52,0,0,0,-Math.PI*.575)),n.band&&r.add(D(Gt(i+.3,i*.96+.3,n.band[1],ct(n.band[0],{roughness:.4}),64,!0),0,n.band[1]/2,0)),n.print&&r.add(au(i+.45,t*(n.ph||.9),At(2*Math.PI*i,t*(n.ph||.9),n.print,6,!0),n.py||0)),r}function ab(i,t,e=0){let n=D(Gt(.6,.6,6,ct("#222")),i,t+3,e),s=new Ct(new di(2.2,16,12),new Ln({color:"#ffc46b"}));return s.scale.set(1,2.4,1),s.position.set(i,t+10,e),Rt(n,s)}function ou(i=19,t=16){let e=Rt(D(Gt(i,i,t,ns(),48,!0),0,t/2,0),D(Gt(i-.6,i-.6,t-2,ct("#f4ede0",{roughness:.85})),0,(t-2)/2,0));return e.add(ab(0,t-4)),e}function yl(i,t,e,n,s){return Rt(D(Ht(i,e,t,.6,ct(n,{roughness:.8})),0,e/2,0),s&&D(kt(i-.2,t-.2,At(i,t,s,6)),0,e+.05,0,-Math.PI/2))}function Gp(i,t,e,n,s){let r=Rt(D(Ht(i,e,t-16,1.4,ct(n,{roughness:.45,metalness:.15})),0,e/2,0));for(let a of[-1,1])r.add(D(Bt(i,e*.3,8,ct(n,{roughness:.5,metalness:.15})),0,e*.5,a*(t/2-4)));return s&&r.add(D(kt(i-.5,t-.5,At(i,t,s,7)),0,e+.06,0,-Math.PI/2)),r}function Wp(i,t,e,n){let s=Rt(D(Ht(i,i,t,i*.14,ct(e,{roughness:.5})),0,i/2,0));return s.add(D(kt(i*.8,i*.8,At(i*.8,i*.8,n,8)),0,i/2,t/2+.1,0)),s.add(D(Bt(i*.82,i*.82,.4,ct("#ffffff",{transparent:!0,opacity:.15,roughness:.05})),0,i/2,t/2+1)),s}function lu(i,t,e,n={}){le(i,t,e,n.bg||"#faf7f1");let s=t/2,r=e/2,a=t*.42;for(let l=0;l<60;l++){let c=l/60*Math.PI*2;i.fillStyle=l%5?"#9a8f84":n.tick||"#c05a2b";let h=l%5?a*.95:a*.88;i.save(),i.translate(s+Math.sin(c)*a*.93,r-Math.cos(c)*a*.93),i.rotate(c),i.fillRect(-.25,-(a-h)/2,l%5?.5:.9,a-h),i.restore()}(n.nums||["\u0661\u0662","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669","\u0661\u0660","\u0661\u0661"]).forEach((l,c)=>{let h=c/12*Math.PI*2;vt(i,l,s+Math.sin(h)*a*.7,r-Math.cos(h)*a*.7,a*.17,n.num||"#3b2366",{latin:!!n.roman,w:n.roman?"600":""})}),zt(i,s,r-a*.38,a*.2,n.num||"#3b2366",["icon","arabic"]),i.strokeStyle=n.hand||"#5b3596",i.lineCap="round",i.lineWidth=a*.05,i.beginPath(),i.moveTo(s,r),i.lineTo(s+a*.42,r+a*.18),i.stroke(),i.lineWidth=a*.035,i.beginPath(),i.moveTo(s,r),i.lineTo(s-a*.5,r-a*.55),i.stroke(),i.fillStyle="#c9a24e",i.beginPath(),i.arc(s,r,a*.05,0,6.3),i.fill()}function cu(i,t,e,n){let s=new Yt,r=.32,a=t/Math.cos(r),o=ct(e,{roughness:.8}),l=D(Bt(i,a,1.6,o),0,t/2,Math.sin(r)*a/2,r),c=D(Bt(i,a,1.6,o),0,t/2,-Math.sin(r)*a/2,-r),h=D(kt(i-4,a-8,At(i-4,a-8,n,5)),0,t/2-3,Math.sin(r)*a/2+1,r);s.add(l,c,h,D(Bt(i,1.6,2*Math.sin(r)*a,o),0,.8,0));let u=Yn();for(let f=0;f<Math.floor(i/9);f++)s.add(D(new Ct(new Dn(3,.5,6,16),u),-i/2+6+f*9,t+1,0,0,Math.PI/2));return s}function Xp(i,t,e,n={}){let s=Rt(D(Gt(i,i*.82,t,ct(e,{roughness:.45}),48,!0),0,t/2,0),D(Gt(i*.82,i*.82,2,ct(e)),0,1,0),D(Gt(i-2,i-2,2,ct("#7b5a3e",{roughness:1})),0,t-6,0)),r=ct(n.leaf||"#7fa784",{roughness:.55}),a=ct(n.tip||"#c98a9a",{roughness:.55});for(let o=0;o<3;o++)for(let l=0;l<7+o*2;l++){let c=l/(7+o*2)*Math.PI*2+o*.4,h=(3-o)*i*.22,u=i*(.55-o*.12),f=new Ct(new ya(u*.38,u,8),o===0?a:r);f.scale.z=.45,f.position.set(Math.cos(c)*h,t+u*.25+o*4,Math.sin(c)*h),f.lookAt(Math.cos(c)*h*3,t+u*1.2+o*10,Math.sin(c)*h*3),f.rotateX(Math.PI/2),s.add(f)}for(let o=0;o<26;o++)s.add(D(new Ct(new di(2,6,5),ct(o%3?"#e9e2d2":"#c7b7a0")),(Math.random()-.5)*i*1.5,t-5,(Math.random()-.5)*i*1.5));return n.print&&s.add(au(i*.91+.4,t*.7,At(2*Math.PI*i*.91,t*.7,n.print,6,!0),t*.12)),s}function qp(i,t,e,n=4){let s=new Yt;for(let r=0;r<n;r++)s.add(D(new Ct(new Dn(i-r*.6,t,10,48),ct(e,{roughness:.7})),r*.5,t+r*.3,0,Math.PI/2));return s}function is(i,t,e,n,s,r,a={}){let o=new Yt,l=a.outerMat||ct(s,{roughness:a.rough??.7}),c=ct(r,{roughness:.85});o.add(D(Bt(i,n,t,l),0,n/2,0)),o.add(D(Bt(i,e,n,l),0,e/2,t/2-n/2),D(Bt(i,e,n,l),0,e/2,-t/2+n/2)),o.add(D(Bt(n,e,t-2*n,l),i/2-n/2,e/2,0),D(Bt(n,e,t-2*n,l),-i/2+n/2,e/2,0));let h=D(Bt(i-2*n-.4,.6,t-2*n-.4,c),0,n+.3,0);o.add(h);for(let[u,f,d,g,_]of[["front","front",[0,e/2,t/2+.05],i,e],["back","back",[0,e/2,-t/2-.05],i,e],["right","right",[i/2+.05,e/2,0],t,e],["left","left",[-i/2-.05,e/2,0],t,e]])a[u]&&o.add(D(kt(g,_,At(g,_,a[u],a.ppm||4)),...d,0,f==="back"?Math.PI:f==="right"?Math.PI/2:f==="left"?-Math.PI/2:0));if(a.insert&&o.add(D(Bt(i-2*n-.4,a.insert[0],t-2*n-.4,ct(a.insert[1],{roughness:.95})),0,a.insert[0]/2+n,0)),a.innerWalls)for(let[u,f,d,g]of[["f",[0,e/2+n/2,t/2-n-.05],Math.PI,i-2*n],["b",[0,e/2+n/2,-t/2+n+.05],0,i-2*n],["l",[-i/2+n+.05,e/2+n/2,0],Math.PI/2,t-2*n],["r",[i/2-n-.05,e/2+n/2,0],-Math.PI/2,t-2*n]])o.add(D(new Ct(new En(g,e-n),c),...f,0,d));return o}var Li=(i,t,e)=>new P(i,t,e),Oa=(i,t,e,n)=>(i.quaternion.setFromRotationMatrix(new we().makeBasis(Li(...t),Li(...e),Li(...n))),i),du=(i,t,e,n)=>{let s=new Yt;return s.position.copy(t),i.position.sub(t),s.add(i),s.rotateOnAxis(e,n),s};var ob="#5b3596",El="#3b2366",ke="#1f2f5e",ii="#7b3fc4",Cm=i=>(i.rotation.x=-Math.PI/2,Rt(i));function Yp(){return Ns(150,215,18,{cover:"#2f1d58",elastic:"#2a1650",elasticX:58,art:(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#24154f"),n.addColorStop(.42,"#5a3584"),n.addColorStop(.6,"#c27a4a"),n.addColorStop(.62,"#e4b47e"),n.addColorStop(1,"#f0d3a8"),i.fillStyle=n,i.fillRect(0,0,t,e),tn(i,t,e*.45,"#fff",260,.5,.6),i.fillStyle="#f5ead8",i.beginPath(),i.arc(t*.62,e*.4,7,0,7),i.fill(),i.fillStyle="#a5552f",i.beginPath(),i.moveTo(8,e*.62),i.bezierCurveTo(10,e*.43,40,e*.4,62,e*.47),i.lineTo(66,e*.62),i.closePath(),i.fill(),i.fillStyle="#5a3584",i.beginPath(),i.ellipse(36,e*.58,10,9,0,Math.PI,0),i.fill(),i.fillStyle="#b5633a",i.beginPath(),i.moveTo(78,e*.62),i.lineTo(80,e*.45),i.quadraticCurveTo(105,e*.38,132,e*.46),i.lineTo(136,e*.62),i.fill(),Qt(i,92,e*.49,30,e*.13,"#c97a4c"),Qt(i,103,e*.55,8,e*.07,"#6d3a24");for(let s=0;s<5;s++)Qt(i,92+s*6,e*.475,4,3,"#c97a4c");Qt(i,0,e*.62,t,e*.38,"#e9c79b"),i.fillStyle="#d9b07e",i.beginPath(),i.moveTo(0,e*.7),i.quadraticCurveTo(t*.5,e*.64,t,e*.72),i.lineTo(t,e),i.lineTo(0,e),i.fill(),zt(i,t*.46,34,24,"#f6efe6"),Qt(i,t*.38,52,20,.5,"#f6efe6"),vt(i,"ALULA  \xB7  HEGRA",t*.46,e-16,5,"#6d4a37",{latin:!0,ls:1.2})}})}function $p(){return Cm(Wp(110,36,"#f4f0e8",(i,t,e)=>lu(i,t,e,{num:El,tick:"#c46a2f",hand:ob})))}function Zp(){let i=new Yt,t=43,e=31,n=98,s=ct("#f4f2ee",{roughness:.32});i.add(D(Gt(t,e,n,s,64,!0),0,n/2,0),D(Gt(e,e,2,s),0,1,0)),i.add(D(Gt(t+2,t+1.4,7,s,64),0,n+2.5,0),D(Gt(t-3,t-11,7,ct("#ecebe8",{roughness:.35}),64),0,n+9,0)),i.add(D(Ht(14,3,7,2,ct("#d9d6d0")),0,n+12.4,-t+15));let r=At(2*Math.PI*38,40,(a,o,l)=>{le(a,o,l,"#b85f37"),tn(a,o,l,"#000",900,.5,.08),a.strokeStyle="#f0dcc4",a.lineWidth=.7;for(let c of[4,l-4]){a.beginPath();for(let h=0;h<=o;h+=5)a.lineTo(h,c+(h/5%2?1.6:-1.6));a.stroke()}["ibex","camel","archer","palm"].forEach((c,h)=>{ru(a,c,20+h*o/4,l/2,13,"#f6e6d3"),vt(a,h%2?"ALULA":"\u0627\u0644\u0639\u064F\u0644\u0627",20+h*o/4+o/8,l/2+1,7.5,"#f6e6d3",h%2?{latin:!0}:{})})},6);return i.add(D(Gt(41.6,37.2,42,es(r,{roughness:.8}),64,!0),0,56,0)),i}function Jp(){let i=Os(140,5,"#c9a24e",{rough:.28,metal:.9,print:(e,n,s)=>zt(e,n-16,s*.5,4.2,"#5a3d14",["arabic"])}),t=ct("#8a5a36",{roughness:.7,map:At(2*Math.PI*5,26,(e,n,s)=>{le(e,n,s,"#8a5a36"),Pr(e,n,s,"#4a2a14",20,.25);for(let r=0;r<4;r++)vt(e,r%2?"\u16B7":"\u2715",4+r*8,s/2,4,"#3b2414",{latin:!0})},10)});return i.add(D(Gt(5.15,5.15,26,t),-42,5,0,0,0,Math.PI/2)),i}function Kp(i){let s=new Yt,r=i;s.add(D(Bt(150,8,250,ct(El,{roughness:.75})),-r*150/2,8/2,0));let a=At(250,150,(l,c,h)=>{le(l,c,h,"#c8893f"),tn(l,c,h,"#5a2d0c",600,.5,.1),l.strokeStyle="#f7e6cc",l.lineWidth=.5;for(let u of[7,h-7]){l.beginPath();for(let f=6;f<=c-6;f+=4)l.lineTo(f,u+(f/4%2?1:-1));l.stroke()}if(r<0)zt(l,c/2,30,20,"#fbf0e2"),vt(l,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643",c/2,62,13,"#fbf0e2"),qn(l,["\u0641\u064A \u062A\u062C\u0631\u0628\u0629 \u0625\u0647\u062F\u0627\u0621 \u0645\u0633\u062A\u0648\u062D\u0627\u0629","\u0645\u0646 \u0627\u0644\u0639\u064F\u0644\u0627"],c/2,78,6,"#fbf0e2"),Qt(l,c/2-15,96,30,.4,"#fbf0e2"),vt(l,"\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0646\u0628\u0637\u064A\u0629",c/2,108,7.5,"#fbf0e2"),vt(l,"NABATAEAN NUMERALS",c/2,116,3.6,"#fbf0e2",{latin:!0,ls:.6}),["\u05DF","\u0254","X","|","\u1614","\u2144","\u13C6","IX"].forEach((u,f)=>{vt(l,u,c/2+45-f%4*30,128+Math.floor(f/4)*12,6,"#fbf0e2",{latin:!0})});else{vt(l,"\u0627\u0644\u062F\u0627\u062F\u0627\u0646\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",c/2,26,11,"#fbf0e2"),vt(l,"DADANITIC TO ARABIC LETTER GUIDE",c/2,36,3.6,"#fbf0e2",{latin:!0,ls:.5});let u=["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0644","\u0645","\u0646"],f=["\u10C4","H","\u10A8","\u1455","\u13AC","\u0393","\u15F0","\u144E"];u.forEach((d,g)=>{let _=g<4?c/2+40:c/2-40,p=54+g%4*22;vt(l,d,_+14,p,8,"#fbf0e2"),vt(l,f[g],_-14,p,8,"#fbf0e2",{latin:!0}),l.globalAlpha=.4,Qt(l,_-26,p+9,52,.3,"#fbf0e2"),l.globalAlpha=1})}},5),o=new Ct(new En(250,150),es(a));return o.position.set(-r*150/2,-.06,0),Oa(o,r<0?[0,0,-1]:[0,0,1],[-r,0,0],[0,-1,0]),s.add(o),s}function lb(){let n={nb:Yp,pen:Jp,clock:$p,cup:Zp},s=()=>is(300,250,110,8,El,"#e5d1ad",{insert:[86,"#e2cda7"],rough:.75}),r=()=>{let l=new Yt;return l.add(se(Yp(),-62,92,0),se(D(Jp(),0,0,0,0,Math.PI/2),28,94,0),se($p(),88,94,-58),se(Zp(),88,8,62)),l},a=l=>{let c=Kp(-1),h=Kp(1);return c.position.set(-300/2,110,0),h.position.set(300/2,110,0),l&&(c.rotation.z=hn.degToRad(100),h.rotation.z=hn.degToRad(-100)),Rt(c,h)},o=()=>{let l=Rt(D(Ht(110,3,52,4,Yn()),0,1.5,0),D(kt(104,46,At(104,46,(c,h,u)=>zt(c,h/2,u/2,34,El),5,!0)),0,3.1,0,-Math.PI/2));return l.position.y=118,l};return{full:()=>Rt(s(),r(),a(!0)),box:()=>Rt(s(),a(!1),o()),...n}}var Ii="#a98bd0",Lr="#7d5fae";function Pm(i,t,e,n,s,r){let a=Math.floor((e-t)/(s*1.6));for(let o=0;o<a;o++){let l=t+(o+.5)*(e-t)/a;if(o%2)i.strokeStyle=r,i.lineWidth=.5,i.beginPath(),i.moveTo(l,n-s/2),i.lineTo(l+s/2,n),i.lineTo(l,n+s/2),i.lineTo(l-s/2,n),i.closePath(),i.stroke(),i.fillStyle=r,i.fillRect(l-.8,n-.8,1.6,1.6);else{i.strokeStyle=r,i.lineWidth=.4,i.beginPath(),i.moveTo(l,n+s/2),i.lineTo(l,n-s/2);for(let c=0;c<3;c++)i.moveTo(l,n+s/4-c*s/4),i.lineTo(l+s/5,n-c*s/4),i.moveTo(l,n+s/4-c*s/4),i.lineTo(l-s/5,n-c*s/4);i.stroke()}}i.fillStyle=r;for(let o=t;o<e;o+=4)i.beginPath(),i.moveTo(o,n+s*.75),i.lineTo(o+2,n+s*.75+2.5),i.lineTo(o+4,n+s*.75),i.fill()}function jp(){return Ns(150,215,18,{cover:Ii,elastic:"#5b3d8f",elasticX:58,art:(i,t,e)=>{le(i,t,e,Ii),tn(i,t,e,"#000",900,.5,.06),ni(i,3,3,t-6,e-6,"#e9def6"),zt(i,t*.45,56,26,Lr),Pm(i,12,t-24,e-40,9,Lr)}})}function Qp(){return Rt(D(Ht(64,9,98,7,ct(Ii,{roughness:.7})),0,4.5,0),D(kt(62,96,At(62,96,(t,e,n)=>{ni(t,2.5,2.5,e-5,n-5,"#efe6fa"),zt(t,e/2,n*.55,20,Lr),t.fillStyle="rgba(80,50,120,.35)",t.beginPath(),t.arc(e/2,0,12,0,Math.PI),t.fill()},6,!0)),0,9.1,0,-Math.PI/2))}function cb(){let i=ct(Ii,{roughness:.7}),t=Rt(D(Ht(64,3.5,80,7,i),0,1.75,0)),e=Rt(D(Ht(64,98,5.5,7,i),0,49,0),D(new Ct(new Dn(21,1.6,8,48),ct("#e9e6ee",{metalness:.4,roughness:.3})),0,49,-3));return e.position.set(0,3.5,-30),e.rotation.x=-hn.degToRad(22),t.add(e),t.add(D(Bt(14,2,58,i),0,22,12,hn.degToRad(40))),t}function tm(){return Rt(D(Ht(66,4,92,4,ct(Ii,{roughness:.7})),0,2,0),D(kt(66,92,At(66,92,(i,t,e)=>{ni(i,2,2,t-4,e-4,"#efe6fa"),Qt(i,9,22,t-18,e-32,"#c8b4e6",3),Ca(i,9,22,t-18,e-32,"#efe6fa",.5,3),Qt(i,t/2-9,4,18,11,Lr,2)},6,!0)),0,4.1,0,-Math.PI/2),D(Gt(2.2,2.2,1.6,ns()),0,5,-36))}function em(){return Rt(D(Ht(34,4,82,4,ct("#8f6bbf",{roughness:.7})),0,2,10),D(kt(34,82,At(34,82,(i,t,e)=>{ni(i,2,2,t-4,e-4,"#efe6fa"),i.strokeStyle="#e9d9b8",i.lineWidth=1;for(let n of[14,9,4])i.beginPath(),i.moveTo(t/2,e*.6-n),i.lineTo(t/2+n,e*.6),i.lineTo(t/2,e*.6+n),i.lineTo(t/2-n,e*.6),i.closePath(),i.stroke()},6,!0)),0,4.1,10,-Math.PI/2),D(new Ct(new Dn(13,1.6,10,40),ns()),0,3,-43,Math.PI/2),D(Gt(2.4,2.4,1.6,ns()),0,5,-22))}function nm(){let i=new wr({color:"#b48be8",roughness:.08,transmission:.55,thickness:3,transparent:!0,opacity:.9});return Rt(D(Ht(28,4,24,3,i),0,2,0),D(kt(22,18,At(22,18,(t,e,n)=>zt(t,e/2,n/2+.5,22,"#3b2366",["icon"]),10,!0)),0,4.1,0,-Math.PI/2),D(Gt(2.4,2.4,3,ns()),0,-1.5,0))}function hb(){let n={nb:jp,pen:()=>Os(140,4.5,Ii,{accent:"steel",metal:.6,rough:.3}),stand:Qp,standOpen:cb,ch:tm,kc:em,pin:nm},s=()=>is(400,300,60,6,Ii,"#b9a58f",{insert:[46,"#b8a48e"]}),r=()=>{let o=Rt(D(Ht(406,50,306,3,ct(Ii,{roughness:.72})),0,25,0));return o.add(D(kt(406,306,At(406,306,(l,c,h)=>{le(l,c,h,Ii),tn(l,c,h,"#000",1800,.6,.05),Qt(l,0,0,c,74,"#a084cb"),ni(l,4,4,c-8,66,"#efe6fa"),Pm(l,30,c-30,34,16,Lr),ni(l,4,4,c-8,h-8,"#efe6fa"),zt(l,c*.72,h*.72,30,Lr)},3)),0,50.1,0,-Math.PI/2)),o},a=()=>Rt(se(jp(),-108,50,0),se(D(n.pen(),0,0,0,0,Math.PI/2),-16,50,0),se(Qp(),55,50,-62),se(tm(),55,50,70),se(nm(),150,51,-95),se(em(),150,50,40));return{full:()=>{let o=r();return o.rotation.x=hn.degToRad(72),o.position.set(0,150,-230),Rt(s(),a(),o)},box:()=>{let o=r();return o.position.y=8,Rt(s(),o)},...n}}var pu={r:"#8e1b22",k:"#151515",w:"#efe8dc"};function Ml(i){let t=[["\u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629","\u0642\u0647\u0648\u0629 3 \u0641\u064A 1","\u0667 \u062F\u064A\u0633\u0645\u0628\u0631 \u0625\u0644\u0649 \u0661\u0664 \u064A\u0646\u0627\u064A\u0631","#7c1c1f","#e5c27a","#f5e9da"],["\u0627\u0644\u0634\u0628\u0637","\u0643\u0631\u0643 \u0628\u0627\u0644\u062D\u0644\u064A\u0628","\u0661\u0665 \u064A\u0646\u0627\u064A\u0631 \u0625\u0644\u0649 \u0669 \u0641\u0628\u0631\u0627\u064A\u0631","#151515","#e5c27a","#f5e9da"],["\u0627\u0644\u0639\u0642\u0627\u0631\u0628","\u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629 \u0633\u0627\u062E\u0646\u0629","\u0645\u0646 \u0661\u0660 \u0641\u0628\u0631\u0627\u064A\u0631","#d39a1b","#1d1712","#1d1712"]][i];return Gp(62,140,5,t[3],(e,n,s)=>{le(e,n,s,t[3]),tn(e,n,s,"#000",500,.5,.08);for(let r of[0,s-9])for(let a=0;a<n;a+=1.6)Qt(e,a,r,.6,9,"rgba(0,0,0,.18)");zt(e,n/2,22,13,t[4]),Qt(e,n*.3,32,n*.4,.4,t[4]),vt(e,t[0],n/2,42,8.5,t[5]),vt(e,"\u2615",n/2,54,6,t[4],{latin:!0}),vt(e,t[1],n/2,63,5.2,t[4]),Pa(e,0,71,n,9,{r:"#efe8dc",k:"#151515",w:"#efe8dc"}),vt(e,t[2],n/2,90,4.4,t[5]),vt(e,"\u0645\u0648\u0633\u0645 \u0645\u0646 \u0645\u0648\u0627\u0633\u0645 \u0627\u0644\u0634\u062A\u0627\u0621",n/2,98,3.8,t[5]),Qt(e,n/2-5,106,10,.5,t[4]),vt(e,"\u0662\u0660 \u062C\u0645",n/2,116,4,t[4])})}var La=(i,t,e={})=>n=>{Pa(n,0,0,i,t,pu),e.plate&&(Qt(n,i/2-34,t*.5-14,68,28,"#1d1715",2),zt(n,i/2,t*.5,18,"#d9b25c"))};function im(){let i=new Yt,t=ct("#f7f4ee",{roughness:.25});return i.add(D(Gt(40,33,58,t,64,!0),0,29,0),D(Gt(36,30,54,ct("#f3efe8",{side:Ne,roughness:.2}),64,!0),0,31,0),D(Gt(33,33,2,t),0,1,0),D(Gt(30,30,1,ct("#efe9df")),0,5,0)),i}function sm(){let i=new Yt,t=At(2*Math.PI*30,150,(n,s,r)=>{Pa(n,0,0,s,r,pu),tn(n,s,r,"#fff",1500,.6,.12)},4);i.add(D(Gt(30,30,150,ct("#7a2020",{map:t,roughness:1}),48),0,30,0,0,0,Math.PI/2));let e=At(2*Math.PI*31,46,(n,s,r)=>{le(n,s,r,"#1b1716"),zt(n,s/2+s*.25,r/2,16,"#d9b25c")},6);return i.add(D(Gt(31.2,31.2,46,ct("#1b1716",{map:e,roughness:.6}),48,!0),0,30,0,Math.PI/2,0,Math.PI/2)),i}function ub(){let s=()=>is(300,210,95,7,"#7a1a1f","#e7ddc8",{insert:[76,"#e8dfca"],front:La(300,95,{plate:!0}),back:La(300,95),left:La(210,95),right:La(210,95),ppm:5}),r=o=>{let l=new Yt;l.add(D(Ht(304,28,214,2,ct("#7a1a1f",{roughness:.9})),0,14,0)),l.add(D(kt(304,214,At(304,214,La(304,214,{plate:!0}),4)),0,28.06,0,-Math.PI/2));for(let h of[-1,1])l.add(D(kt(304,28,At(304,28,(u,f,d)=>Pa(u,0,0,f,d,pu),4)),0,14,h*107.06,0,h<0?Math.PI:0));let c=new Ct(new En(294,204),es(At(294,204,(h,u,f)=>{le(h,u,f,"#f3ead9"),tn(h,u,f,"#a08a6a",700,.5,.12);for(let d=0;d<u;d+=8)ru(h,d%16?"camel":"palm",d+4,6,3.6,"#1d1715");Qt(h,u*.18,f*.62,u*.64,14,"#1d1715"),vt(h,"\u062B\u0644\u0627\u062B \u0645\u0648\u0627\u0633\u0645\u060C \u062B\u0644\u0627\u062B \u0645\u0634\u0631\u0648\u0628\u0627\u062A",u/2,f*.62+7,8,"#e0ba63"),qn(h,["\u0647\u0646\u0627 \u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629 \u0648\u0637\u0627\u0628 \u062C\u0648\u0647\u0627\u060C \u0648\u0627\u0644\u0634\u0628\u0637 \u062F\u0641\u0651\u0646\u0647\u0627\u060C \u0648\u0627\u0644\u0639\u0642\u0627\u0631\u0628 \u062D\u0644\u062A","\u0628\u0634\u0631\u0627\u0628\u0647\u0627... \u062B\u0644\u0627\u062B \u0646\u0643\u0647\u0627\u062A \u0644\u062B\u0644\u0627\u062B \u0644\u062D\u0638\u0627\u062A \u0645\u0646 \u0634\u062A\u0627\u0626\u0646\u0627 \u0627\u0644\u062C\u0645\u064A\u0644."],u/2,f*.74,4.6,"#2a2521"),zt(h,u/2,f*.9,14,"#b48a3c")},4)));c.position.set(0,-.06,0),Oa(c,[1,0,0],[0,0,1],[0,-1,0]),l.add(c);for(let h=0;h<3;h++){let u=Ml(h);u.rotation.x=Math.PI,u.position.set(-82+h*82,-.2,-38),l.add(u)}return l.position.set(0,95,0),o?du(l,Li(0,95,-107),Li(1,0,0),hn.degToRad(-100)):l},a=()=>Rt(se(im(),-78,46,8),se(sm(),62,64,8));return{full:()=>Rt(s(),a(),r(!0)),box:()=>Rt(s(),r(!1)),s1:()=>Ml(0),s2:()=>Ml(1),s3:()=>Ml(2),cup:im,socks:sm}}var Dr="#e8cfa6",Ua="#ebb8bd",$e="#b3245c",Fa=(i,t)=>ct(Dr,{map:At(i,t,(e,n,s)=>{le(e,n,s,Dr),Pr(e,n,s,"#a37a48",90,.18)},2),roughness:.65});function rm(){return Xp(45,78,"#efe4d2",{print:(i,t,e)=>zt(i,t/2,e*.5,20,$e)})}function am(){let i=new Yt;i.add(D(Ht(78,112,18,6,Fa(78,112)),0,56,0)),i.add(D(kt(74,80,At(74,80,(r,a,o)=>{qn(r,["\u0646\u0648\u0631\u064C \u0644\u0635\u0641\u062D\u0627\u062A\u0643","\u0627\u0642\u0631\u0623.. \u0648\u0627\u0633\u062A\u0631\u062D"],a/2,20,7,$e),zt(r,a/2,56,16,$e)},6,!0)),0,44,9.1,0));let t=ct("#f6f3ef",{roughness:.35}),e=ct(Ua,{roughness:.45});i.add(D(Ht(34,26,30,4,t),0,116,0),D(Ht(30,18,3,2,e),0,108,15.5),D(kt(26,12,At(26,12,(r,a,o)=>zt(r,a/2,o/2,8,$e),10,!0)),0,108,17.1,0));let n=new va([new P(0,128,0),new P(0,175,-6),new P(0,205,12),new P(0,214,42)]);i.add(new Ct(new al(n,40,3,12,!1),t));let s=Rt(D(Gt(19,19,9,e,48),0,0,0),D(Gt(16,16,.6,new Ln({color:"#fff3d6"}),48),0,-4.8,0));return s.position.set(0,212,52),s.rotation.x=.35,i.add(s),i}function om(){return vl(40,95,"#efb9bf",{inner:"#f3d0d3",print:(i,t,e)=>{zt(i,t/2,e*.36,20,$e),i.strokeStyle="#c9a24e",i.lineWidth=1,i.beginPath();let n=e*.72,s=t/2-34;i.moveTo(s,n),i.lineTo(s+18,n),i.lineTo(s+22,n-8),i.lineTo(s+27,n+9),i.lineTo(s+31,n-3),i.lineTo(s+34,n),i.lineTo(s+44,n),i.stroke(),i.beginPath(),i.moveTo(s+52,n+4),i.bezierCurveTo(s+40,n-4,s+48,n-12,s+52,n-5),i.bezierCurveTo(s+56,n-12,s+64,n-4,s+52,n+4),i.stroke(),i.beginPath(),i.moveTo(s+60,n),i.lineTo(s+70,n),i.stroke()}})}function lm(){let i=Ns(165,215,24,{cover:"#dcc8b2",rough:.95,art:(t,e,n)=>{le(t,e,n,"#dccab4"),tn(t,e,n,"#7d6650",3e3,.6,.12),t.strokeStyle="#c9a24e",t.lineWidth=1,t.beginPath(),t.moveTo(e/2,24),t.bezierCurveTo(e/2-10,16,e/2-6,10,e/2,15),t.bezierCurveTo(e/2+6,10,e/2+10,16,e/2,24),t.stroke(),vt(t,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",e/2,44,15,$e),vt(t,"\u0635\u0641\u062D\u0629 \u0644\u0643\u0644 \u064A\u0648\u0645... \u062E\u0637\u0648\u0629 \u0646\u062D\u0648 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",e/2,62,6,$e),zt(t,e*.4,104,22,$e),Qt(t,e*.56,120,52,56,"#f8f3ea",2),Qt(t,e*.58,126,40,12,"#c03a6b"),Qt(t,e*.58,141,40,12,"#efb9c4"),Qt(t,e*.58,156,40,12,"#f3e6c3"),vt(t,"\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A",e*.58+46,148,3.6,$e,{rot:Math.PI/2})}});return["#c03a6b","#efb9c4","#f3e6c3"].forEach((t,e)=>i.add(D(Bt(8,1,12,ct(t)),85,23,-60+e*40))),i}function cm(){let i=Rt(D(Ht(48,2,178,3,ct("#e7aab3",{roughness:.8})),0,1,0),D(kt(46,176,At(46,176,(e,n,s)=>{vt(e,"\u062A\u0648\u0642\u0641 \u0647\u0646\u0627... \u0648\u062A\u0646\u0641\u0651\u0633",n/2,s*.45,8,$e,{rot:Math.PI/2}),zt(e,n/2,s-22,10,$e)},6,!0)),0,2.1,0,-Math.PI/2)),t=new Yt;for(let e=0;e<26;e++){let n=e/26*Math.PI*2;t.add(D(Gt(.6,.6,52,ct("#d27b8c",{roughness:.9})),Math.cos(n)*3,0,Math.sin(n)*1.5-26,Math.PI/2))}return t.add(D(Gt(4,4,8,ct("#d27b8c")),0,0,0,Math.PI/2)),t.position.set(10,2,-98),t.rotation.y=.5,i.add(t),i}function fb(){let s=()=>Fa(400,320),r=()=>{let c=new Yt,h=s();c.add(D(Bt(360,12,240,h),0,6,0),D(Bt(360,12,240,h),0,294,0),D(Bt(12,300,240,h),-174,150,0),D(Bt(12,300,240,h),174,150,0),D(Bt(360,300,12,h),0,150,-114)),c.add(D(Bt(336,14,228,h),0,158,6)),c.add(D(Ht(362,72,14,2,ct(Ua,{roughness:.7})),0,264,120),D(kt(360,70,At(360,70,(u,f,d)=>{zt(u,f/2,d/2,34,$e),vt(u,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",f*.82,d/2,9,$e),vt(u,"HEALING KIT",f*.16,d/2,6.5,$e,{latin:!0,w:"600",ls:.8})},5,!0)),0,264,127.1));for(let u of[-1,1])c.add(D(kt(240,300,At(240,300,(f,d,g)=>{le(f,d,g,Dr),Pr(f,d,g,"#a37a48",70,.18)},2)),u*180.06,150,0,0,u*Math.PI/2));return c},a=c=>{let h=new Yt,u=s();return h.add(D(Bt(330,8,210,u),0,4,0),D(Bt(330,92,8,u),0,46,-101),D(Bt(8,92,210,u),-161,46,0),D(Bt(8,92,210,u),161,46,0)),h.add(D(Bt(336,118,10,u),0,59,110),D(kt(336,118,At(336,118,(f,d,g)=>{zt(f,d*.3,g*.55,26,$e),vt(f,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",d*.74,g*.55,11,$e),f.fillStyle="rgba(80,50,20,.35)",f.beginPath(),f.ellipse(d/2,0,20,12,0,0,Math.PI),f.fill()},4,!0)),0,59,115.1)),h.add(se(lm(),-50,8,0),se(cm(),110,8,0)),h.position.set(0,16,c?110:0),h},o=(c,h)=>{let u=new Yt,f=180,d=228;return u.add(D(Bt(f,d,10,ct(Ua,{roughness:.72})),-c*f/2,d/2,0)),u.add(D(kt(f,d,At(f,d,(g,_,p)=>{le(g,_,p,Ua);let m=c<0?_:0;g.save(),g.beginPath(),g.moveTo(m+(c<0?-150:150),p-14),g.lineTo(m+(c<0?-150:150),120),g.arc(m,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),g.lineTo(m,p-14),g.closePath(),g.clip(),xl(g,0,0,_,p,"#c98a92",5,.5),g.restore(),g.strokeStyle="#c9a24e",g.lineWidth=1,g.beginPath(),g.moveTo(m+(c<0?-150:150),p-14),g.lineTo(m+(c<0?-150:150),120),g.arc(m,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),g.stroke()},3)),-c*f/2,d/2,5.1)),u.add(D(kt(f,d,At(f,d,(g,_,p)=>{le(g,_,p,Dr),Pr(g,_,p,"#a37a48",60,.18),Qt(g,c<0?0:_-6,0,6,p,Ua);let m=c<0?["\u0623\u0646\u062A \u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"]:["\u063A\u062F\u0627\u064B \u0623\u062C\u0645\u0644","\u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"];qn(g,m,_/2,56,17,$e),zt(g,_/2,160,30,$e)},3)),-c*f/2,d/2,-5.1,0,Math.PI)),u.add(D(new Ct(new di(10,24,16),Fa(20,20)),-c*22,120,14)),u.position.set(c*360/2,12,126),h&&(u.rotation.y=hn.degToRad(c<0?-115:115)),u},l=()=>Rt(se(rm(),-110,165,10),se(am(),0,165,10),se(om(),110,165,10));return{full:()=>Rt(r(),l(),a(!0),o(-1,!0),o(1,!0)),box:()=>Rt(r(),o(-1,!1),o(1,!1)),pot:rm,light:am,mug:om,journal:lm,bookmark:cm}}var uu="#ead5ad",hm="#a9c2da";function um(){let i=Rt(D(Ht(172,4,94,2,ct("#a9c8e8",{roughness:.95})),0,2,0),D(kt(172,94,At(172,94,(t,e,n)=>{le(t,e,n,"#a9c8e8");for(let s=1;s<4;s++)Qt(t,0,s*n/4-1,e,2,"rgba(40,80,130,.18)");for(let s of[5,e-5])for(let r=4;r<n;r+=3)Qt(t,s-2,r,4,1,"rgba(255,255,255,.6)");zt(t,e/2,n/2,30,ii)},5)),0,4.1,0,-Math.PI/2));for(let t of[-1,1]){let e=new Ct(new Dn(34,1.3,8,40),ct("#ffffff"));e.scale.set(1,.55,1),e.rotation.x=Math.PI/2,e.position.set(t*110,2,0),i.add(e)}return i}function fm(){return Rt(D(Ht(52,24,104,10,ct("#f7f7f5",{roughness:.3})),0,12,0),D(Ht(40,20,18,4,ct("#9dbad6",{roughness:.4})),0,12,60),D(kt(46,90,At(46,90,(i,t,e)=>{zt(i,t/2,22,12,ii),vt(i,"\u0645\u0639\u0642\u0645 \u064A\u062F\u064A\u0646",t/2,46,7.5,ke),vt(i,"HAND SANITIZER 70% \xB7 50 ml",t/2,58,3,ke,{latin:!0})},7,!0)),0,24.1,-6,-Math.PI/2))}function dm(){return Ns(150,210,18,{cover:"#93b2cf",elastic:"#1f3a72",elasticX:52,rough:.9,art:(i,t,e)=>{le(i,t,e,"#93b2cf"),tn(i,t,e,"#2b4c70",2500,.6,.12),zt(i,t*.45,40,26,"#f6f8fb"),vt(i,"\u064A\u0648\u0645\u064A\u0627\u062A \u0627\u0644\u062A\u0639\u0627\u0641\u064A",t*.45,104,13,"#f6f8fb"),vt(i,"WELLNESS JOURNAL",t*.45,118,4,"#f6f8fb",{latin:!0,ls:1})}})}function Ir(i){let t=[["\u0634\u0641\u0627\u0621","\u0639\u0627\u062C\u0644","#dfe2f3"],["\u0623\u0646\u062A","\u0623\u0642\u0648\u0649","#f3e4c4"],["\u063A\u062F\u0627\u064B","\u0623\u062C\u0645\u0644","#d4ece2"]][i];return Rt(D(Ht(56,16,56,1.5,ct(t[2],{roughness:.9})),0,8,0),D(kt(56,56,At(56,56,(e,n,s)=>{qn(e,[t[0],t[1]],n/2,15,11,ke,1.05),zt(e,n/2,46,9,ii)},7)),0,16.1,0,-Math.PI/2))}function pm(){return yl(104,140,3,"#f6f0e4",(i,t,e)=>{le(i,t,e,"#f6f0e4"),Ca(i,6,6,t-12,e-12,"#c9a24e",.7),vt(i,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643\u0645",t/2,30,13,ke),qn(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0625\u0642\u0627\u0645\u0629 \u0645\u0631\u064A\u062D\u0629","\u0648\u0634\u0641\u0627\u0621\u064B \u0639\u0627\u062C\u0644\u0627\u064B \u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"],t/2,52,7,ke),qn(i,["Wishing you a comfortable stay","and a speedy recovery"],t/2,82,3.6,ke,1.5,{latin:!0}),zt(i,t/2,122,22,ii)})}function mm(){let i=Rt(D(Gt(36,36,24,Fa(80,80),64),0,12,0));return i.add(D(ou(22,14),0,16,0)),i}function bl(i,t,e){return is(i,t,e,9,uu,hm,{insert:[44,hm],rough:.55})}function db(){let e=()=>{let a=new Yt;for(let o of[-140,140])for(let l of[-110,110])a.add(D(Gt(3.2,3.2,40,Yn()),o,66,l,Math.PI/2));return a},n=()=>Rt(se(um(),-217,53,-70),se(D(fm(),0,0,0),-217,53,92),se(dm(),-40,53,-50),se(D(Os(140,4.5,"#dcbf94",{rough:.6}),0,0,0,0,Math.PI/2),88,53,-50),se(mm(),-40,53,122),se(pm(),217,53,-98),se(Ir(0),217,53,4),se(Ir(1),217,53,66),se(Ir(2),217,53,128)),s=()=>{let a=bl(150,360,70),o=bl(268,360,70),l=bl(150,360,70);return a.position.x=-217,l.position.x=217,o.add(D(kt(268,70,At(268,70,(c,h,u)=>{vt(c,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",h/2,u*.45,11,ke),vt(c,"WELCOME KIT",h/2,u*.7,4,ke,{latin:!0,ls:1})},5,!0)),0,35,180.1)),Rt(a,o,l)};return{full:()=>Rt(s(),e(),n()),box:()=>{let a=Rt(bl(268,360,70)),o=At(268,360,(c,h,u)=>{le(c,h,u,uu),xl(c,0,0,h,u,"#b9955e",3,.45),Qt(c,h/2-1,0,2,u,"#a98552")},3);a.add(D(Bt(268,60,360,ct(uu,{roughness:.55})),0,100,0),D(kt(268,360,o),0,130.1,0,-Math.PI/2));let l=ct("#a9c2da",{roughness:.95});a.add(D(Bt(272,2,110,l),0,131,0),D(Bt(2,130,110,l),135,65,0),D(Bt(2,130,110,l),-135,65,0)),a.add(D(kt(268,110,At(268,110,(c,h,u)=>{zt(c,h/2,u*.38,34,ii),vt(c,"\u0628\u0627\u0642\u0629 \u062A\u0631\u062D\u064A\u0628 - \u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644",h/2,u*.8,6.5,ke)},5,!0)),0,132.1,0,-Math.PI/2)),a.add(D(kt(268,130,At(268,130,(c,h,u)=>{vt(c,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",h/2,u*.55,11,ke),vt(c,"WELCOME KIT",h/2,u*.7,4,ke,{latin:!0,ls:1})},5,!0)),0,65,180.1));for(let c of[-1,1])a.add(D(Gt(3.4,3.4,50,Yn()),c*135,70,60,0,0,Math.PI/2));return a},mask:um,san:fm,journal:dm,pen:()=>Os(140,4.5,"#dcbf94",{rough:.6}),pads:()=>Rt(D(Ir(0),-62,0,0),Ir(1),D(Ir(2),62,0,0)),card:pm,candle:mm}}var Na="#a9c3de",pb=(i,t)=>ct(Dr,{map:At(i,t,(e,n,s)=>{le(e,n,s,"#dcb57d"),xl(e,0,0,n,s,"#8e6634",2.4,.5),Pr(e,n,s,"#8e6634",30,.12)},3),roughness:.6});function mb(){return vl(40,90,"#9fbbd8",{inner:"#b6cce3",print:(i,t,e)=>zt(i,t/2,e*.5,24,ii)})}function gb(){let i=Rt(D(Ht(70,44,150,4,ct(Na,{map:At(70,150,(t,e,n)=>{le(t,e,n,Na);for(let s=4;s<e;s+=5)for(let r=4;r<n;r+=5)t.fillStyle="rgba(30,50,90,.35)",t.beginPath(),t.arc(s,r,.8,0,7),t.fill()},5),roughness:.8})),0,22,0));for(let t of[-45,0,45])i.add(D(ou(20,16),0,40,t));return i}function _b(){let i=Rt(D(Ht(110,10,160,4,Fa(110,160)),0,5,0));return[["\u0634\u0641\u0627\u0643","\u0627\u0644\u0644\u0647"],["\u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"],["\u0645\u0639\u0643","\u062F\u0627\u0626\u0645\u0627\u064B"],["\u062E\u0637\u0648\u0629","\u0628\u062E\u0637\u0648\u0629"],["\u0633\u062A\u0645\u0631","\u0628\u0633\u0644\u0627\u0645"],["\u0623\u064A\u0627\u0645","\u0623\u0641\u0636\u0644"]].forEach((e,n)=>{let s=n%2?26:-26,r=-50+Math.floor(n/2)*50;i.add(D(Gt(20,20,5,Yn()),s,12,r),D(kt(36,36,At(36,36,(a,o,l)=>{a.fillStyle="#f3f3f6",a.beginPath(),a.arc(o/2,l/2,o/2,0,7),a.fill(),qn(a,e,o/2,13,7,n===2||n===4?ii:ke,1.15)},10,!0)),s,14.7,r,-Math.PI/2))}),i}function xb(){return Rt(D(Ht(96,42,136,2,ct("#f7f7f9",{roughness:.9})),0,21,0),D(kt(94,134,At(94,134,(i,t,e)=>{zt(i,t/2,26,18,ii),qn(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645","\u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644"],t/2,58,10,ke,1.25),vt(i,"Wishing you a speedy recovery",t/2,92,3.8,ke,{latin:!0})},6)),0,42.1,0,-Math.PI/2))}function vb(){let e=()=>{let o=Rt(D(Ht(290,30,290,3,ct(Na,{roughness:.75})),0,15,0));for(let l of[0,1,2,3])o.add(D(kt(290,30,At(290,30,(c,h,u)=>vt(c,"Get Well Soon  \xB7  \u0634\u0641\u0627\u0643\u0645 \u0627\u0644\u0644\u0647 \u0648\u0639\u0627\u0641\u0627\u0643\u0645",h/2,u/2,9,ke),5,!0)),Math.sin(l*Math.PI/2)*145.1,15,Math.cos(l*Math.PI/2)*145.1,0,l*Math.PI/2));return o},n=()=>{let o=is(260,260,190,8,Dr,"#e9dfcf",{outerMat:pb(260,190)});return o.position.y=30,o},s=(o,l)=>{let c=l%2?64:-64,h=l<2?-64:64,u=new Yt;return u.add(D(Ht(122,178,122,2,ct(Na,{roughness:.8})),0,89,0)),u.add(D(kt(122,122,At(122,122,(f,d,g)=>{l===3&&zt(f,d/2,g*.3,22,ii),l===2&&(f.fillStyle="#7fa1c6",f.beginPath(),f.arc(d/2,g*.45,30,0,7),f.fill(),zt(f,d/2,g*.45,14,ii)),vt(f,o,d/2,l===3?g*.62:l===2?g*.84:g*.5,10,ke)},5)),0,178.1,0,-Math.PI/2)),u.position.set(c,38,h),u},r=()=>Rt(s("365 \u0628\u0637\u0627\u0642\u0629 \u0623\u0645\u0644",0),s("\u062C\u0631\u0639\u0629 \u0623\u0645\u0644",1),s("\u0643\u0648\u0628 \u062F\u0627\u0641\u0626",2),s("\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",3)),a=()=>Rt(D(Ht(274,72,274,3,ct(Na,{roughness:.7})),0,36,0),D(kt(274,274,At(274,274,(l,c,h)=>{zt(l,c/2,h*.38,56,ii),vt(l,"\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",c/2,h*.62,15,ke),vt(l,"CARE KIT",c/2,h*.7,5,ke,{latin:!0,ls:1})},4)),0,72.1,0,-Math.PI/2),D(Bt(20,26,2,ct("#e9eaee",{roughness:.5})),0,50,138));return{full:()=>{let o=a();return o.position.set(330,0,0),Rt(e(),n(),r(),o)},box:()=>{let o=a();return o.position.y=190,Rt(e(),n(),o)},mug:mb,candles:gb,pins:_b,cards:xb}}var Sl="#3a3b3f",hu="#b8a088";function gm(){return Ns(150,215,20,{cover:"#5c5e62",elastic:"#1b1b1d",elasticX:-52,rough:.95,art:(i,t,e)=>{le(i,t,e,"#5c5e62"),tn(i,t,e,"#000",2500,.6,.15),i.strokeStyle="#8c8e93",i.lineWidth=.3;for(let n=0;n<7;n++)i.beginPath(),i.moveTo(28,20+n*6),i.lineTo(t-12,20+n*6),i.stroke();for(let n=0;n<8;n++)i.beginPath(),i.moveTo(28+n*15,20),i.lineTo(28+n*15,56),i.stroke();zt(i,t*.58,112,26,"#c9893f"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639",t*.58,140,12,"#c9893f"),vt(i,"SITE JOURNAL",t*.58,152,4,"#c9893f",{latin:!0,ls:1})}})}var Tl=(i,t,e)=>{le(i,t,e,"#f7f3ea"),vt(i,"01",16,14,11,"#c0582b",{latin:!0,w:"700"}),vt(i,"\u064A\u0646\u0627\u064A\u0631",t-22,14,11,"#c0582b"),vt(i,"JANUARY 2027",t/2,12,4,"#222",{latin:!0,w:"600"}),Ia(i,10,22,t*.7,e*.36,"#333"),zt(i,t-28,38,9,"#222"),Vp(i,6,e*.58,t-12,e*.4,"#222","#c0582b")};function yb(){return cu(200,140,"#2b2b2e",Tl)}function _m(){return vl(41,95,"#efebe3",{inner:"#f1ede6",print:(i,t,e)=>{zt(i,t/2,16,14,"#c9a24e"),Ia(i,t/2-60,26,120,e*.55,ke,.45),vt(i,"\u0645\u0634\u0631\u0648\u0639\u0646\u0627... \u0628\u062F\u0627\u064A\u062A\u0643\u0645",t/2+22,e-10,6.5,"#c0582b")}})}function xm(){return Os(142,4.6,"#151515",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function vm(){let i=Rt(qp(30,2.4,"#d8d0c4",4));i.add(D(Ht(70,4,22,3,ct("#56585c",{roughness:.8})),0,6,0),D(Gt(4,4,2,ct("#b9773f",{metalness:.8,roughness:.3})),10,8.5,0));for(let t of[-1,1])i.add(D(Ht(9,5,20,2,ns()),t*18,3,38));return i}var Mb=(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#1b2140"),n.addColorStop(.55,"#6d4a6a"),n.addColorStop(.75,"#d98a4c"),n.addColorStop(1,"#2a2122"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="#121214",Qt(i,t*.2,e*.45,t*.42,e*.3,"#151517");for(let s=0;s<5;s++)for(let r=0;r<3;r++)Qt(i,t*.22+s*t*.08,e*.48+r*e*.08,t*.05,e*.05,"#3a3a40");Ia(i,t*.5,e*.15,t*.45,e*.65,"#111",.6),Qt(i,0,e*.76,t,e*.24,"#141416"),i.fillStyle="rgba(255,255,255,.85)",i.beginPath(),i.arc(t/2,e*.48,9,0,7),i.fill(),i.fillStyle="#222",i.beginPath(),i.moveTo(t/2-3,e*.48-5),i.lineTo(t/2+5,e*.48),i.lineTo(t/2-3,e*.48+5),i.fill(),Qt(i,12,e*.84,t-60,1,"#666"),Qt(i,12,e*.84,(t-60)*.4,1,"#d8a84e"),vt(i,"00:40 / 02:40",t-24,e*.84,3.6,"#ddd",{latin:!0}),zt(i,26,12,9,"#f2f2f2"),vt(i,"\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645 \u0641\u064A \u0645\u0634\u0631\u0648\u0639\u0646\u0627",t-34,11,5,"#e0b25c")};function bb(){let s=()=>is(380,300,90,10,Sl,hu,{insert:[66,hu],rough:.8,front:(l,c,h)=>{le(l,c,h,Sl),tn(l,c,h,"#000",1500,.6,.12),ni(l,4,4,c-8,h-8,"#b58a4e"),vt(l,"JAZAYEL GIFTING  \xB7  PROJECT REVEAL",c/2,h*.6,6,"#c9a24e",{latin:!0,ls:1.4})}}),r=()=>{let l=new Yt,c=Rt(D(Ht(180,8,130,2,ct("#2b2b2e")),0,4,0),D(kt(174,124,At(174,124,Tl,5)),0,8.1,0,-Math.PI/2));return l.add(se(gm(),-95,76,-8),se(c,82,76,-78),se(D(_m(),0,0,0,Math.PI/2,0,0),48,8,58),se(xm(),66,76,124),se(vm(),150,76,62)),l},a=l=>{let c=new Yt;c.add(D(Ht(382,42,302,4,ct(Sl,{roughness:.8})),0,21,0)),c.add(D(kt(380,300,At(380,300,(g,_,p)=>{le(g,_,p,Sl),tn(g,_,p,"#000",4e3,.6,.12),ni(g,10,10,_-20,p-20,"#b58a4e"),zt(g,_/2,p*.42,54,"#c9a24e"),Qt(g,_/2-25,p*.58,50,.6,"#c9a24e"),vt(g,"WELCOME ABOARD",_/2,p*.66,6,"#c9a24e",{latin:!0,ls:1.5})},3)),0,42.06,0,-Math.PI/2));let h=new Yt,u=new Ct(new En(360,280),es(At(360,280,(g,_,p)=>{le(g,_,p,hu),tn(g,_,p,"#5d4630",3e3,.6,.12),ni(g,8,8,_-16,p-16,"#8d7357"),zt(g,_/2,p*.74,40,"#a87b36"),vt(g,"\u0634\u0631\u0643\u0627\u0624\u0646\u0627 \u0641\u064A \u0627\u0644\u0628\u0646\u0627\u0621... \u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645",_/2,p*.9,11,"#a87b36")},3)));Oa(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=Rt(D(Ht(186,8,122,4,ct("#0e0e10",{roughness:.2})),0,-4,0)),d=new Ct(new En(150,84),new Ln({map:At(150,84,Mb,6)}));Oa(d,[1,0,0],[0,0,1],[0,-1,0]),d.position.set(0,-8.1,8),f.add(d);for(let g=0;g<5;g++)f.add(D(Gt(4,4,1,ct("#d8d8d8")),-40+g*20,-8.3,-46));f.position.z=-40,h.add(f);for(let g of[-1,1])h.add(D(Gt(20,20,4,Yn()),g*140,-2,-40),D(kt(36,36,At(36,36,(_,p,m)=>{for(let v=3;v<17;v+=3)for(let x=0;x<6.28;x+=6/v)_.fillStyle="#4a3a20",_.beginPath(),_.arc(p/2+Math.cos(x)*v,m/2+Math.sin(x)*v,.7,0,7),_.fill()},8,!0)),g*140,-4.1,-40,Math.PI/2));return c.add(h),c.position.y=90,l?du(c,Li(0,90,-150),Li(1,0,0),hn.degToRad(-98)):c},o=()=>Rt(...[-1,1].map(l=>D(Gt(1.6,1.6,150,Yn()),l*186,145,-110,-.85)));return{full:()=>Rt(s(),r(),a(!0),o()),box:()=>Rt(s(),a(!1)),journal:gm,cal:yb,mug:_m,pen:xm,cable:vm}}var fu="#e2d1b4",Da="#1d1d20",ym="#6b4128",Mm=(i,t)=>ct(fu,{map:At(i,t,(e,n,s)=>{le(e,n,s,fu),e.globalAlpha=.16;for(let r=0;r<70;r++)e.fillStyle=r%2?"#b99d72":"#f2e7d3",e.fillRect(0,Math.random()*s,n,Math.random()*2.5);e.globalAlpha=1;for(let r=0;r<260;r++)e.fillStyle="rgba(120,95,60,.35)",e.beginPath(),e.ellipse(Math.random()*n,Math.random()*s,Math.random()*2.4+.4,.5,0,0,7),e.fill()},2),roughness:.55});function bm(){return Ns(195,150,22,{cover:"#e3d8c6",elastic:"#141414",elasticX:-62,rough:.95,art:(i,t,e)=>{le(i,t,e,"#e3d8c6"),tn(i,t,e,"#6e5b40",3e3,.6,.12),Ia(i,t*.22,8,t*.62,e*.4,"#8e8070",.35),zt(i,t*.55,e*.58,18,"#b9893c"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",t*.55,e*.78,11,"#b9893c"),vt(i,"PROJECT NOTEBOOK",t*.55,e*.88,3.8,"#b9893c",{latin:!0,ls:1})}})}function Sm(){let i=new Yt,t=Yn(),e=82,n=62,s=96;i.add(D(Ht(e+8,8,n+8,2,t),0,10,0),D(Ht(e+8,8,n+8,2,t),0,s+10,0),D(Ht(e,4,n,1,t),0,s+16,0));for(let r of[-1,1])for(let a of[-1,1])i.add(D(Gt(3.4,3.4,s,t),r*(e/2-2),s/2+12,a*(n/2-2)),D(new Ct(new di(5,16,12),t),r*(e/2-2),4,a*(n/2-2)));return i.add(D(Bt(e-6,s-4,n-6,ct("#ffffff",{transparent:!0,opacity:.12,roughness:.05})),0,s/2+12,0),D(Bt(e-10,s-10,2,t),0,s/2+12,4)),i.add(D(kt(62,62,At(62,62,(r,a,o)=>lu(r,a,o,{bg:"#f3ecda",num:"#1a1a1a",tick:"#1a1a1a",hand:"#1b2a6b",roman:!0,nums:["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"]}),10)),0,s/2+12,5.2)),i.add(D(new Ct(new Dn(22,2.4,10,30,Math.PI),t),0,s+18,0),D(new Ct(new di(4.5,12,10),t),-22,s+19,0),D(new Ct(new di(4.5,12,10),t),22,s+19,0)),i}function Em(){return Rt(D(Bt(220,6,32,ct("#d9dde2",{roughness:.3,metalness:.7})),0,3,0),D(kt(220,32,At(220,32,(i,t,e)=>{vt(i,"JAZAYEL",16,7,4,"#111",{latin:!0,w:"700",align:"left"}),vt(i,"1:100",t-8,7,4,"#111",{latin:!0,align:"right"}),Qt(i,0,12,t,.8,"#c0262d");for(let n=0;n<=200;n++){let s=10+n;Qt(i,s,e-(n%10?4:7),.2,n%10?4:7,"#111"),n%13===0&&vt(i,String(n/13|0),s,e-10,2.4,"#111",{latin:!0})}},6,!0)),0,6.1,0,-Math.PI/2))}function Tm(){return Os(140,4.6,"#121212",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function wm(){return yl(170,70,2,"#e9e2d4",(i,t,e)=>{le(i,t,e,"#e9e2d4"),vt(i,"\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644 \u0645\u0639\u0627\u064B",t/2,18,10,"#1d1d20"),vt(i,"BUILDING THE FUTURE, TOGETHER",t/2,30,3.4,"#1d1d20",{latin:!0,ls:.8}),zt(i,t/2,50,16,"#b9893c")})}function Am(){let i=new Ma,t=110,e=Ra.icon,n=[1e9,1e9,-1e9,-1e9];e.forEach(c=>c.outer.forEach(([h,u])=>{n[0]=Math.min(n[0],h),n[1]=Math.min(n[1],u),n[2]=Math.max(n[2],h),n[3]=Math.max(n[3],u)}));let s=t/(n[3]-n[1]),r=([c,h])=>[(c-(n[0]+n[2])/2)*s,(h-n[1])*s];e.reduce((c,h)=>h.outer.length>c.outer.length?h:c).outer.forEach((c,h)=>{let[u,f]=r(c);h?i.lineTo(u,f):i.moveTo(u,f)});let o=new rl(i,{depth:24,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}),l=Rt(new Ct(o,[ct("#e9d3a4",{roughness:.8}),ct("#d7bb86",{roughness:.9})]));return l.add(D(kt(90,40,At(90,40,(c,h,u)=>{vt(c,"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639",h/2,u*.38,9.5,"#1d1d20"),vt(c,"SITE NOTES",h/2,u*.72,3.6,"#1d1d20",{latin:!0,w:"600",ls:.8})},7,!0)),0,t*.35,24.7,0)),Cm(l)}function Rm(){let i=yl(112,82,3,"#efe9de",(t,e,n)=>{le(t,e,n,"#efe9de"),t.strokeStyle="#444",t.lineWidth=.3;for(let s of[6,e-6])t.beginPath(),t.moveTo(s,6),t.lineTo(s,n-22),t.stroke();for(let s=10;s<n-22;s+=12)t.beginPath(),t.moveTo(6,s),t.lineTo(e-6,s+12),t.stroke();vt(t,"\u0639\u0644\u0651\u0645 \u0645\u0631\u0627\u062D\u0644 \u0645\u0634\u0631\u0648\u0639\u0643",e/2,n-11,7,"#1d1d20")});return["#e8d7bd","#c9673c","#7f8f5a","#8d97a3","#d7a64c"].forEach((t,e)=>i.add(D(Ht(14,2,50,.8,ct(t,{roughness:.8})),-36+e*18,4,-8))),i}function Sb(){return cu(230,160,"#efe8dc",Tl)}function Eb(){let s=(l,c,h)=>{Ca(l,10,10,c-20,h-20,"#c9a24e",.9)},r=l=>is(420,320,170,12,fu,Da,{outerMat:Mm(420,170),front:(c,h,u)=>{s(c,h,u),l&&zt(c,h/2,u/2,60,"#b9893c")},ppm:3,insert:l?null:[12,Da]}),a=l=>{let c=new Yt;c.add(D(Ht(422,56,322,2,Mm(420,320)),0,28,0)),c.add(D(kt(420,320,At(420,320,(g,_,p)=>{s(g,_,p),zt(g,_/2,p*.42,76,"#b9893c"),Qt(g,_/2-70,p*.66,40,.5,"#b9893c"),Qt(g,_/2+30,p*.66,40,.5,"#b9893c"),vt(g,"THE SITE BOX",_/2,p*.66,6,"#8d6a33",{latin:!0,w:"600",ls:1.6})},3,!0)),0,56.06,0,-Math.PI/2));let h=new Yt,u=new Ct(new En(390,290),es(At(390,290,(g,_,p)=>{le(g,_,p,Da),tn(g,_,p,"#555",3e3,.6,.15),ni(g,8,8,_-16,p-16,"#7b6a50"),vt(g,"JAZAYEL GIFTING   |   CONSTRUCTION CALENDAR 2027",_*.36,p-20,6,"#c9a24e",{latin:!0,ls:1.2})},3)));Oa(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=(g,_,p)=>{g.rotation.x=Math.PI;let m=new je().setFromObject(g);g.position.set(_,-.1-m.max.y+g.position.y,p),h.add(g)},d=Rt(D(Ht(230,3,160,1,ct("#f7f3ea")),0,1.5,0),D(kt(226,156,At(226,156,Tl,5)),0,3.1,0,-Math.PI/2));for(let g=0;g<24;g++)d.add(D(new Ct(new Dn(3,.5,6,14),Yn()),-110+g*9.5,3,-82,0,Math.PI/2));return f(d,-60,10),f(Am(),130,-40),f(Rm(),130,85),c.add(h),c.position.y=170,l?du(c,Li(0,170,-160),Li(1,0,0),hn.degToRad(-100)):c},o=()=>{let l=new Yt;l.add(se(bm(),-80,110,-55),D(Ht(150,90,150,2,ct(Da,{roughness:.8})),120,57,-70),se(Sm(),120,102,-70));let c=new Yt,h=ct(ym,{roughness:.75});return c.add(D(Bt(250,6,140,ct(Da)),0,3,0),D(Bt(6,70,140,h),-122,35,0),D(Bt(6,70,140,h),122,35,0),D(Bt(250,70,6,h),0,35,-67),D(Bt(256,80,10,h),0,40,74)),c.add(D(kt(256,80,At(256,80,(u,f,d)=>{vt(u,"\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0647\u0646\u062F\u0633",f/2,d*.72,11,"#c9a24e")},4,!0)),0,40,79.1),D(Ht(70,14,10,2,Yn()),0,56,82)),c.add(se(wm(),0,6,-30),se(Em(),0,6,22),se(Tm(),0,6,52)),c.position.set(-80,12,120),l.add(c),l.add(D(Ht(150,40,150,2,ct(ym,{roughness:.8})),120,32,95),D(kt(140,140,At(140,140,(u,f,d)=>{zt(u,f/2,28,18,"#c9a24e"),qn(u,["\u0646\u0628\u0646\u064A \u0645\u0639\u0627\u064B...","\u0628\u062B\u0642\u0629 \u0648\u0625\u062A\u0642\u0627\u0646"],f/2,64,12,"#c9a24e"),qn(u,["BUILDING TOGETHER","WITH TRUST & PRECISION"],f/2,104,4,"#c9a24e",1.6,{latin:!0})},4,!0)),120,52.1,95,-Math.PI/2)),l};return{full:()=>Rt(r(!1),o(),a(!0)),box:()=>Rt(r(!0),a(!1)),cal:Sb,notes:Am,tabs:Rm,nb:bm,clock:Sm,ruler:Em,pen:Tm,card:wm}}var Im={al:lb,lv:hb,mb:ub,hl:fb,wt:db,cc:vb,vb:bb,sb:Eb};var He=window.JZ;Hp(He.logo);var mu={},re=(i,t=document)=>t.querySelector(i),_e=(i,t=document)=>[...t.querySelectorAll(i)],rs=i=>String(i).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),Nr=i=>rs(String(i).padStart(2,"0")),Tb=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Wt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Oe=matchMedia("(prefers-reduced-motion: reduce)").matches;try{localStorage.getItem("jz-rm")==="1"&&(Oe=!0)}catch{}var Tn=[{t:"intro"},{t:"menu"}],Rl={},Or={};He.cols.forEach(i=>{Rl[i.id]=Tn.length,Tn.push({t:"col",c:i}),i.kits.forEach((t,e)=>{let n=He.kits[t];Or[t]=Tn.length;let s=["hero","story","parts"];(n.model||n.proc)&&s.push("3d"),s.push("spec"),s.forEach(r=>Tn.push({t:r,c:i,k:n,i:e,steps:s}))})});Tn.push({t:"end"});var gu={hero:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629",story:"\u0627\u0644\u0641\u0643\u0631\u0629",parts:"\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A","3d":"\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F",spec:"\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A"},yu=(()=>{let i=re("#env"),t=i.getContext("2d"),e,n,s="intro",r=[],a=performance.now(),o=null,l=null,c=0,h=Math.min(2,devicePixelRatio||1);function u(){e=innerWidth,n=innerHeight,i.width=e*h,i.height=n*h,t.setTransform(h,0,0,h,0,0),d(),Oe&&g(performance.now())}function f(){let p=document.createElement("canvas"),m=240,v=64;p.width=m,p.height=v;let x=p.getContext("2d");x.fillStyle="#7d1a20",x.fillRect(0,0,m,v);let M=8;for(let E=0;E<m/M;E++)for(let S=0;S<2;S++)(E+S)%2===0&&(x.fillStyle=S?"#151010":"#efe4cf",x.fillRect(E*M,S*M,M,M));x.fillStyle="#efe4cf",x.fillRect(0,20,m,24),x.fillStyle="#151010";for(let E=0;E<m/24;E++){let S=E*24;x.beginPath(),x.moveTo(S,20),x.lineTo(S+12,32),x.lineTo(S+24,20),x.fill(),x.beginPath(),x.moveTo(S,44),x.lineTo(S+12,32),x.lineTo(S+24,44),x.fill()}for(let E=0;E<m/M;E++)for(let S=0;S<2;S++)(E+S)%2&&(x.fillStyle=S?"#efe4cf":"#151010",x.fillRect(E*M,48+S*M,M,M));return p}function d(){r=[];let p=s==="win"?Math.round(e*n/9e3):s==="intro"?70:s==="emp"?14:s==="hos"?5:s==="con"?9:0;for(let m=0;m<p;m++)r.push({x:Math.random()*e,y:Math.random()*n,r:Math.random(),s:Math.random(),p:Math.random()*6.28});s==="her"&&!l&&(l=f())}function g(p){let m=(p-a)/1e3;if(t.clearRect(0,0,e,n),s==="intro"){for(let x of r){let M=(x.y-m*(8+x.s*14))%n,E=M<0?M+n:M;t.fillStyle=`rgba(200,170,255,${.08+x.r*.25})`,t.beginPath(),t.arc(x.x+Math.sin(m*.4+x.p)*20,E,.6+x.r*1.8,0,7),t.fill()}let v=t.createRadialGradient(e*.5,n*.45,0,e*.5,n*.45,Math.max(e,n)*.6);v.addColorStop(0,"rgba(138,85,214,.22)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n)}if(s==="her"){let v=m*14%240;t.save(),t.globalAlpha=.16;for(let[M,E]of[[n*.06,1],[n*.86,-1]]){t.save(),t.translate(E>0?-v:v-240,M);let S=t.createPattern(l,"repeat");t.fillStyle=S,t.fillRect(0,0,e+480,64),t.restore()}t.restore();let x=t.createRadialGradient(e*.3,n*.35,0,e*.3,n*.35,e*.75);x.addColorStop(0,"rgba(232,160,80,.20)"),x.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=x,t.fillRect(0,0,e,n)}if(s==="win"){let v=t.createRadialGradient(e*.7,n*.2,0,e*.7,n*.2,e*.8);v.addColorStop(0,"rgba(255,220,170,.12)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n);for(let x of r){let M=18+x.s*40,E=(x.y+m*M)%(n+20)-10;t.fillStyle=`rgba(255,255,255,${.35+x.r*.5})`,t.beginPath(),t.arc((x.x+Math.sin(m*.6+x.p)*24+e)%e,E,.8+x.r*2.6,0,7),t.fill()}}if(s==="hos"){let v=["rgba(236,184,190,.55)","rgba(169,195,222,.55)","rgba(232,207,166,.45)","rgba(200,220,210,.45)","rgba(236,184,190,.35)"];r.forEach((x,M)=>{let E=e*(.15+.7*((Math.sin(m*.07+x.p)+1)/2)),S=n*(.15+.7*((Math.cos(m*.05+x.p*2)+1)/2)),T=Math.max(e,n)*(.25+x.r*.2),I=t.createRadialGradient(E,S,0,E,S,T);I.addColorStop(0,v[M%5]),I.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=I,t.fillRect(0,0,e,n)})}if(s==="con"){t.strokeStyle="rgba(120,160,210,.10)",t.lineWidth=1;let v=24;for(let x=m*4%v;x<e;x+=v)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();for(let x=0;x<n;x+=v)t.beginPath(),t.moveTo(0,x),t.lineTo(e,x),t.stroke();t.strokeStyle="rgba(120,160,210,.2)";for(let x=m*4%(v*5);x<e;x+=v*5)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();t.strokeStyle="rgba(214,170,96,.5)",t.lineWidth=1.2,r.forEach((x,M)=>{let E=9+x.s*6,S=(m+x.p*3)%E/E,T=Math.min(1,S*1.6),I=Math.round((x.y/n*.8+.1)*n/v)*v,y=e*x.r*.6;if(t.globalAlpha=S>.8?(1-S)*5:1,t.beginPath(),M%2)t.moveTo(y,I),t.lineTo(y+e*.4*T,I);else{let A=Math.round(x.x/v)*v;t.moveTo(A,n*.1),t.lineTo(A,n*.1+n*.5*T)}t.stroke(),t.fillStyle="rgba(214,170,96,.8)",M%2&&t.fillRect(y+e*.4*T-2,I-6,1,12),t.globalAlpha=1})}if(s==="emp"){r.forEach((v,x)=>{let M=90+v.r*160,E=22+v.s*20,S=(v.x+m*(10+v.s*18))%(e+M*2)-M,T=v.y;t.save(),t.translate(S,T),t.fillStyle=`rgba(160,110,240,${.05+v.r*.08})`,t.beginPath(),x%2?(t.moveTo(0,E*.3),t.lineTo(M,0),t.lineTo(M,E*.62),t.lineTo(0,E)):(t.moveTo(0,0),t.lineTo(M,E*.3),t.lineTo(M,E),t.lineTo(0,E*.62)),t.fill(),t.restore()}),t.strokeStyle="rgba(180,139,232,.12)",t.lineWidth=1;for(let v=0;v<3;v++){t.save(),t.translate(e*(.2+v*.3),n*(.3+v*.2)),t.rotate(m*.05*(v%2?1:-1));let x=120+v*60;t.strokeRect(-x/2,-x/2,x,x),t.restore()}}if(s==="cal"){let v=e*.22,x=n*.55;t.strokeStyle="rgba(201,204,210,.12)",t.lineWidth=1;for(let E=0;E<3;E++){let S=Math.min(e,n)*(.28+E*.09);t.save(),t.translate(v,x),t.rotate(m*.04*(E%2?-1:1)),t.beginPath(),t.arc(0,0,S,0,6.29),t.stroke();let T=[7,12,31][E];for(let I=0;I<T;I++){let y=I/T*6.283;t.beginPath(),t.moveTo(Math.cos(y)*S,Math.sin(y)*S),t.lineTo(Math.cos(y)*(S-8),Math.sin(y)*(S-8)),t.stroke()}t.restore()}let M=t.createRadialGradient(v,x,0,v,x,e*.6);M.addColorStop(0,"rgba(138,85,214,.14)"),M.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=M,t.fillRect(0,0,e,n)}o&&(t.fillStyle=o,t.fillRect(0,0,e,n))}function _(p){g(p),c=Oe?0:requestAnimationFrame(_)}return addEventListener("resize",u),{set(p){p!==s&&(s=p,d(),Oe&&g(performance.now()))},start(){u(),cancelAnimationFrame(c),_(performance.now())},reduce(){cancelAnimationFrame(c),Oe?g(performance.now()):_(performance.now())}}})(),Lm={intro:"#120a22",menu:"#120a22",her:"#1b120c",win:"#141a2c",hos:"#f4f0ea",con:"#10161e",emp:"#160c2a",cal:"#17121f"};function wb(i,t){let e=parseInt(i.slice(1),16),n=s=>Math.round(s*t);return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`}var _u={};function xu(i){if(_u[i])return _u[i];let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=7,r=()=>(s=s*16807%2147483647)/2147483647,a=i.endsWith("B");if(i.replace("B","")==="leather"){n.fillStyle=a?"#808080":"#f4f1ee",n.fillRect(0,0,t,t);for(let c=0;c<5200;c++){let h=r()*t,u=r()*t,f=2.5+r()*5.5,d=a?150+r()*70:225+r()*30;for(let[g,_]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]])n.fillStyle=`rgb(${d},${d},${d})`,n.beginPath(),n.ellipse(h+g,u+_,f,f*(.7+r()*.4),r()*3,0,6.29),n.fill()}if(a){n.strokeStyle="rgba(40,40,40,.35)",n.lineWidth=.8;for(let c=0;c<140;c++){n.beginPath();let h=r()*t,u=r()*t;n.moveTo(h,u);for(let f=0;f<6;f++)h+=(r()-.5)*26,u+=(r()-.5)*26,n.lineTo(h,u);n.stroke()}}}else{n.fillStyle=a?"#808080":"#f1ece6",n.fillRect(0,0,t,t);for(let c=0;c<t;c++){let h=Math.sin(c*.09)*6+Math.sin(c*.021)*18;for(let u=0;u<t;u+=2){let f=Math.sin((u+h)*.23)*.5+.5,d=a?110+f*60:220+f*30;n.fillStyle=`rgb(${d},${d*.97},${d*.93})`,n.fillRect(u,c,2,1)}}}let l=new Ps(e);return l.wrapS=l.wrapT=ca,l.anisotropy=4,a||(l.colorSpace=Ie),_u[i]=l}var ss=(()=>{let i=null,t,e,n,s,r=null,a=null,o=100,l=-.6,c=.4,h=1,u=!0,f=null,d=0,g=!1,_=[],p=null,m=[],v=0,x=null,M=new Map,E={};window.JZM=(O,et)=>{(E[O]||[]).forEach(B=>B(et)),E[O]=null,window.JZMD=window.JZMD||{},window.JZMD[O]=et};function S(O){return window.JZMD&&window.JZMD[O]?Promise.resolve(window.JZMD[O]):new Promise(et=>{if(E[O]){E[O].push(et);return}E[O]=[et];let B=document.createElement("script");B.src=`assets/models/${O}.js`,document.head.appendChild(B)})}async function T(O){if(M.has(O))return M.get(O);if(O.startsWith("p:")){let[,it,Mt]=O.split(":");mu[it]=mu[it]||Im[it]();let C=mu[it][Mt](),Y=new Yt;Y.add(C);let K=new je().setFromObject(Y),rt=K.getCenter(new P);return C.position.x-=rt.x,C.position.z-=rt.z,C.position.y-=K.min.y,M.set(O,Y),Y}let et=He.man[O],B=await S(O),$=Uint8Array.from(atob(B),it=>it.charCodeAt(0)),X=await new Response(new Blob([$]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ut=new Yt;for(let it of et.g){let Mt=new Int16Array(X,it.o,it.v*3),C=new Float32Array(it.v*3);for(let ft=0;ft<C.length;ft++)C[ft]=(Mt[ft]+32500)*et.s+et.lo[ft%3];let Y=new Qe;Y.setAttribute("position",new Ye(C,3)),Y.setIndex(new Ye(it.w?new Uint32Array(X,it.io,it.i):new Uint16Array(X,it.io,it.i),1));let K=["wood","leather"].includes(it.k),rt=/^#(c9a2|c9a7|cfa8|d8b2|b9bc|c9cc|cfd0|c9cd|d4d7|b08d|c9a6)/.test(it.c);if(K){let ft=new Float32Array(it.v*2),w=it.k==="wood"?1/120:1/34;for(let b=0;b<it.v;b++)ft[b*2]=C[b*3]*w,ft[b*2+1]=(C[b*3+1]+C[b*3+2]*.6)*w;Y.setAttribute("uv",new Ye(ft,2))}Y=it.cr?kp(Y,Math.PI/5):(Y.computeVertexNormals(),Y);let tt=it.k==="clear"?new wr({color:new qt(it.c),roughness:.06,metalness:0,transparent:!0,opacity:.32,clearcoat:1,depthWrite:!1,side:In}):K?new Wn({color:new qt(it.c),roughness:it.k==="wood"?.7:.62,metalness:0,side:In,map:xu(it.k),bumpMap:xu(it.k+"B"),bumpScale:it.k==="wood"?1.2:2.2,roughnessMap:xu(it.k+"B")}):new Wn({color:new qt(it.c),roughness:rt?.3:.5,metalness:rt?.8:0,side:In}),Et=new Ct(Y,tt);it.k==="clear"&&(Et.renderOrder=2),ut.add(Et)}ut.rotation.x=-Math.PI/2;let ht=new Yt;ht.add(ut);let bt=new je().setFromObject(ht),Tt=bt.getCenter(new P);if(ut.position.x-=Tt.x,ut.position.z-=Tt.z,ut.position.y-=bt.min.y,M.set(O,ht),M.size>24){let[it,Mt]=M.entries().next().value;Mt!==a&&!(x&&x.children.includes(Mt))&&(M.delete(it),Mt.traverse(C=>{C.geometry&&C.geometry.dispose(),C.material&&C.material.dispose()}))}return ht}function I(){i=new ga({antialias:!0,alpha:!0,powerPreference:"high-performance"}),i.outputColorSpace=Ie,i.toneMapping=Jh,i.toneMappingExposure=1.05,t=new Er;let O=new Sr(i);t.environment=O.fromScene(new gl,.04).texture;let et=new hl(16777215,1.5);et.position.set(.6,1,.8),t.add(et,new ol(16777215,13616864,.5)),e=new ln(30,1,1,6e4),n=new Yt,s=new Yt,s.add(n),t.add(s);let B=document.createElement("canvas");B.width=B.height=128;let $=B.getContext("2d"),X=$.createRadialGradient(64,64,2,64,64,64);X.addColorStop(0,"rgba(0,0,0,.42)"),X.addColorStop(1,"rgba(0,0,0,0)"),$.fillStyle=X,$.fillRect(0,0,128,128);let ut=new Ct(new En(1,1),new Ln({map:new Ps(B),transparent:!0,depthWrite:!1}));ut.rotation.x=-Math.PI/2,ut.name="shadow",n.add(ut)}function y(O,et){if(p&&(n.remove(p),p.geometry.dispose(),p=null),_=[],!et)return;let B=O.getSize(new P),$=Math.max(B.x,B.y,B.z)*.07,X=$*.35,ut=[],ht=(Y,K)=>ut.push(...Y,...K),bt=[[O.min.x,O.min.y,O.max.z+$],[O.max.x,O.min.y,O.max.z+$]],Tt=[[O.max.x+$,O.min.y,O.min.z],[O.max.x+$,O.min.y,O.max.z]],it=[[O.min.x-$,O.min.y,O.max.z],[O.min.x-$,O.max.y,O.max.z]];ht(...bt),ht(...Tt),ht(...it);for(let Y of bt)ht([Y[0],Y[1],Y[2]-X],[Y[0],Y[1],Y[2]+X]);for(let Y of Tt)ht([Y[0]-X,Y[1],Y[2]],[Y[0]+X,Y[1],Y[2]]);for(let Y of it)ht([Y[0]-X,Y[1],Y[2]],[Y[0]+X,Y[1],Y[2]]);let Mt=new Qe;Mt.setAttribute("position",new ue(ut,3)),p=new Ko(Mt,new _a({color:14266986,transparent:!0,depthTest:!1})),p.renderOrder=9,n.add(p);let C=Y=>new P((Y[0][0]+Y[1][0])/2,(Y[0][1]+Y[1][1])/2,(Y[0][2]+Y[1][2])/2);_=[[C(bt),B.x],[C(Tt),B.z],[C(it),B.y]]}async function A(O,et,B={}){i||I();let $=++v;N(O),O.classList.add("loading");let X;if(et.length===1)X=await T(et[0]);else{let Mt=await Promise.all(et.map(T));X=new Yt;let C=0,Y=40,K=[];Mt.forEach((rt,tt)=>{let Et=rt.clone(),ft=new je().setFromObject(Et),w=ft.max.x-ft.min.x;Et.position.x=-(C+w/2),C+=w+Y,Et.userData.i=tt,X.add(Et),K.push(Et)}),X.children.forEach(rt=>rt.position.x+=(C-Y)/2),X.userData.items=K}if($!==v)return;O.classList.remove("loading");let ut=a;a=X,x=et.length>1?X:null,a.scale.setScalar(1);let ht=new je().setFromObject(a);n.add(a);let bt=ht.getSize(new P);o=ht.getBoundingSphere(new Qi).radius,s.position.y=-bt.y/2,n.getObjectByName("shadow").scale.set(Math.max(bt.x,bt.z)*1.5,Math.max(bt.x,bt.z)*1.5,1),y(ht,et.length===1),x?(l=0,c=.32):B.keepYaw||(l=-.55,c=.4),m=x?x.userData.items.map((Mt,C)=>{let Y=new je().setFromObject(Mt);return new P((Y.min.x+Y.max.x)/2,Y.max.y,(Y.min.z+Y.max.z)/2)}):[];let it=O.querySelector(".pins");return it.innerHTML=m.map((Mt,C)=>`<button data-pin="${C}"><b>${Nr(C+1)}</b><span>${Wt(B.names?B.names[C]:"")}</span></button>`).join(""),ut&&ut!==a&&Ke.to(ut.scale,{x:.001,y:.001,z:.001,duration:Oe?.01:.45,ease:"power2.in",onComplete:()=>n.remove(ut)}),a.scale.setScalar(.001),Ke.to(a.scale,{x:1,y:1,z:1,duration:Oe?.01:.9,delay:ut?.25:0,ease:"expo.out"}),Ke.fromTo(O.querySelectorAll(".dim"),{opacity:0},{opacity:1,delay:.9,duration:.4}),bt}function N(O){r!==O&&(r=O,O.querySelector(".cv").appendChild(i.domElement),V(),Q(O),F())}function V(){if(!r)return;let O=r.querySelector(".cv"),et=O.clientWidth,B=O.clientHeight;et&&(i.setPixelRatio(Math.min(2,devicePixelRatio||1)),i.setSize(et,B,!1),i.domElement.style.cssText="width:100%;height:100%;display:block",e.aspect=et/B,e.updateProjectionMatrix())}addEventListener("resize",()=>V());let J=new P;function L(O){if(!g)return;requestAnimationFrame(L);let et=Math.min(.05,(O-d)/1e3||0);if(d=O,!r||!a||!r.isConnected)return;u&&!f&&!x&&(l+=et*(Oe?0:.42)),x&&u&&!f&&(l=Math.sin(O/4e3)*.35),n.rotation.y=l;let B=o/Math.sin(hn.degToRad(15))*(x?.78:.95)*h*(e.aspect<1.1?1.3:1);e.position.set(0,Math.sin(c)*B,Math.cos(c)*B),e.lookAt(0,0,0),i.render(t,e);let $=i.domElement.clientWidth,X=i.domElement.clientHeight,ut=r.querySelectorAll(".dim");_.forEach(([Tt,it],Mt)=>{J.copy(Tt).applyMatrix4(n.matrixWorld).project(e);let C=ut[Mt];C&&(C.style.transform=`translate(${(J.x*.5+.5)*$}px,${(-J.y*.5+.5)*X}px) translate(-50%,-50%)`,C.textContent=rs(Math.round(it))+" \u0645\u0645")});for(let Tt=_.length;Tt<ut.length;Tt++)ut[Tt].style.transform="translate(-999px,0)";let ht=r.querySelectorAll(".pins button");m.forEach((Tt,it)=>{J.copy(Tt).applyMatrix4(n.matrixWorld).project(e);let Mt=ht[it];Mt&&(Mt.style.transform=`translate(${(J.x*.5+.5)*$}px,${(-J.y*.5+.5)*X}px) translate(-50%,-120%)`)});let bt=r.querySelector(".deg");bt&&(bt.textContent=rs(Math.round((l*180/Math.PI%360+360)%360))+"\xB0")}function F(){g||(g=!0,d=performance.now(),requestAnimationFrame(L))}let k=new Map,Z=new WeakSet;function Q(O){if(Z.has(O))return;Z.add(O);let et=O.querySelector(".cv"),B=0;et.addEventListener("pointerdown",X=>{et.setPointerCapture(X.pointerId),k.set(X.pointerId,[X.clientX,X.clientY]),f={x:X.clientX,y:X.clientY},B=0}),et.addEventListener("pointermove",X=>{if(k.has(X.pointerId)){if(k.size===2){let[ut,ht]=[...k.values()],bt=Math.hypot(ut[0]-ht[0],ut[1]-ht[1]);k.set(X.pointerId,[X.clientX,X.clientY]);let[Tt,it]=[...k.values()],Mt=Math.hypot(Tt[0]-it[0],Tt[1]-it[1]);h=hn.clamp(h*bt/Mt,.35,2.4);return}k.set(X.pointerId,[X.clientX,X.clientY]),f&&(B+=Math.abs(X.clientX-f.x)+Math.abs(X.clientY-f.y),l+=(X.clientX-f.x)*.009,c=hn.clamp(c+(X.clientY-f.y)*.006,-.3,1.45),f.x=X.clientX,f.y=X.clientY)}});let $=X=>{k.delete(X.pointerId),k.size||(B<6&&x&&nt(X,et),f=null)};et.addEventListener("pointerup",$),et.addEventListener("pointercancel",$),et.addEventListener("wheel",X=>{X.preventDefault(),h=hn.clamp(h*(1+Math.sign(X.deltaY)*.08),.35,2.4)},{passive:!1})}let j=new ul;function nt(O,et){let B=et.getBoundingClientRect();j.setFromCamera({x:(O.clientX-B.left)/B.width*2-1,y:-(O.clientY-B.top)/B.height*2+1},e);let $=j.intersectObjects(x.children,!0)[0];if(!$)return;let X=$.object;for(;X&&X.userData.i===void 0;)X=X.parent;X&&r.dispatchEvent(new CustomEvent("pick",{detail:X.userData.i}))}return{show:A,toggle:()=>u=!u,zoomBy:O=>h=hn.clamp(h*O,.35,2.4),reset:()=>{h=1,c=x?.32:.4,l=x?0:-.55,u=!0},resize:V}})(),si=(i,t="",e="")=>`<img src="${i}" class="${t}" alt="${Wt(e)}" loading="lazy" decoding="async">`,Ba=(i,t="w")=>i.split(" ").map(e=>`<span class="${t}"><i>${Wt(e)}</i></span>`).join(" ");function Ab(i){return`${Nr(i.i+1)} / ${Nr(i.c.kits.length)}`}var Rb={intro(){return`<section class="sc intro"><div class="sils">${He.silhouettes.map((t,e)=>`<img class="sil s${e}" src="${t}" alt="">`).join("")}</div><div class="halo"></div>
      <div class="ic"><div class="logo">${He.logoSvg}</div><div class="rule"></div>
      <h1>${Ba("\u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0624\u0633\u0633\u064A\u0629")}</h1><p class="en">CORPORATE GIFTS COLLECTION \xB7 2027</p>
      <p class="lead">\u0628\u0627\u0642\u0627\u062A \u062A\u0631\u062D\u064A\u0628\u064A\u0629 \u0648\u062A\u0642\u0627\u0648\u064A\u0645 \u0645\u0643\u062A\u0628\u064A\u0629 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645.. ${rs(He.cols.length)} \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0648${rs(Object.keys(He.kits).length)} \u0647\u062F\u064A\u0629\u060C \u0635\u064F\u0645\u0645\u062A \u0644\u062A\u0643\u0648\u0646 \u0623\u0648\u0644 \u0627\u0646\u0637\u0628\u0627\u0639 \u064A\u0628\u0642\u0649.</p>
      <button class="btn pri mag" data-act="next">\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629<span class="arw">\u2190</span></button></div></section>`},menu(){let i=He.cols.map((t,e)=>`<button class="door d-${t.env}" data-go="${Rl[t.id]}"><div class="dimg">${si(t.cover)}</div><div class="dsh"></div>
      <div class="dtx"><span class="dn">${t.n}</span><b>${Wt(t.ar)}</b><em>${Wt(t.en)}</em><small>${rs(t.kits.length)} \u0628\u0627\u0642\u0627\u062A \xB7 ${Wt(t.line)}</small></div></button>`).join("");return`<section class="sc menu"><header class="mh"><span class="kick">\u0627\u0644\u0645\u0639\u0631\u0636</span><h2>${Ba("\u0647\u062F\u0627\u064A\u0627 \u0645\u0624\u0633\u0633\u064A\u0629\u060C \u0644\u0643\u0644 \u0645\u0646\u0627\u0633\u0628\u0629 \u062D\u0643\u0627\u064A\u0629")}</h2>
      <button class="btn ghost mag" data-act="tour">\u062C\u0648\u0644\u0629 \u0643\u0627\u0645\u0644\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629</button></header><div class="doors">${i}</div></section>`},col(i){let t=i.c,e=t.kits.map((n,s)=>{let r=He.kits[n];return`<button class="kc" data-go="${Or[n]}"><div class="kci${r.cut?" cut":""}">${si(r.hero)}</div>
      <span class="kn">${Nr(s+1)}</span><b>${Wt(r.name)}</b><em>${Wt(r.en)}</em></button>`}).join("");return`<section class="sc col e-${t.env}"><div class="cbig">${t.n}</div><div class="ch"><span class="kick">${Wt(t.en)}</span><h2>${Ba(t.ar)}</h2>
      <p class="cl">${Wt(t.line)}</p><p class="cd">${Wt(t.desc)}</p></div><div class="rail">${e}</div></section>`},hero(i){let t=i.k,e=t.pal.map(n=>`<i style="background:${n}"></i>`).join("");return`<section class="sc hero e-${i.c.env}"><div class="hv${t.cut?" cut":""}"><div class="hvi">${si(t.hero,"",t.name)}</div></div>
      <div class="ht"><span class="kick">${Wt(i.c.ar)} \xB7 ${Ab(i)}</span><h2>${Ba(t.name)}</h2><p class="en">${Wt(t.en)}</p>
      <p class="tag">${Wt(t.tag)}</p><div class="sw">${e}</div><button class="btn pri mag" data-act="next">\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0628\u0627\u0642\u0629<span class="arw">\u2190</span></button></div></section>`},story(i){let t=i.k,e;t.pair?e=`<div class="cmp" style="--p:50%"><div class="cb">${si(t.pair[1])}</div><div class="ca">${si(t.pair[0])}</div><div class="hand"><span>\u0627\u0633\u062D\u0628 \u0644\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C</span></div><input type="range" min="0" max="100" value="50" aria-label="\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C"></div>`:e=`<div class="mos m${Math.min(4,t.photos.length)}">${t.photos.slice(0,4).map((s,r)=>`<button class="ph" data-lb="${r}">${si(s.src)}<span>${Wt(s.cap)}</span></button>`).join("")}</div>`;let n=t.photos.length>1||t.pair?`<div class="gal">${t.photos.map((s,r)=>`<button data-lb="${r}">${si(s.src)}</button>`).join("")}</div>`:"";return`<section class="sc story e-${i.c.env}"><div class="sv">${e}${n}</div><div class="st"><span class="kick">\u0627\u0644\u0641\u0643\u0631\u0629</span><h3>${Wt(t.name)}</h3>
      <p class="sp">${Wt(t.story)}</p><div class="tech"><span>\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A</span>${t.tech.map(s=>`<i>${Wt(s)}</i>`).join("")}</div>
      <div class="box"><span>\u0627\u0644\u062A\u063A\u0644\u064A\u0641</span>${Wt(t.box)}</div>${Lb(t)}</div></section>`},parts(i){let t=i.k,e=t.items.map((s,r)=>`<button class="pc${s.part?"":" np"}" ${t.model||t.proc?`data-item="${r}"`:""}>${s.part?`<div class="pi">${si(s.part)}</div>`:""}
      <span class="pn">${Nr(r+1)}</span><b>${Wt(s.name)}</b><small>${Wt(s.mat||"")}</small>${s.dim?`<em>${s.dim}</em>`:""}</button>`).join(""),n=t.model?"":`<div class="pside">${si((t.photos[1]||t.photos[0]).src)}</div>`;return`<section class="sc parts e-${i.c.env}${t.model?"":" noimg"}"><header><span class="kick">\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A</span><h3>${rs(t.items.length)} \u0642\u0637\u0639 \u0641\u064A ${Wt(t.name)}</h3>
      ${t.model?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641\u0647\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0628\u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627.</p>":t.proc?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641 \u0645\u062C\u0633\u0651\u0645\u0647\u0627 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u064A.</p>":""}</header>${n}<div class="pg">${e}</div></section>`},"3d"(i){let t=i.k,e=t.modes?[...t.modes,["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]]:[["full","\u0645\u0641\u062A\u0648\u062D\u0629"],["box","\u0645\u0642\u0641\u0648\u0644\u0629"],["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]],n=t.items.map((s,r)=>`<button class="chip" data-i="${r}">${Wt(s.name)}</button>`).join("");return`<section class="sc s3d e-${i.c.env}"><div class="vw"><div class="cv"></div><div class="pins"></div><div class="dim"></div><div class="dim"></div><div class="dim"></div>
      <div class="vt"><b class="deg">\u0660\xB0</b><span>${Wt(t.name)}</span></div><div class="ld"><i></i></div>
      <div class="vz"><button data-z="0.85" aria-label="\u062A\u0642\u0631\u064A\u0628">+</button><button data-z="1.18" aria-label="\u062A\u0628\u0639\u064A\u062F">\u2212</button><button data-act="spin" aria-label="\u0627\u0644\u062F\u0648\u0631\u0627\u0646">\u27F2</button><button data-act="reset">\u0636\u0628\u0637</button></div>
      <div class="hint">\u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \xB7 \u0642\u0631\u0651\u0628 \u0628\u0625\u0635\u0628\u0639\u064A\u0646 \u0623\u0648 \u0628\u0627\u0644\u0639\u062C\u0644\u0629</div></div>
      <aside class="vp"><span class="kick">\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \xB7 \u0663\u0666\u0660\xB0</span><h3>${Wt(t.name)}</h3>${t.proc?'<p class="est">\u0645\u062C\u0633\u0651\u0645 \u062A\u0642\u062F\u064A\u0631\u064A \u0645\u0628\u0646\u064A \u0645\u0646 \u0627\u0644\u0635\u0648\u0631 \u2014 \u0627\u0644\u0623\u0634\u0643\u0627\u0644 \u0648\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0647\u0648 \u0635\u0648\u0631 \u0627\u0644\u0628\u0627\u0642\u0629.</p>':""}
      <div class="modes">${e.map(([s,r],a)=>`<button class="md${a?"":" on"}" data-mode="${s}">${r}</button>`).join("")}</div>
      <div class="chips">${n}</div>
      <div class="info"><span class="in"></span><b class="iname"></b><p class="imat"></p><div class="dims"><div><b>\u2014</b><span>\u0627\u0644\u0639\u0631\u0636</span></div><div><b>\u2014</b><span>\u0627\u0644\u0639\u0645\u0642</span></div><div><b>\u2014</b><span>\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639</span></div></div></div></aside></section>`},spec(i){let t=i.k,e=[];e.push(["\u0627\u0644\u062A\u063A\u0644\u064A\u0641",Wt(t.box)]),t.boxDim&&e.push(["\u0645\u0642\u0627\u0633 \u0627\u0644\u062A\u063A\u0644\u064A\u0641",t.boxDim]),e.push(["\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A",t.items.map(s=>Wt(s.name)).join("\u060C ")]),e.push(["\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628",t.tech.map(Wt).join("\u060C ")]),(t.rows||[]).forEach(s=>e.push([Wt(s[0]),Wt(s[1])])),t.rev&&t.rev.length&&e.push(["\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629",t.rev.map(Wt).join("\u060C ")]),e.push(["\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062E\u0635\u064A\u0635",Wt(He.custom)]);let n=t.model?`<table class="dt"><thead><tr><th>\u0627\u0644\u0642\u0637\u0639\u0629</th><th>\u0627\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628</th><th>\u0627\u0644\u0645\u0642\u0627\u0633 (\u0645\u0645)</th></tr></thead><tbody>${t.items.map(s=>`<tr><td>${Wt(s.name)}</td><td>${Wt(s.mat||"\u2014")}</td><td class="n">${s.dim||"\u2014"}</td></tr>`).join("")}</tbody></table>`:"";return`<section class="sc spec e-${i.c.env}"><div class="spv${t.cut?" cut":""}">${si(t.hero)}</div><div class="spt"><span class="kick">\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A</span><h3>${Wt(t.name)}</h3>
      <dl>${e.map(([s,r])=>`<div><dt>${s}</dt><dd>${r}</dd></div>`).join("")}</dl>${n}
      <div class="nx">${Cb(i)}</div></div></section>`},end(){return`<section class="sc end"><div class="logo">${He.logoSvg}</div><h2>${Ba("\u0646\u0635\u0646\u0639 \u0627\u0644\u0627\u0646\u0637\u0628\u0627\u0639 \u0627\u0644\u0623\u0648\u0644")}</h2><p>\u0643\u0644 \u0628\u0627\u0642\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645: ${Wt(He.custom)}.</p>
      <div class="eb"><button class="btn pri mag" data-go="1">\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A</button><button class="btn ghost mag" data-go="0">\u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629</button></div></section>`}};function Cb(i){let t=i.c.kits.indexOf(i.k.id),e=i.c.kits[t+1];if(e)return`<button class="btn pri mag" data-go="${Or[e]}">\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Wt(He.kits[e].name)}<span class="arw">\u2190</span></button>`;let n=He.cols.indexOf(i.c),s=He.cols[n+1];return s?`<button class="btn pri mag" data-go="${Rl[s.id]}">\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Wt(s.ar)}<span class="arw">\u2190</span></button>`:`<button class="btn pri mag" data-go="${Tn.length-1}">\u0627\u0644\u062E\u062A\u0627\u0645</button>`}function Pb(i,t,e){let n=Oe?.01:1,s=Ke.timeline({defaults:{ease:"expo.out",duration:1.1*n}}),r=_e(".w i",i);if(t.t==="intro"){let a=_e(".logo path",i);a.forEach(o=>{let l=o.getTotalLength?o.getTotalLength():400;o.style.strokeDasharray=l,o.style.strokeDashoffset=l}),s.to(a,{strokeDashoffset:0,duration:2.2*n,ease:"power2.inOut",stagger:.02*n}).to(a,{fillOpacity:1,duration:1*n},"-=.6").fromTo(re(".rule",i),{scaleX:0},{scaleX:1,duration:1*n},"-=.6").from(r,{yPercent:110,stagger:.08*n},"-=.5").from(_e(".en,.lead,.btn",i),{y:24,opacity:0,stagger:.1*n},"-=.8").from(_e(".sil",i),{opacity:0,scale:.85,stagger:.08*n,duration:1.6*n},0)}else t.t==="menu"?s.from(_e(".kick",i),{opacity:0,y:10}).from(r,{yPercent:110,stagger:.06*n},"<").from(_e(".door",i),{yPercent:14,opacity:0,stagger:.09*n,duration:1.3*n},"-=.9").from(_e(".mh .btn",i),{opacity:0},"-=.6"):t.t==="col"?s.from(re(".cbig",i),{opacity:0,x:80,duration:1.6*n}).from(r,{yPercent:110,stagger:.08*n},"<.1").from(_e(".kick,.cl,.cd",i),{opacity:0,y:20,stagger:.08*n},"<.2").from(_e(".kc",i),{opacity:0,y:60,rotateX:8,stagger:.07*n},"<.2"):t.t==="hero"?s.fromTo(re(".hvi",i),{clipPath:"inset(0 0 0 100%)",scale:1.15},{clipPath:"inset(0 0 0 0%)",scale:1,duration:1.6*n,ease:"expo.inOut"}).from(r,{yPercent:110,stagger:.07*n},"-=.8").from(_e(".kick,.en,.tag,.sw i,.btn",i),{opacity:0,y:18,stagger:.06*n},"-=.8"):t.t==="story"?s.from(re(".sv",i),{opacity:0,x:-50,duration:1.3*n}).from(_e(".st > *",i),{opacity:0,y:24,stagger:.08*n},"<.15").from(_e(".tech i",i),{opacity:0,scale:.9,stagger:.05*n},"-=.6"):t.t==="parts"?s.from(_e("header > *",i),{opacity:0,y:20,stagger:.08*n}).from(_e(".pc",i),{opacity:0,y:40,scale:.96,stagger:.06*n},"<.2").from(_e(".pside",i),{opacity:0,x:-40},"<"):t.t==="3d"?s.from(re(".vw",i),{opacity:0,scale:.97,duration:1.2*n}).from(_e(".vp > *",i),{opacity:0,y:20,stagger:.06*n},"<.2"):t.t==="spec"?s.from(re(".spv",i),{opacity:0,y:40}).from(_e(".spt > *, dl > div, .dt tr",i),{opacity:0,y:14,stagger:.035*n},"<.1"):t.t==="end"&&(_e(".logo path",i).forEach(o=>o.style.fillOpacity=1),s.from(re(".logo",i),{opacity:0,scale:.9}).from(r,{yPercent:110,stagger:.08*n},"<.2").from(_e("p,.btn",i),{opacity:0,y:20,stagger:.1*n},"<.3"));Ib(i,t)}function Ib(i,t){let e=_e(".hvi img,.sil,.spv img,.kci img",i);e.length&&!Oe&&i.addEventListener("pointermove",s=>{let r=s.clientX/innerWidth-.5,a=s.clientY/innerHeight-.5;e.forEach((o,l)=>Ke.to(o,{x:r*(o.classList.contains("sil")?40+l*6:18),y:a*(o.classList.contains("sil")?30:12),duration:1.2,ease:"power2.out"}))});let n=re(".cmp",i);if(n){let s=re("input",n),r=a=>n.style.setProperty("--p",a+"%");s.addEventListener("input",()=>r(s.value)),Oe||Ke.fromTo(s,{value:92},{value:50,duration:2.2,delay:.8,ease:"power3.inOut",onUpdate:()=>r(s.value)})}t.t==="3d"&&Db(i,t)}function Lb(i){return!i.rev||!i.rev.length?"":`<div class="rev"><span>\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629</span><ul>${i.rev.map(t=>`<li>${Wt(t)}</li>`).join("")}</ul>${i.old?"<small>\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0645\u0646 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629\u061B \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0638\u0627\u0647\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0648\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A.</small>":""}</div>`}function Db(i,t){let e=t.k,n=re(".vw",i),s=(l,c,h)=>{re(".iname",i).textContent=l,re(".imat",i).textContent=c||"",re(".in",i).textContent=h,Ke.fromTo(_e(".info > *",i),{opacity:0,y:10},{opacity:1,y:0,stagger:.05,duration:.5})},r=l=>_e(".dims b",i).forEach((c,h)=>{let u=l?Math.round([l.x,l.z,l.y][h]):null;if(u==null){c.textContent="\u2014";return}let f={v:0};Ke.to(f,{v:u,duration:.8,ease:"power2.out",onUpdate:()=>c.textContent=rs(Math.round(f.v))})}),a=async l=>{_e(".md",i).forEach(h=>h.classList.toggle("on",h.dataset.mode===l)),_e(".chip",i).forEach(h=>h.classList.remove("on"));let c=e.modes&&Object.fromEntries(e.modes);if(c&&l!=="parts"){let h=e.items.find(u=>u.key===(l==="full"?e.full:e.closed));s(c[l],h?h.mat:"","\u0627\u0644\u0646\u0633\u062E\u0629"),r(await ss.show(n,[l==="full"?e.full:e.closed]));return}l==="full"&&(s("\u0627\u0644\u0628\u0627\u0642\u0629 \u0645\u0641\u062A\u0648\u062D\u0629","\u0643\u0644 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u0623\u0645\u0627\u0643\u0646\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u063A\u0644\u064A\u0641","\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0643\u0627\u0645\u0644"),r(await ss.show(n,[e.full]))),l==="box"&&(s("\u0627\u0644\u062A\u063A\u0644\u064A\u0641 \u0645\u0642\u0641\u0648\u0644",e.box,"\u0627\u0644\u062A\u063A\u0644\u064A\u0641"),r(await ss.show(n,[e.closed]))),l==="parts"&&(s("\u0627\u0644\u0642\u0637\u0639 \u0645\u0641\u0643\u0651\u0643\u0629","\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0642\u0637\u0639\u0629 \u0623\u0648 \u0631\u0642\u0645\u0647\u0627 \u0644\u062A\u0639\u0632\u0644\u0647\u0627 \u0648\u062A\u0634\u0648\u0641 \u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627","\u0639\u0631\u0636 \u0645\u0641\u0643\u0651\u0643"),r(null),await ss.show(n,e.items.map(h=>h.key),{names:e.items.map(h=>h.name)}))},o=async l=>{let c=e.items[l];_e(".md",i).forEach(h=>h.classList.remove("on")),_e(".chip",i).forEach((h,u)=>h.classList.toggle("on",u===l)),s(c.name,c.mat,"\u0627\u0644\u0642\u0637\u0639\u0629 "+Nr(l+1)),r(await ss.show(n,[c.key]))};if(i.addEventListener("click",l=>{let c=l.target.closest("[data-mode]");c&&a(c.dataset.mode);let h=l.target.closest(".chip");h&&o(+h.dataset.i);let u=l.target.closest("[data-pin]");u&&o(+u.dataset.pin);let f=l.target.closest("[data-z]");f&&ss.zoomBy(+f.dataset.z),l.target.closest('[data-act="spin"]')&&ss.toggle(),l.target.closest('[data-act="reset"]')&&ss.reset()}),n.addEventListener("pick",l=>o(l.detail)),wl!=null){let l=wl;wl=null,o(l)}else a("full")}var wl=null,Al=re("#scenes"),xn=-1,vu=!1,Bs=null;function Ub(i){let t=i.c?i.c.env:"intro";yu.set(t);let e=Lm[i.t==="menu"?"menu":t]||Lm.intro;t==="win"&&i.k&&(e=wb(i.k.pal[0],.32)),Ke.to(document.body,{backgroundColor:e,duration:Oe?.01:1.2}),document.body.dataset.env=i.t==="menu"?"menu":t}function Nb(i){let t=re("#wipe");return t.className="w-"+i,Oe?Promise.resolve():new Promise(e=>{Ke.timeline({onComplete:e}).set(t,{display:"block"}).fromTo(t,{clipPath:i==="hos"?"circle(0% at 50% 50%)":"inset(0 100% 0 0)"},{clipPath:i==="hos"?"circle(75% at 50% 50%)":"inset(0 0% 0 0)",duration:.7,ease:"power3.inOut"}).add(()=>e()).to(t,{clipPath:i==="hos"?"circle(0% at 50% 50%)":"inset(0 0 0 100%)",duration:.7,ease:"power3.inOut"}).set(t,{display:"none"})})}async function $n(i,t={}){if(i=Math.max(0,Math.min(Tn.length-1,i)),i===xn||vu)return;vu=!0;let e=Tn[i],n=Tn[xn],s=Al.firstElementChild,r=i>xn?1:-1,a=e.c?e.c.env:"intro",o=n?n.c?n.c.env:"intro":null;s&&await new Promise(c=>Ke.to(s,{opacity:0,x:r*60,filter:"blur(6px)",duration:Oe?.01:.45,ease:"power2.in",onComplete:c})),s&&s.remove(),n&&a!==o&&e.t==="col"&&await Nb(a),xn=i,Ub(e);let l=Tb(Rb[e.t](e));Al.appendChild(l),Ke.set(l,{opacity:1}),Pb(l,e,r),Ob(e);try{history.replaceState(null,"","#"+i)}catch{}vu=!1,Bs&&Um()}function Ob(i){re("#prog i").style.width=xn/(Tn.length-1)*100+"%";let t=[i.c?i.c.ar:i.t==="menu"?"\u0627\u0644\u0645\u0639\u0631\u0636":"",i.k?i.k.name:"",i.k?gu[i.t]:""].filter(Boolean);re("#crumb").innerHTML=t.map(Wt).join("<i>\xB7</i>");let e=re("#steps");e.innerHTML=i.k?i.steps.map(n=>`<button class="${n===i.t?"on":""}" data-go="${Or[i.k.id]+i.steps.indexOf(n)}" title="${gu[n]}"><span>${gu[n]}</span></button>`).join(""):"",document.body.classList.toggle("light",!!(i.c&&i.c.env==="hos"))}function Um(){clearTimeout(Bs);let i=Tn[xn];Bs=setTimeout(()=>{xn<Tn.length-1?$n(xn+1):Fs()},i.t==="3d"?14e3:i.t==="intro"?6500:8e3)}function Dm(){Bs=1,re("#auto").classList.add("on"),re("#auto").setAttribute("aria-pressed","true"),Um()}function Fs(){clearTimeout(Bs),Bs=null,re("#auto").classList.remove("on"),re("#auto").setAttribute("aria-pressed","false")}function Fb(i,t){let e=re("#lb"),n=t,s=()=>{re("img",e).src=i.photos[n].src,re("figcaption",e).textContent=i.photos[n].cap,e.classList.remove("zoom")};s(),e.classList.add("open"),Ke.fromTo(re("figure",e),{scale:.94,opacity:0},{scale:1,opacity:1,duration:.5,ease:"expo.out"}),e.onclick=r=>{if(r.target.closest(".lbx")){e.classList.remove("open");return}if(r.target.closest(".lbn")){n=(n+1)%i.photos.length,s();return}if(r.target.closest(".lbp")){n=(n-1+i.photos.length)%i.photos.length,s();return}r.target.tagName==="IMG"?e.classList.toggle("zoom"):r.target===e&&e.classList.remove("open")},e.onpointermove=r=>{if(!e.classList.contains("zoom"))return;let a=re("img",e),o=e.getBoundingClientRect();a.style.transformOrigin=`${r.clientX/o.width*100}% ${r.clientY/o.height*100}%`}}document.addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t){Fs(),$n(+t.dataset.go),re("#toc").classList.remove("open");return}let e=i.target.closest("[data-act]");if(e){let r=e.dataset.act;if(r==="next"&&$n(xn+1),r==="prev"&&$n(xn-1),r==="home"&&(Fs(),$n(1)),r==="toc"&&re("#toc").classList.toggle("open"),r==="tour"&&($n(2),Dm()),r==="auto"&&(Bs?Fs():Dm()),r==="fs"){let a=document.documentElement;document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(a.requestFullscreen||a.webkitRequestFullscreen||(()=>{})).call(a)}if(r==="motion"){Oe=!Oe;try{localStorage.setItem("jz-rm",Oe?"1":"0")}catch{}e.classList.toggle("on",Oe),yu.reduce()}return}let n=i.target.closest("[data-item]");if(n){let r=Tn[xn];wl=+n.dataset.item,$n(Or[r.k.id]+r.steps.indexOf("3d"));return}let s=i.target.closest("[data-lb]");s&&Fb(Tn[xn].k,+s.dataset.lb)});addEventListener("keydown",i=>{if(re("#lb").classList.contains("open")){i.key==="Escape"&&re("#lb").classList.remove("open");return}(i.key==="ArrowLeft"||i.key==="PageDown"||i.key===" ")&&(i.preventDefault(),Fs(),$n(xn+1)),(i.key==="ArrowRight"||i.key==="PageUp")&&(Fs(),$n(xn-1)),i.key==="Home"&&$n(1),i.key==="Escape"&&re("#toc").classList.remove("open")});var Ur=null;Al.addEventListener("pointerdown",i=>{if(i.target.closest(".cv,.cmp,input,.rail,.pg")){Ur=null;return}Ur=[i.clientX,i.clientY]});Al.addEventListener("pointerup",i=>{if(!Ur)return;let t=i.clientX-Ur[0],e=i.clientY-Ur[1];Ur=null,Math.abs(t)>60&&Math.abs(t)>Math.abs(e)*1.4&&(Fs(),$n(xn+(t>0?1:-1)))});document.addEventListener("pointermove",i=>{if(Oe)return;let t=i.target.closest&&i.target.closest(".mag");if(!t)return;let e=t.getBoundingClientRect();Ke.to(t,{x:(i.clientX-e.left-e.width/2)*.25,y:(i.clientY-e.top-e.height/2)*.35,duration:.4,ease:"power3.out"})});document.addEventListener("pointerout",i=>{let t=i.target.closest&&i.target.closest(".mag");t&&!t.contains(i.relatedTarget)&&Ke.to(t,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"})});re("#toc .tl").innerHTML=He.cols.map(i=>`<div class="tc"><button class="tch" data-go="${Rl[i.id]}"><span>${i.n}</span>${Wt(i.ar)}<em>${Wt(i.en)}</em></button>
  ${i.kits.map(t=>`<button class="tk" data-go="${Or[t]}">${si(He.kits[t].thumb)}<span>${Wt(He.kits[t].name)}</span></button>`).join("")}</div>`).join("");document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||(re('[data-act="fs"]').style.display="none");re('[data-act="motion"]').classList.toggle("on",Oe);(async()=>{try{await document.fonts.load("40px AlDonya")}catch{}yu.start();let i=parseInt(location.hash.slice(1));document.body.classList.add("ready"),$n(isNaN(i)?0:i)})();})();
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
