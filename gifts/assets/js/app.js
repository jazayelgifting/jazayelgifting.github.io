(()=>{function gi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Yu(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Sn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ys={duration:.5,overwrite:!1,delay:0},hc,nn,ye,zn=1e8,xe=1/zn,Ql=Math.PI*2,i0=Ql/4,s0=0,$u=Math.sqrt,r0=Math.cos,o0=Math.sin,ke=function(t){return typeof t=="string"},Le=function(t){return typeof t=="function"},xi=function(t){return typeof t=="number"},ca=function(t){return typeof t>"u"},ci=function(t){return typeof t=="object"},bn=function(t){return t!==!1},uc=function(){return typeof window<"u"},ta=function(t){return Le(t)||ke(t)},Zu=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},sn=Array.isArray,tc=/(?:-?\.?\d|\.)+/gi,fc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ms=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ql=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,dc=/[+-]=-?[.\d]+/,Ju=/[^,'"\[\]\s]+/gi,a0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Te,ai,ec,pc,Ln={},sa={},Ku,ju=function(t){return(sa=ps(t,Ln))&&rn},ha=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Kr=function(t,e){return!e&&console.warn(t)},Qu=function(t,e){return t&&(Ln[t]=e)&&sa&&(sa[t]=e)||Ln},jr=function(){return 0},l0={suppressEvents:!0,isStart:!0,kill:!1},ea={suppressEvents:!0,kill:!1},c0={suppressEvents:!0},mc={},Ni=[],nc={},tf,yn={},Yl={},ku=30,na=[],gc="",_c=function(t){var e=t[0],n,s;if(ci(e)||Le(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=na.length;s--&&!na[s].targetTest(e););n=na[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new yc(t[s],n)))||t.splice(s,1);return t},Oi=function(t){return t._gsap||_c(kn(t))[0]._gsap},xc=function(t,e,n){return(n=t[e])&&Le(n)?t[e]():ca(n)&&t.getAttribute&&t.getAttribute(e)||n},dn=function(t,e){return(t=t.split(",")).forEach(e)||t},De=function(t){return Math.round(t*1e5)/1e5||0},Ze=function(t){return Math.round(t*1e7)/1e7||0},gs=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},h0=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},ra=function(){var t=Ni.length,e=Ni.slice(0),n,s;for(nc={},Ni.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},ef=function(t,e,n,s){Ni.length&&!nn&&ra(),t.render(e,n,s||nn&&e<0&&(t._initted||t._startAt)),Ni.length&&!nn&&ra()},nf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Ju).length<2?e:ke(t)?t.trim():t},sf=function(t){return t},Hn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},u0=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},ps=function(t,e){for(var n in e)t[n]=e[n];return t},Hu=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ci(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},oa=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},$r=function(t){var e=t.parent||Te,n=t.keyframes?u0(sn(t.keyframes)):Hn;if(bn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},f0=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},rf=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=t[s],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=o,e.parent=e._dp=t,e},ua=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},Fi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},us=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},d0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ic=function(t,e,n,s){return t._startAt&&(nn?t._startAt.revert(ea):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},p0=function i(t){return!t||t._ts&&i(t.parent)},Gu=function(t){return t._repeat?$s(t._tTime,t=t.duration()+t._rDelay)*t:0},$s=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},aa=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},fa=function(t){return t._end=Ze(t._start+(t._tDur/Math.abs(t._ts||t._rts||xe)||0))},da=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ze(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),fa(t),n._dirty||us(n,t)),t},of=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=aa(t.rawTime(),e),(!e._dur||eo(0,e.totalDuration(),n)-e._tTime>xe)&&e.render(n,!0)),us(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-xe}},li=function(t,e,n,s){return e.parent&&Fi(e),e._start=Ze((xi(n)?n:n||t!==Te?Bn(t,n,e):t._time)+e._delay),e._end=Ze(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),rf(t,e,"_first","_last",t._sort?"_start":0),sc(e)||(t._recent=e),s||of(t,e),t._ts<0&&da(t,t._tTime),t},af=function(t,e){return(Ln.ScrollTrigger||ha("scrollTrigger",e))&&Ln.ScrollTrigger.create(e,t)},lf=function(t,e,n,s,r){if(Sc(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!nn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&tf!==Mn.frame)return Ni.push(t),t._lazy=[r,s],1},m0=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},sc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},g0=function(t,e,n,s){var r=t.ratio,o=e<0||!e&&(!t._start&&m0(t)&&!(!t._initted&&sc(t))||(t._ts<0||t._dp._ts<0)&&!sc(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=eo(0,t._tDur,e),h=$s(l,a),t._yoyo&&h&1&&(o=1-o),h!==$s(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||nn||s||t._zTime===xe||!e&&t._zTime){if(!t._initted&&lf(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?xe:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ic(t,e,n,!0),t._onUpdate&&!n&&In(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&In(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Fi(t,1),!n&&!nn&&(In(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},_0=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},Zs=function(t,e,n,s){var r=t._repeat,o=Ze(e)||0,a=t._tTime/t._tDur;return a&&!s&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ze(o*(r+1)+t._rDelay*r):o,a>0&&!s&&da(t,t._tTime=t._tDur*a),t.parent&&fa(t),n||us(t.parent,t),t},Vu=function(t){return t instanceof Qe?us(t):Zs(t,t._dur)},x0={_start:0,endTime:jr,totalDuration:jr},Bn=function i(t,e,n){var s=t.labels,r=t._recent||x0,o=t.duration()>=zn?r.endTime(!1):t._dur,a,l,c;return ke(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in s||(s[e]=o),s[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(sn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Zr=function(t,e,n){var s=xi(e[1]),r=(s?2:1)+(t<2?0:1),o=e[r],a,l;if(s&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=bn(l.vars.inherit)&&l.parent;o.immediateRender=bn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ne(e[0],o,e[r+1])},Bi=function(t,e){return t||t===0?e(t):e},eo=function(t,e,n){return n<t?t:n>e?e:n},tn=function(t,e){return!ke(t)||!(e=a0.exec(t))?"":e[1]},v0=function(t,e,n){return Bi(n,function(s){return eo(t,e,s)})},rc=[].slice,cf=function(t,e){return t&&ci(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ci(t[0]))&&!t.nodeType&&t!==ai},y0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return ke(s)&&!e||cf(s,1)?(r=n).push.apply(r,kn(s)):n.push(s)})||n},kn=function(t,e,n){return ye&&!e&&ye.selector?ye.selector(t):ke(t)&&!n&&(ec||!Js())?rc.call((e||pc).querySelectorAll(t),0):sn(t)?y0(t,n):cf(t)?rc.call(t,0):t?[t]:[]},oc=function(t){return t=kn(t)[0]||Kr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return kn(e,n.querySelectorAll?n:n===t?Kr("Invalid scope")||pc.createElement("div"):t)}},hf=function(t){return t.sort(function(){return .5-Math.random()})},uf=function(t){if(Le(t))return t;var e=ci(t)?t:{each:t},n=fs(e.ease),s=e.from||0,r=parseFloat(e.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=e.axis,h=s,u=s;return ke(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!a&&l&&(h=s[0],u=s[1]),function(f,d,g){var _=(g||e).length,p=o[_],m,v,x,y,S,b,w,I,M;if(!p){if(M=e.grid==="auto"?0:(e.grid||[1,zn])[1],!M){for(w=-zn;w<(w=g[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(p=o[_]=[],m=l?Math.min(M,_)*h-.5:s%M,v=M===zn?0:l?_*u/M-.5:s/M|0,w=0,I=zn,b=0;b<_;b++)x=b%M-m,y=v-(b/M|0),p[b]=S=c?Math.abs(c==="y"?y:x):$u(x*x+y*y),S>w&&(w=S),S<I&&(I=S);s==="random"&&hf(p),p.max=w-I,p.min=I,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(s==="edges"?-1:1),p.b=_<0?r-_:r,p.u=tn(e.amount||e.each)||0,n=n&&_<0?yf(n):n}return _=(p[f]-p.min)/p.max||0,Ze(p.b+(n?n(_):_)*p.v)+p.u}},ac=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=Ze(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(xi(n)?0:tn(n))}},ff=function(t,e){var n=sn(t),s,r;return!n&&ci(t)&&(s=n=t.radius||zn,t.values?(t=kn(t.values),(r=!xi(t[0]))&&(s*=s)):t=ac(t.increment)),Bi(e,n?Le(t)?function(o){return r=t(o),Math.abs(r-o)<=s?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=zn,h=0,u=t.length,f,d;u--;)r?(f=t[u].x-a,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-a),f<c&&(c=f,h=u);return h=!s||c<=s?t[h]:o,r||h===o||xi(o)?h:h+tn(o)}:ac(t))},df=function(t,e,n,s){return Bi(sn(t)?!e:n===!0?!!(n=0):!s,function(){return sn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},M0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,o){return o(r)},s)}},b0=function(t,e){return function(n){return t(parseFloat(n))+(e||tn(n))}},S0=function(t,e,n){return mf(t,e,0,1,n)},pf=function(t,e,n){return Bi(n,function(s){return t[~~e(s)]})},E0=function i(t,e,n){var s=e-t;return sn(t)?pf(t,i(0,t.length),e):Bi(n,function(r){return(s+(r-t)%s)%s+t})},T0=function i(t,e,n){var s=e-t,r=s*2;return sn(t)?pf(t,i(0,t.length-1),e):Bi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>s?r-o:o)})},Ks=function(t){for(var e=0,n="",s,r,o,a;~(s=t.indexOf("random(",e));)o=t.indexOf(")",s),a=t.charAt(s+7)==="[",r=t.substr(s+7,o-s-7).match(a?Ju:tc),n+=t.substr(e,s-e)+df(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},mf=function(t,e,n,s,r){var o=e-t,a=s-n;return Bi(r,function(l){return n+((l-t)/o*a||0)})},w0=function i(t,e,n,s){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var o=ke(t),a={},l,c,h,u,f;if(n===!0&&(s=1)&&(n=null),o)t={p:t},e={p:e};else if(sn(t)&&!sn(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(g){g*=u;var _=Math.min(f,~~g);return h[_](g-_)},n=e}else s||(t=ps(sn(t)?[]:{},t));if(!h){for(l in e)Mc.call(a,t,l,"get",e[l]);r=function(g){return wc(g,a)||(o?t.p:t)}}}return Bi(n,r)},Wu=function(t,e,n){var s=t.labels,r=zn,o,a,l;for(o in s)a=s[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},In=function(t,e,n){var s=t.vars,r=s[e],o=ye,a=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Ni.length&&ra(),a&&(ye=a),h=l?r.apply(c,l):r.call(c),ye=o,h},qr=function(t){return Fi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!nn),t.progress()<1&&In(t,"onInterrupt"),t},qs,gf=[],_f=function(t){if(t)if(t=!t.name&&t.default||t,uc()||t.headless){var e=t.name,n=Le(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:jr,render:wc,add:Mc,kill:G0,modifier:H0,rawVars:0},o={targetTest:0,get:0,getSetter:pa,aliases:{},register:0};if(Js(),t!==s){if(yn[e])return;Hn(s,Hn(oa(t,r),o)),ps(s.prototype,ps(r,oa(t,o))),yn[s.prop=e]=s,t.targetTest&&(na.push(s),mc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Qu(e,s),t.register&&t.register(rn,s,pn)}else gf.push(t)},pe=255,Yr={aqua:[0,pe,pe],lime:[0,pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,pe],navy:[0,0,128],white:[pe,pe,pe],olive:[128,128,0],yellow:[pe,pe,0],orange:[pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[pe,0,0],pink:[pe,192,203],cyan:[0,pe,pe],transparent:[pe,pe,pe,0]},$l=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*pe+.5|0},xf=function(t,e,n){var s=t?xi(t)?[t>>16,t>>8&pe,t&pe]:0:Yr.black,r,o,a,l,c,h,u,f,d,g;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Yr[t])s=Yr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&pe,s&pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&pe,t&pe]}else if(t.substr(0,3)==="hsl"){if(s=g=t.match(tc),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,s.length>3&&(s[3]*=1),s[0]=$l(l+1/3,r,o),s[1]=$l(l,r,o),s[2]=$l(l-1/3,r,o);else if(~t.indexOf("="))return s=t.match(fc),n&&s.length<4&&(s[3]=1),s}else s=t.match(tc)||Yr.transparent;s=s.map(Number)}return e&&!g&&(r=s[0]/pe,o=s[1]/pe,a=s[2]/pe,u=Math.max(r,o,a),f=Math.min(r,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===r?(o-a)/d+(o<a?6:0):u===o?(a-r)/d+2:(r-o)/d+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},vf=function(t){var e=[],n=[],s=-1;return t.split(_i).forEach(function(r){var o=r.match(ms)||[];e.push.apply(e,o),n.push(s+=o.length+1)}),e.c=n,e},Xu=function(t,e,n){var s="",r=(t+s).match(_i),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(f){return(f=xf(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=vf(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(_i,"1").split(ms),u=c.length-1;a<u;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(_i),u=c.length-1;a<u;a++)s+=c[a]+r[a];return s+c[u]},_i=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Yr)i+="|"+t+"\\b";return new RegExp(i+")","gi")}(),A0=/hsl[a]?\(/,vc=function(t){var e=t.join(" "),n;if(_i.lastIndex=0,_i.test(e))return n=A0.test(e),t[1]=Xu(t[1],n),t[0]=Xu(t[0],n,vf(t[1])),!0},Qr,Mn=function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,o=r,a=[],l,c,h,u,f,d,g=function _(p){var m=i()-s,v=p===!0,x,y,S,b;if((m>t||m<0)&&(n+=m-e),s+=m,S=s-n,x=S-o,(x>0||v)&&(b=++u.frame,f=S-u.time*1e3,u.time=S=S/1e3,o+=x+(x>=r?4:r-x),y=1),v||(l=c(_)),y)for(d=0;d<a.length;d++)a[d](S,f,b,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Ku&&(!ec&&uc()&&(ai=ec=window,pc=ai.document||{},Ln.gsap=rn,(ai.gsapVersions||(ai.gsapVersions=[])).push(rn.version),ju(sa||ai.GreenSockGlobals||!ai.gsap&&ai||{}),gf.forEach(_f)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,o-u.time*1e3+1|0)},Qr=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Qr=0,c=jr},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,m,v){var x=m?function(y,S,b,w){p(y,S,b,w),u.remove(x)}:p;return u.remove(p),a[v?"unshift":"push"](x),Js(),x},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},u}(),Js=function(){return!Qr&&Mn.wake()},ae={},R0=/^[\d.\-M][\d.\-,\s]/,C0=/["']/g,P0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[s]=isNaN(c)?c.replace(C0,"").trim():+c,s=l.substr(a+1).trim();return e},I0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},L0=function(t){var e=(t+"").split("("),n=ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[P0(e[1])]:I0(t).split(",").map(nf)):ae._CE&&R0.test(t)?ae._CE("",t):n},yf=function(t){return function(e){return 1-t(1-e)}},Mf=function i(t,e){for(var n=t._first,s;n;)n instanceof Qe?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(s=n._ease,n._ease=n._yEase,n._yEase=s,n._yoyo=e)),n=n._next},fs=function(t,e){return t&&(Le(t)?t:ae[t]||L0(t))||e},_s=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},o;return dn(t,function(a){ae[a]=Ln[a]=r,ae[o=a.toLowerCase()]=n;for(var l in r)ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ae[a+"."+l]=r[l]}),r},bf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Zl=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Ql*(Math.asin(1/s)||0),a=function(h){return h===1?1:s*Math.pow(2,-10*h)*o0((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:bf(a);return r=Ql/r,l.config=function(c,h){return i(t,c,h)},l},Jl=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:bf(n);return s.config=function(r){return i(t,r)},s};dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;_s(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ae.Linear.easeNone=ae.none=ae.Linear.easeIn;_s("Elastic",Zl("in"),Zl("out"),Zl());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<s?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};_s("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);_s("Expo",function(i){return i?Math.pow(2,10*(i-1)):0});_s("Circ",function(i){return-($u(1-i*i)-1)});_s("Sine",function(i){return i===1?1:-r0(i*i0)+1});_s("Back",Jl("in"),Jl("out"),Jl());ae.SteppedEase=ae.steps=Ln.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,o=1-xe;return function(a){return((s*eo(0,o,a)|0)+r)*n}}};Ys.ease=ae["quad.out"];dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return gc+=i+","+i+"Params,"});var yc=function(t,e){this.id=s0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:xc,this.set=e?e.getSetter:pa},to=function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Zs(this,+e.duration,1,1),this.data=e.data,ye&&(this._ctx=ye,ye.data.push(this)),Qr||Mn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Zs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Js(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(da(this,n),!r._dp||r.parent||of(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&li(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===xe||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),ef(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Gu(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Gu(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?$s(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-xe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?aa(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-xe?0:this._rts,this.totalTime(eo(-Math.abs(this._delay),this._tDur,r),s!==!1),fa(this),d0(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Js(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==xe&&(this._tTime-=xe)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&li(s,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(bn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?aa(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=c0);var s=nn;return nn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),nn=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Vu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,Vu(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(Bn(this,n),bn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,bn(s))},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-xe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xe,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-xe)},t.eventCallback=function(n,s,r){var o=this.vars;return arguments.length>1?(s?(o[n]=s,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete o[n],this):o[n]},t.then=function(n){var s=this;return new Promise(function(r){var o=Le(n)?n:sf,a=function(){var c=s.then;s.then=null,Le(o)&&(o=o(s))&&(o.then||o===s)&&(s.then=c),r(o),s.then=c};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?a():s._prom=a})},t.kill=function(){qr(this)},i}();Hn(to.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xe,_prom:0,_ps:!1,_rts:1});var Qe=function(i){Yu(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=bn(n.sortChildren),Te&&li(n.parent||Te,gi(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&af(gi(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,o){return Zr(0,arguments,this),this},e.from=function(s,r,o){return Zr(1,arguments,this),this},e.fromTo=function(s,r,o,a){return Zr(2,arguments,this),this},e.set=function(s,r,o){return r.duration=0,r.parent=this,$r(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ne(s,r,Bn(this,o),1),this},e.call=function(s,r,o){return li(this,Ne.delayedCall(0,s,r),o)},e.staggerTo=function(s,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Ne(s,o,Bn(this,l)),this},e.staggerFrom=function(s,r,o,a,l,c,h){return o.runBackwards=1,$r(o).immediateRender=bn(o.immediateRender),this.staggerTo(s,r,o,a,l,c,h)},e.staggerFromTo=function(s,r,o,a,l,c,h,u){return a.startAt=o,$r(a).immediateRender=bn(a.immediateRender),this.staggerTo(s,r,a,l,c,h,u)},e.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:Ze(s),u=this._zTime<0!=s<0&&(this._initted||!c),f,d,g,_,p,m,v,x,y,S,b,w;if(this!==Te&&h>l&&s>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,s+=this._time-a),f=h,y=this._start,x=this._ts,m=!x,u&&(c||(a=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,o);if(f=Ze(h%p),h===l?(_=this._repeat,f=c):(_=~~(h/p),_&&_===h/p&&(f=c,_--),f>c&&(f=c)),S=$s(this._tTime,p),!a&&this._tTime&&S!==_&&this._tTime-S*p-this._dur<=0&&(S=_),b&&_&1&&(f=c-f,w=1),_!==S&&!this._lock){var I=b&&S&1,M=I===(b&&_&1);if(_<S&&(I=!I),a=I?0:h%c?c:h,this._lock=1,this.render(a||(w?0:Ze(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&In(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=I?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Mf(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=_0(this,Ze(a),Ze(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0),!a&&f&&!r&&!_&&(In(this,"onStart"),this._tTime!==h))return this;if(f>=a&&s>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=-xe);break}}d=g}else{d=this._last;for(var A=s<0?s:f;d;){if(g=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(s,r,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,r,o||nn&&(d._initted||d._startAt)),f!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=A?-xe:xe);break}}d=g}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-xe)._zTime=f>=a?1:-1,this._ts))return this._start=y,fa(this),this.render(s,r,o);this._onUpdate&&!r&&In(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Fi(this,1),!r&&!(s<0&&!a)&&(h||a||!l)&&(In(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var o=this;if(xi(r)||(r=Bn(this,r,s)),!(s instanceof to)){if(sn(s))return s.forEach(function(a){return o.add(a,r)}),this;if(ke(s))return this.addLabel(s,r);if(Le(s))s=Ne.delayedCall(0,s);else return this}return this!==s?li(this,s,r):this},e.getChildren=function(s,r,o,a){s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-zn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ne?r&&l.push(c):(o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===s)return r[o]},e.remove=function(s){return ke(s)?this.removeLabel(s):Le(s)?this.killTweensOf(s):(ua(this,s),s===this._recent&&(this._recent=this._last),us(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ze(Mn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=Bn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,o){var a=Ne.delayedCall(0,r||jr,o);return a.data="isPause",this._hasPause=1,li(this,a,Bn(this,s))},e.removePause=function(s){var r=this._first;for(s=Bn(this,s);r;)r._start===s&&r.data==="isPause"&&Fi(r),r=r._next},e.killTweensOf=function(s,r,o){for(var a=this.getTweensOf(s,o),l=a.length;l--;)Ui!==a[l]&&a[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var o=[],a=kn(s),l=this._first,c=xi(r),h;l;)l instanceof Ne?h0(l._targets,a)&&(c?(!Ui||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(s,r){r=r||{};var o=this,a=Bn(o,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,g=Ne.to(o,Hn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||xe,onStart:function(){if(o.pause(),!d){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&Zs(g,p,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,u||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(s,r,o){return this.tweenTo(r,Hn({startAt:{time:Bn(this,s)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Wu(this,Bn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Wu(this,Bn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+xe)},e.shiftChildren=function(s,r,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=s,a._end+=s),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=s);return us(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),us(this)},e.totalDuration=function(s){var r=0,o=this,a=o._last,l=zn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,li(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=h/o._ts,o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Zs(o,o===Te&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(s){if(Te._ts&&(ef(Te,aa(s,Te)),tf=Mn.frame),Mn.frame>=ku){ku+=Sn.autoSleep||120;var r=Te._first;if((!r||!r._ts)&&Sn.autoSleep&&Mn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Mn.sleep()}}},t}(to);Hn(Qe.prototype,{_lock:0,_hasPause:0,_forcing:0});var D0=function(t,e,n,s,r,o,a){var l=new pn(this._pt,t,e,0,1,Tc,null,r),c=0,h=0,u,f,d,g,_,p,m,v;for(l.b=n,l.e=s,n+="",s+="",(m=~s.indexOf("random("))&&(s=Ks(s)),o&&(v=[n,s],o(v,t,e),n=v[0],s=v[1]),f=n.match(ql)||[];u=ql.exec(s);)g=u[0],_=s.substring(c,u.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:g.charAt(1)==="="?gs(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=ql.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,(dc.test(s)||m)&&(l.e=0),this._pt=l,l},Mc=function(t,e,n,s,r,o,a,l,c,h){Le(s)&&(s=s(r||0,t,o));var u=t[e],f=n!=="get"?n:Le(u)?c?t[e.indexOf("set")||!Le(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=Le(u)?c?B0:Tf:Ec,g;if(ke(s)&&(~s.indexOf("random(")&&(s=Ks(s)),s.charAt(1)==="="&&(g=gs(f,s)+(tn(f)||0),(g||g===0)&&(s=g))),!h||f!==s||lc)return!isNaN(f*s)&&s!==""?(g=new pn(this._pt,t,e,+f||0,s-(f||0),typeof u=="boolean"?k0:wf,0,d),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&ha(e,s),D0.call(this,t,e,f,s,d,l||Sn.stringFilter,c))},U0=function(t,e,n,s,r){if(Le(t)&&(t=Jr(t,r,e,n,s)),!ci(t)||t.style&&t.nodeType||sn(t)||Zu(t))return ke(t)?Jr(t,r,e,n,s):t;var o={},a;for(a in t)o[a]=Jr(t[a],r,e,n,s);return o},bc=function(t,e,n,s,r,o){var a,l,c,h;if(yn[t]&&(a=new yn[t]).init(r,a.rawVars?e[t]:U0(e[t],s,r,o,n),n,s,o)!==!1&&(n._pt=l=new pn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==qs))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Ui,lc,Sc=function i(t,e,n){var s=t.vars,r=s.ease,o=s.startAt,a=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,f=s.keyframes,d=s.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,v=m&&m.data==="nested"?m.vars.targets:p,x=t._overwrite==="auto"&&!hc,y=t.timeline,S,b,w,I,M,A,N,G,Y,D,F,H,K;if(y&&(!f||!r)&&(r="none"),t._ease=fs(r,Ys.ease),t._yEase=u?yf(fs(u===!0?r:u,Ys.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!y&&!!s.runBackwards,!y||f&&!s.stagger){if(G=p[0]?Oi(p[0]).harness:0,H=G&&s[G.prop],S=oa(s,mc),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!d?_.render(-1,!0):_.revert(h&&g?ea:l0),_._lazy=0),o){if(Fi(t._startAt=Ne.set(p,Hn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&bn(l),startAt:null,delay:0,onUpdate:c&&function(){return In(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn||!a&&!d)&&t._startAt.revert(ea),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),w=Hn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&bn(l),immediateRender:a,stagger:0,parent:m},S),H&&(w[G.prop]=H),Fi(t._startAt=Ne.set(p,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(nn?t._startAt.revert(ea):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,xe,xe);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&bn(l)||l&&!g,b=0;b<p.length;b++){if(M=p[b],N=M._gsap||_c(p)[b]._gsap,t._ptLookup[b]=D={},nc[N.id]&&Ni.length&&ra(),F=v===p?b:v.indexOf(M),G&&(Y=new G).init(M,H||S,t,F,v)!==!1&&(t._pt=I=new pn(t._pt,M,Y.name,0,1,Y.render,Y,0,Y.priority),Y._props.forEach(function(Q){D[Q]=I}),Y.priority&&(A=1)),!G||H)for(w in S)yn[w]&&(Y=bc(w,S,t,F,M,v))?Y.priority&&(A=1):D[w]=I=Mc.call(t,M,w,"get",S[w],F,v,0,s.stringFilter);t._op&&t._op[b]&&t.kill(M,t._op[b]),x&&t._pt&&(Ui=t,Te.killTweensOf(M,D,t.globalTime(e)),K=!t.parent,Ui=0),t._pt&&l&&(nc[N.id]=1)}A&&Ac(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,f&&e<=0&&y.render(zn,!0,!0)},N0=function(t,e,n,s,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return lc=1,t.vars[e]="+=0",Sc(t,a),lc=0,l?Kr(e+" not eligible for reset"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=De(n)+tn(u.e)),u.b&&(u.b=h.s+tn(u.b))},O0=function(t,e){var n=t[0]?Oi(t[0]).harness:0,s=n&&n.aliases,r,o,a,l;if(!s)return e;r=ps({},e);for(o in s)if(o in r)for(l=s[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},F0=function(t,e,n,s){var r=e.ease||s||"power1.inOut",o,a;if(sn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Jr=function(t,e,n,s,r){return Le(t)?t.call(e,n,s,r):ke(t)&&~t.indexOf("random(")?Ks(t):t},Sf=gc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ef={};dn(Sf+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Ef[i]=1});var Ne=function(i){Yu(t,i);function t(n,s,r,o){var a;typeof s=="number"&&(r.duration=s,s=r,r=null),a=i.call(this,o?s:$r(s))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,v=s.parent||Te,x=(sn(n)||Zu(n)?xi(n[0]):"length"in s)?[n]:kn(n),y,S,b,w,I,M,A,N;if(a._targets=x.length?_c(x):Kr("GSAP target "+n+" not found. https://gsap.com",!Sn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||ta(c)||ta(h)){if(s=a.vars,y=a.timeline=new Qe({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:x}),y.kill(),y.parent=y._dp=gi(a),y._start=0,f||ta(c)||ta(h)){if(w=x.length,A=f&&uf(f),ci(f))for(I in f)~Sf.indexOf(I)&&(N||(N={}),N[I]=f[I]);for(S=0;S<w;S++)b=oa(s,Ef),b.stagger=0,m&&(b.yoyoEase=m),N&&ps(b,N),M=x[S],b.duration=+Jr(c,gi(a),S,M,x),b.delay=(+Jr(h,gi(a),S,M,x)||0)-a._delay,!f&&w===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),y.to(M,b,A?A(S,M,x):0),y._ease=ae.none;y.duration()?c=h=0:a.timeline=0}else if(g){$r(Hn(y.vars.defaults,{ease:"none"})),y._ease=fs(g.ease||s.ease||"none");var G=0,Y,D,F;if(sn(g))g.forEach(function(H){return y.to(x,H,">")}),y.duration();else{b={};for(I in g)I==="ease"||I==="easeEach"||F0(I,g[I],b,g.easeEach);for(I in b)for(Y=b[I].sort(function(H,K){return H.t-K.t}),G=0,S=0;S<Y.length;S++)D=Y[S],F={ease:D.e,duration:(D.t-(S?Y[S-1].t:0))/100*c},F[I]=D.v,y.to(x,F,G),G+=F.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return d===!0&&!hc&&(Ui=gi(a),Te.killTweensOf(x),Ui=0),li(v,gi(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),(u||!c&&!g&&a._start===Ze(v._time)&&bn(u)&&p0(gi(a))&&v.data!=="nested")&&(a._tTime=-xe,a.render(Math.max(0,-h)||0)),p&&af(gi(a),p),a}var e=t.prototype;return e.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-xe&&!h?l:s<xe?0:s,f,d,g,_,p,m,v,x,y;if(!c)g0(this,s,r,o);else if(u!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(f=u,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,o);if(f=Ze(u%_),u===l?(g=this._repeat,f=c):(g=~~(u/_),g&&g===Ze(u/_)&&(f=c,g--),f>c&&(f=c)),m=this._yoyo&&g&1,m&&(y=this._yEase,f=c-f),p=$s(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=u,this;g!==p&&(x&&this._yEase&&Mf(x,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(Ze(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(lf(this,h?s:f,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(y||this._ease)(f/c),this._from&&(this.ratio=v=1-v),f&&!a&&!r&&!g&&(In(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;x&&x.render(s<0?s:x._dur*x._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&ic(this,s,r,o),In(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&In(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ic(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Fi(this,1),!r&&!(h&&!a)&&(u||a||m)&&(In(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,o,a,l){Qr||Mn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Sc(this,c),h=this._ease(c/this._dur),N0(this,s,r,o,a,h,c,l)?this.resetTo(s,r,o,a,1):(da(this,0),this.parent||rf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?qr(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Ui&&Ui.vars.overwrite!==!0)._first||qr(this),this.parent&&o!==this.timeline.totalDuration()&&Zs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?kn(s):a,c=this._ptLookup,h=this._pt,u,f,d,g,_,p,m;if((!r||r==="all")&&f0(a,l))return r==="all"&&(this._pt=0),qr(this);for(u=this._op=this._op||[],r!=="all"&&(ke(r)&&(_={},dn(r,function(v){return _[v]=1}),r=_),r=O0(a,r)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],r==="all"?(u[m]=r,g=f,d={}):(d=u[m]=u[m]||{},g=r);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&ua(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&h&&qr(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Zr(1,arguments)},t.delayedCall=function(s,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(s,r,o){return Zr(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,o){return Te.killTweensOf(s,r,o)},t}(to);Hn(Ne.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dn("staggerTo,staggerFrom,staggerFromTo",function(i){Ne[i]=function(){var t=new Qe,e=rc.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var Ec=function(t,e,n){return t[e]=n},Tf=function(t,e,n){return t[e](n)},B0=function(t,e,n,s){return t[e](s.fp,n)},z0=function(t,e,n){return t.setAttribute(e,n)},pa=function(t,e){return Le(t[e])?Tf:ca(t[e])&&t.setAttribute?z0:Ec},wf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},k0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Tc=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},wc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},H0=function(t,e,n,s){for(var r=this._pt,o;r;)o=r._next,r.p===s&&r.modifier(t,e,n),r=o},G0=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?ua(this,e,"_pt"):e.dep||(n=1),e=s;return!n},V0=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},Ac=function(t){for(var e=t._pt,n,s,r,o;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:o)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:o=e,e=n}t._pt=r},pn=function(){function i(e,n,s,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=s,this.r=a||wf,this.d=l||this,this.set=c||Ec,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=V0,this.m=n,this.mt=r,this.tween=s},i}();dn(gc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return mc[i]=1});Ln.TweenMax=Ln.TweenLite=Ne;Ln.TimelineLite=Ln.TimelineMax=Qe;Te=new Qe({sortChildren:!1,defaults:Ys,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Sn.stringFilter=vc;var ds=[],ia={},W0=[],qu=0,X0=0,Kl=function(t){return(ia[t]||W0).map(function(e){return e()})},cc=function(){var t=Date.now(),e=[];t-qu>2&&(Kl("matchMediaInit"),ds.forEach(function(n){var s=n.queries,r=n.conditions,o,a,l,c;for(a in s)o=ai.matchMedia(s[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Kl("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),qu=t,Kl("matchMedia"))},Af=function(){function i(e,n){this.selector=n&&oc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=X0++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Le(n)&&(r=s,s=n,n=Le);var o=this,a=function(){var c=ye,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=oc(r)),ye=o,u=s.apply(o,arguments),Le(u)&&o._r.push(u),ye=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Le?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var s=ye;ye=null,n(this),ye=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Ne&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Qe?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ne)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),s)for(var o=ds.length;o--;)ds[o].id===this.id&&ds.splice(o,1)},t.revert=function(n){this.kill(n||{})},i}(),q0=function(){function i(e){this.contexts=[],this.scope=e,ye&&ye.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){ci(n)||(n={matches:n});var o=new Af(0,r||this.scope),a=o.conditions={},l,c,h;ye&&!o.selector&&(o.selector=ye.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=n;for(c in n)c==="all"?h=1:(l=ai.matchMedia(n[c]),l&&(ds.indexOf(o)<0&&ds.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(cc):l.addEventListener("change",cc)));return h&&s(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i}(),la={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return _f(s)})},timeline:function(t){return new Qe(t)},getTweensOf:function(t,e){return Te.getTweensOf(t,e)},getProperty:function(t,e,n,s){ke(t)&&(t=kn(t)[0]);var r=Oi(t||{}).get,o=n?sf:nf;return n==="native"&&(n=""),t&&(e?o((yn[e]&&yn[e].get||r)(t,e,n,s)):function(a,l,c){return o((yn[a]&&yn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=kn(t),t.length>1){var s=t.map(function(h){return rn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var o=yn[e],a=Oi(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;qs._pt=0,u.init(t,n?h+n:h,qs,0,[t]),u.render(1,u),qs._pt&&wc(1,qs)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var s,r=rn.to(t,ps((s={},s[e]="+=0.1",s.paused=!0,s),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Te.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=fs(t.ease,Ys.ease)),Hu(Ys,t||{})},config:function(t){return Hu(Sn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,o=t.extendTimeline;(s||"").split(",").forEach(function(a){return a&&!yn[a]&&!Ln[a]&&Kr(e+" effect requires "+a+" plugin.")}),Yl[e]=function(a,l,c){return n(kn(a),Hn(l||{},r),c)},o&&(Qe.prototype[e]=function(a,l,c){return this.add(Yl[e](a,ci(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ae[t]=fs(e)},parseEase:function(t,e){return arguments.length?fs(t,e):ae},getById:function(t){return Te.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Qe(t),s,r;for(n.smoothChildTiming=bn(t.smoothChildTiming),Te.remove(n),n._dp=0,n._time=n._tTime=Te._time,s=Te._first;s;)r=s._next,(e||!(!s._dur&&s instanceof Ne&&s.vars.onComplete===s._targets[0]))&&li(n,s,s._start-s._delay),s=r;return li(Te,n,0),n},context:function(t,e){return t?new Af(t,e):ye},matchMedia:function(t){return new q0(t)},matchMediaRefresh:function(){return ds.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||cc()},addEventListener:function(t,e){var n=ia[t]||(ia[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ia[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:E0,wrapYoyo:T0,distribute:uf,random:df,snap:ff,normalize:S0,getUnit:tn,clamp:v0,splitColor:xf,toArray:kn,selector:oc,mapRange:mf,pipe:M0,unitize:b0,interpolate:w0,shuffle:hf},install:ju,effects:Yl,ticker:Mn,updateRoot:Qe.updateRoot,plugins:yn,globalTimeline:Te,core:{PropTween:pn,globals:Qu,Tween:Ne,Timeline:Qe,Animation:to,getCache:Oi,_removeLinkedListItem:ua,reverting:function(){return nn},context:function(t){return t&&ye&&(ye.data.push(t),t._ctx=ye),ye},suppressOverwrites:function(t){return hc=t}}};dn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return la[i]=Ne[i]});Mn.add(Qe.updateRoot);qs=la.to({},{duration:0});var Y0=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},$0=function(t,e){var n=t._targets,s,r,o;for(s in e)for(r=n.length;r--;)o=t._ptLookup[r][s],o&&(o=o.d)&&(o._pt&&(o=Y0(o,s)),o&&o.modifier&&o.modifier(e[s],t,n[r],s))},jl=function(t,e){return{name:t,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(ke(r)&&(l={},dn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}$0(a,r)}}}},rn=la.registerPlugin({name:"attr",init:function(t,e,n,s,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)nn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},jl("roundProps",ac),jl("modifiers"),jl("snap",ff))||la;Ne.version=Qe.version=rn.version="3.12.5";Ku=1;uc()&&Js();var Z0=ae.Power0,J0=ae.Power1,K0=ae.Power2,j0=ae.Power3,Q0=ae.Power4,tg=ae.Linear,eg=ae.Quad,ng=ae.Cubic,ig=ae.Quart,sg=ae.Quint,rg=ae.Strong,og=ae.Elastic,ag=ae.Back,lg=ae.SteppedEase,cg=ae.Bounce,hg=ae.Sine,ug=ae.Expo,fg=ae.Circ;var Rf,zi,Qs,Uc,Ms,dg,Cf,Nc,pg=function(){return typeof window<"u"},yi={},ys=180/Math.PI,tr=Math.PI/180,js=Math.atan2,Pf=1e8,Oc=/([A-Z])/g,mg=/(left|right|width|margin|padding|x)/i,gg=/[\s,\(]\S/,hi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Pc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},_g=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},xg=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},vg=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Ff=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Bf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},yg=function(t,e,n){return t.style[e]=n},Mg=function(t,e,n){return t.style.setProperty(e,n)},bg=function(t,e,n){return t._gsap[e]=n},Sg=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Eg=function(t,e,n,s,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Tg=function(t,e,n,s,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},we="transform",En=we+"Origin",wg=function i(t,e){var n=this,s=this.target,r=s.style,o=s._gsap;if(t in yi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=hi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=vi(s,a)}):this.tfm[t]=o.x?o[t]:vi(s,t),t===En&&(this.tfm.zOrigin=o.zOrigin);else return hi.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(we)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(En,e,"")),t=we}(r||e)&&this.props.push(t,e,r[t])},zf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Ag=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Oc,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Nc(),(!r||!r.isStart)&&!n[we]&&(zf(n),s.zOrigin&&n[En]&&(n[En]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},kf=function(t,e){var n={target:t,props:[],revert:Ag,save:wg};return t._gsap||rn.core.getCache(t),e&&e.split(",").forEach(function(s){return n.save(s)}),n},Hf,Ic=function(t,e){var n=zi.createElementNS?zi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):zi.createElement(t);return n&&n.style?n:zi.createElement(t)},ui=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Oc,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,er(e)||e,1)||""},If="O,Moz,ms,Ms,Webkit".split(","),er=function(t,e,n){var s=e||Ms,r=s.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(If[o]+t in r););return o<0?null:(o===3?"ms":o>=0?If[o]:"")+t},Lc=function(){pg()&&window.document&&(Rf=window,zi=Rf.document,Qs=zi.documentElement,Ms=Ic("div")||{style:{}},dg=Ic("div"),we=er(we),En=we+"Origin",Ms.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Hf=!!er("perspective"),Nc=rn.core.reverting,Uc=1)},Rc=function i(t){var e=Ic("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,s=this.nextSibling,r=this.style.cssText,o;if(Qs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=i}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(s?n.insertBefore(this,s):n.appendChild(this)),Qs.removeChild(e),this.style.cssText=r,o},Lf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Gf=function(t){var e;try{e=t.getBBox()}catch{e=Rc.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Rc||(e=Rc.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Lf(t,["x","cx","x1"])||0,y:+Lf(t,["y","cy","y1"])||0,width:0,height:0}:e},Vf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Gf(t))},bs=function(t,e){if(e){var n=t.style,s;e in yi&&e!==En&&(e=we),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Oc,"-$1").toLowerCase())):n.removeAttribute(e)}},ki=function(t,e,n,s,r,o){var a=new pn(t._pt,e,n,0,1,o?Bf:Ff);return t._pt=a,a.b=s,a.e=r,t._props.push(n),a},Df={deg:1,rad:1,turn:1},Rg={grid:1,flex:1},Hi=function i(t,e,n,s){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Ms.style,l=mg.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=s==="px",d=s==="%",g,_,p,m;if(s===o||!r||Df[s]||Df[o])return r;if(o!=="px"&&!f&&(r=i(t,e,n,"px")),m=t.getCTM&&Vf(t),(d||o==="%")&&(yi[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[h],De(d?r/g*u:r/100*g);if(a[l?"width":"height"]=u+(f?o:s),_=~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===zi||!_.appendChild)&&(_=zi.body),p=_._gsap,p&&d&&p.width&&l&&p.time===Mn.time&&!p.uncache)return De(r/p.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+s,g=t[h],v?t.style[e]=v:bs(t,e)}else(d||o==="%")&&!Rg[ui(_,"display")]&&(a.position=ui(t,"position")),_===t&&(a.position="static"),_.appendChild(Ms),g=Ms[h],_.removeChild(Ms),a.position="absolute";return l&&d&&(p=Oi(_),p.time=Mn.time,p.width=_[h]),De(f?g*r/u:g&&r?u/g*r:0)},vi=function(t,e,n,s){var r;return Uc||Lc(),e in hi&&e!=="transform"&&(e=hi[e],~e.indexOf(",")&&(e=e.split(",")[0])),yi[e]&&e!=="transform"?(r=so(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:ga(ui(t,En))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=ma[e]&&ma[e](t,e,n)||ui(t,e)||xc(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Hi(t,e,r,n)+n:r},Cg=function(t,e,n,s){if(!n||n==="none"){var r=er(e,t,1),o=r&&ui(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=ui(t,"borderTopColor"))}var a=new pn(this._pt,t.style,e,0,1,Tc),l=0,c=0,h,u,f,d,g,_,p,m,v,x,y,S;if(a.b=n,a.e=s,n+="",s+="",s==="auto"&&(_=t.style[e],t.style[e]=s,s=ui(t,e)||s,_?t.style[e]=_:bs(t,e)),h=[n,s],vc(h),n=h[0],s=h[1],f=n.match(ms)||[],S=s.match(ms)||[],S.length){for(;u=ms.exec(s);)p=u[0],v=s.substring(l,u.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,y=_.substr((d+"").length),p.charAt(1)==="="&&(p=gs(d,p)+y),m=parseFloat(p),x=p.substr((m+"").length),l=ms.lastIndex-x.length,x||(x=x||Sn.units[e]||y,l===s.length&&(s+=x,a.e+=x)),y!==x&&(d=Hi(t,e,_,x)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:m-d,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<s.length?s.substring(l,s.length):""}else a.r=e==="display"&&s==="none"?Bf:Ff;return dc.test(s)&&(a.e=0),this._pt=a,a},Uf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Pg=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=Uf[n]||n,e[1]=Uf[s]||s,e.join(" ")},Ig=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],yi[a]&&(l=1,a=a==="transformOrigin"?En:we),bs(n,a);l&&(bs(n,we),o&&(o.svg&&n.removeAttribute("transform"),so(n,1),o.uncache=1,zf(s)))}},ma={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var o=t._pt=new pn(t._pt,e,n,0,0,Ig);return o.u=s,o.pr=-10,o.tween=r,t._props.push(n),1}}},io=[1,0,0,1,0,0],Wf={},Xf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Nf=function(t){var e=ui(t,we);return Xf(e)?io:e.substr(7).match(fc).map(De)},Fc=function(t,e){var n=t._gsap||Oi(t),s=t.style,r=Nf(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?io:r):(r===io&&!t.offsetParent&&t!==Qs&&!n.svg&&(l=s.display,s.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,Qs.appendChild(t)),r=Nf(t),l?s.display=l:bs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Qs.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Dc=function(t,e,n,s,r,o){var a=t._gsap,l=r||Fc(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],v=l[5],x=e.split(" "),y=parseFloat(x[0])||0,S=parseFloat(x[1])||0,b,w,I,M;n?l!==io&&(w=d*p-g*_)&&(I=y*(p/w)+S*(-_/w)+(_*v-p*m)/w,M=y*(-g/w)+S*(d/w)-(d*v-g*m)/w,y=I,S=M):(b=Gf(t),y=b.x+(~x[0].indexOf("%")?y/100*b.width:y),S=b.y+(~(x[1]||x[0]).indexOf("%")?S/100*b.height:S)),s||s!==!1&&a.smooth?(m=y-c,v=S-h,a.xOffset=u+(m*d+v*_)-m,a.yOffset=f+(m*g+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=S,a.smooth=!!s,a.origin=e,a.originIsAbsolute=!!n,t.style[En]="0px 0px",o&&(ki(o,a,"xOrigin",c,y),ki(o,a,"yOrigin",h,S),ki(o,a,"xOffset",u,a.xOffset),ki(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+S)},so=function(t,e){var n=t._gsap||new yc(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=ui(t,En)||"0",h,u,f,d,g,_,p,m,v,x,y,S,b,w,I,M,A,N,G,Y,D,F,H,K,Q,j,rt,O,et,B,Z,q;return h=u=f=_=p=m=v=x=y=0,d=g=1,n.svg=!!(t.getCTM&&Vf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[we]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[we]!=="none"?l[we]:"")),s.scale=s.rotate=s.translate="none"),w=Fc(t,n.svg),n.svg&&(n.uncache?(Q=t.getBBox(),c=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",K=""):K=!e&&t.getAttribute("data-svg-origin"),Dc(t,K||c,!!K||n.originIsAbsolute,n.smooth!==!1,w)),S=n.xOrigin||0,b=n.yOrigin||0,w!==io&&(N=w[0],G=w[1],Y=w[2],D=w[3],h=F=w[4],u=H=w[5],w.length===6?(d=Math.sqrt(N*N+G*G),g=Math.sqrt(D*D+Y*Y),_=N||G?js(G,N)*ys:0,v=Y||D?js(Y,D)*ys+_:0,v&&(g*=Math.abs(Math.cos(v*tr))),n.svg&&(h-=S-(S*N+b*Y),u-=b-(S*G+b*D))):(q=w[6],B=w[7],rt=w[8],O=w[9],et=w[10],Z=w[11],h=w[12],u=w[13],f=w[14],I=js(q,et),p=I*ys,I&&(M=Math.cos(-I),A=Math.sin(-I),K=F*M+rt*A,Q=H*M+O*A,j=q*M+et*A,rt=F*-A+rt*M,O=H*-A+O*M,et=q*-A+et*M,Z=B*-A+Z*M,F=K,H=Q,q=j),I=js(-Y,et),m=I*ys,I&&(M=Math.cos(-I),A=Math.sin(-I),K=N*M-rt*A,Q=G*M-O*A,j=Y*M-et*A,Z=D*A+Z*M,N=K,G=Q,Y=j),I=js(G,N),_=I*ys,I&&(M=Math.cos(I),A=Math.sin(I),K=N*M+G*A,Q=F*M+H*A,G=G*M-N*A,H=H*M-F*A,N=K,F=Q),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=De(Math.sqrt(N*N+G*G+Y*Y)),g=De(Math.sqrt(H*H+q*q)),I=js(F,H),v=Math.abs(I)>2e-4?I*ys:0,y=Z?1/(Z<0?-Z:Z):0),n.svg&&(K=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Xf(ui(t,we)),K&&t.setAttribute("transform",K))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=De(d),n.scaleY=De(g),n.rotation=De(_)+a,n.rotationX=De(p)+a,n.rotationY=De(m)+a,n.skewX=v+a,n.skewY=x+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[En]=ga(c)),n.xOffset=n.yOffset=0,n.force3D=Sn.force3D,n.renderTransform=n.svg?Dg:Hf?qf:Lg,n.uncache=0,n},ga=function(t){return(t=t.split(" "))[0]+" "+t[1]},Cc=function(t,e,n){var s=tn(e);return De(parseFloat(e)+parseFloat(Hi(t,"x",n+"px",s)))+s},Lg=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,qf(t,e)},xs="0deg",no="0px",vs=") ",qf=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,x=n.zOrigin,y="",S=m==="auto"&&t&&t!==1||m===!0;if(x&&(u!==xs||h!==xs)){var b=parseFloat(h)*tr,w=Math.sin(b),I=Math.cos(b),M;b=parseFloat(u)*tr,M=Math.cos(b),o=Cc(v,o,w*M*-x),a=Cc(v,a,-Math.sin(b)*-x),l=Cc(v,l,I*M*-x+x)}p!==no&&(y+="perspective("+p+vs),(s||r)&&(y+="translate("+s+"%, "+r+"%) "),(S||o!==no||a!==no||l!==no)&&(y+=l!==no||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+vs),c!==xs&&(y+="rotate("+c+vs),h!==xs&&(y+="rotateY("+h+vs),u!==xs&&(y+="rotateX("+u+vs),(f!==xs||d!==xs)&&(y+="skew("+f+", "+d+vs),(g!==1||_!==1)&&(y+="scale("+g+", "+_+vs),v.style[we]=y||"translate(0, 0)"},Dg=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,x=parseFloat(o),y=parseFloat(a),S,b,w,I,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=tr,c*=tr,S=Math.cos(l)*u,b=Math.sin(l)*u,w=Math.sin(l-c)*-f,I=Math.cos(l-c)*f,c&&(h*=tr,M=Math.tan(c-h),M=Math.sqrt(1+M*M),w*=M,I*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),S*=M,b*=M)),S=De(S),b=De(b),w=De(w),I=De(I)):(S=u,I=f,b=w=0),(x&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(x=Hi(d,"x",o,"px"),y=Hi(d,"y",a,"px")),(g||_||p||m)&&(x=De(x+g-(g*S+_*w)+p),y=De(y+_-(g*b+_*I)+m)),(s||r)&&(M=d.getBBox(),x=De(x+s/100*M.width),y=De(y+r/100*M.height)),M="matrix("+S+","+b+","+w+","+I+","+x+","+y+")",d.setAttribute("transform",M),v&&(d.style[we]=M)},Ug=function(t,e,n,s,r){var o=360,a=ke(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ys:1),c=l-s,h=s+c+"deg",u,f;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Pf)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Pf)%o-~~(c/o)*o)),t._pt=f=new pn(t._pt,e,n,s,c,_g),f.e=h,f.u="deg",t._props.push(n),f},Of=function(t,e){for(var n in e)t[n]=e[n];return t},Ng=function(t,e,n){var s=Of({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,f,d,g;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[we]=e,a=so(n,1),bs(n,we),n.setAttribute("transform",c)):(c=getComputedStyle(n)[we],o[we]=e,a=so(n,1),o[we]=c);for(l in yi)c=s[l],h=a[l],c!==h&&r.indexOf(l)<0&&(d=tn(c),g=tn(h),u=d!==g?Hi(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new pn(t._pt,a,l,u,f-u,Pc),t._pt.u=g||0,t._props.push(l));Of(a,s)};dn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",o=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(a){return t<2?i+a:"border"+a+i});ma[t>1?"border"+i:i]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(g){return vi(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,u)}});var Bc={name:"css",register:Lc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,f,d,g,_,p,m,v,x,y,S,b,w,I;Uc||Lc(),this.styles=this.styles||kf(t),I=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(yn[_]&&bc(_,e,n,s,t,r)))){if(d=typeof h,g=ma[_],d==="function"&&(h=h.call(n,s,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=Ks(h)),g)g(this,t,_,h,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",_i.lastIndex=0,_i.test(c)||(p=tn(c),m=tn(h)),m?p!==m&&(c=Hi(t,_,c,m)+m):p&&(h+=p),this.add(a,"setProperty",c,h,s,r,0,0,_),o.push(_),I.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],ke(c)&&~c.indexOf("random(")&&(c=Ks(c)),tn(c+"")||c==="auto"||(c+=Sn.units[_]||tn(vi(t,_))||""),(c+"").charAt(1)==="="&&(c=vi(t,_))):c=vi(t,_),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),_ in hi&&(_==="autoAlpha"&&(f===1&&vi(t,"visibility")==="hidden"&&u&&(f=0),I.push("visibility",0,a.visibility),ki(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=hi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in yi,x){if(this.styles.save(_),y||(S=t._gsap,S.renderTransform&&!e.parseTransform||so(t,e.parseTransform),b=e.smoothOrigin!==!1&&S.smooth,y=this._pt=new pn(this._pt,a,we,0,1,S.renderTransform,S,0,-1),y.dep=1),_==="scale")this._pt=new pn(this._pt,S,"scaleY",S.scaleY,(v?gs(S.scaleY,v+u):u)-S.scaleY||0,Pc),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){I.push(En,0,a[En]),h=Pg(h),S.svg?Dc(t,h,0,b,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==S.zOrigin&&ki(this,S,"zOrigin",S.zOrigin,m),ki(this,a,_,ga(c),ga(h)));continue}else if(_==="svgOrigin"){Dc(t,h,1,b,0,this);continue}else if(_ in Wf){Ug(this,S,_,f,v?gs(f,v+h):h);continue}else if(_==="smoothOrigin"){ki(this,S,"smooth",S.smooth,h);continue}else if(_==="force3D"){S[_]=h;continue}else if(_==="transform"){Ng(this,h,t);continue}}else _ in a||(_=er(_)||_);if(x||(u||u===0)&&(f||f===0)&&!gg.test(h)&&_ in a)p=(c+"").substr((f+"").length),u||(u=0),m=tn(h)||(_ in Sn.units?Sn.units[_]:p),p!==m&&(f=Hi(t,_,c,m)),this._pt=new pn(this._pt,x?S:a,_,f,(v?gs(f,v+u):u)-f,!x&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?vg:Pc),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=xg);else if(_ in a)Cg.call(this,t,_,c,v?v+h:h);else if(_ in t)this.add(t,_,c||t[_],v?v+h:h,s,r);else if(_!=="parseTransform"){ha(_,h);continue}x||(_ in a?I.push(_,0,a[_]):I.push(_,1,c||t[_])),o.push(_)}}w&&Ac(this)},render:function(t,e){if(e.tween._time||!Nc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:vi,aliases:hi,getSetter:function(t,e,n){var s=hi[e];return s&&s.indexOf(",")<0&&(e=s),e in yi&&e!==En&&(t._gsap.x||vi(t,"x"))?n&&Cf===n?e==="scale"?Sg:bg:(Cf=n||{})&&(e==="scale"?Eg:Tg):t.style&&!ca(t.style[e])?yg:~e.indexOf("-")?Mg:pa(t,e)},core:{_removeProperty:bs,_getMatrix:Fc}};rn.utils.checkPrefix=er;rn.core.getStyleSaver=kf;(function(i,t,e,n){var s=dn(i+","+t+","+e,function(r){yi[r]=1});dn(t,function(r){Sn.units[r]="deg",Wf[r]=1}),hi[s[13]]=i+","+t,dn(n,function(r){var o=r.split(":");hi[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Sn.units[i]="px"});rn.registerPlugin(Bc);var ue=rn.registerPlugin(Bc)||rn,hS=ue.core.Tween;var lu="160";var Og=0,Yf=1,Fg=2;var Cp=1,Bg=2,wi=3,di=0,Be=1,Fe=2;var Zi=0,br=1,$f=2,Zf=3,Jf=4,zg=5,Rs=100,kg=101,Hg=102,Kf=103,jf=104,Gg=200,Vg=201,Wg=202,Xg=203,Mh=204,bh=205,qg=206,Yg=207,$g=208,Zg=209,Jg=210,Kg=211,jg=212,Qg=213,t_=214,e_=0,n_=1,i_=2,Ya=3,s_=4,r_=5,o_=6,a_=7,Pp=0,l_=1,c_=2,Ji=0,h_=1,u_=2,f_=3,cu=4,d_=5,p_=6;var Ip=300,wr=301,Ar=302,Sh=303,Eh=304,Tl=306,_o=1e3,Kn=1001,xo=1002,_n=1003,Qf=1004;var zc=1005;var Vn=1006,m_=1007;var vo=1008;var Ki=1009,g_=1010,__=1011,hu=1012,Lp=1013,Yi=1014,$i=1015,yo=1016,Dp=1017,Up=1018,Is=1020,x_=1021,jn=1023,v_=1024,y_=1025,Ls=1026,Rr=1027,M_=1028,Np=1029,b_=1030,Op=1031,Fp=1033,kc=33776,Hc=33777,Gc=33778,Vc=33779,td=35840,ed=35841,nd=35842,id=35843,Bp=36196,sd=37492,rd=37496,od=37808,ad=37809,ld=37810,cd=37811,hd=37812,ud=37813,fd=37814,dd=37815,pd=37816,md=37817,gd=37818,_d=37819,xd=37820,vd=37821,Wc=36492,yd=36494,Md=36495,S_=36283,bd=36284,Sd=36285,Ed=36286;var $a=2300,Za=2301,Xc=2302,Td=2400,wd=2401,Ad=2402;var zp=3e3,Ds=3001,E_=3200,T_=3201,kp=0,w_=1,Wn="",be="srgb",Ci="srgb-linear",uu="display-p3",wl="display-p3-linear",Ja="linear",ve="srgb",Ka="rec709",ja="p3";var nr=7680;var Rd=519,A_=512,R_=513,C_=514,Hp=515,P_=516,I_=517,L_=518,D_=519,Cd=35044;var Pd="300 es",Th=1035,Ri=2e3,Qa=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Sr=Math.PI/180,Mo=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function fu(i,t){return(i%t+t)%t}function U_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function N_(i,t,e){return i!==t?(e-i)/(t-i):0}function ho(i,t,e){return(1-e)*i+e*t}function O_(i,t,e,n){return ho(i,t,1-Math.exp(-e*n))}function F_(i,t=1){return t-Math.abs(fu(i,t*2)-t)}function B_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function z_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function k_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function H_(i,t){return i+Math.random()*(t-i)}function G_(i){return i*(.5-Math.random())}function V_(i){i!==void 0&&(Id=i);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function W_(i){return i*Sr}function X_(i){return i*Mo}function wh(i){return(i&i-1)===0&&i!==0}function q_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Y_(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rn={DEG2RAD:Sr,RAD2DEG:Mo,generateUUID:ks,clamp:He,euclideanModulo:fu,mapLinear:U_,inverseLerp:N_,lerp:ho,damp:O_,pingpong:F_,smoothstep:B_,smootherstep:z_,randInt:k_,randFloat:H_,randFloatSpread:G_,seededRandom:V_,degToRad:W_,radToDeg:X_,isPowerOfTwo:wh,ceilPowerOfTwo:q_,floorPowerOfTwo:tl,setQuaternionFromProperEuler:Y_,normalize:mn,denormalize:xr},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],y=s[7],S=s[2],b=s[5],w=s[8];return r[0]=o*_+a*v+l*S,r[3]=o*p+a*x+l*b,r[6]=o*m+a*y+l*w,r[1]=c*_+h*v+u*S,r[4]=c*p+h*x+u*b,r[7]=c*m+h*y+u*w,r[2]=f*_+d*v+g*S,r[5]=f*p+d*x+g*b,r[8]=f*m+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new ne;function Gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $_(){let i=bo("canvas");return i.style.display="block",i}var Ld={};function uo(i){i in Ld||(Ld[i]=!0,console.warn(i))}var Dd=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ud=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_a={[Ci]:{transfer:Ja,primaries:Ka,toReference:i=>i,fromReference:i=>i},[be]:{transfer:ve,primaries:Ka,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[wl]:{transfer:Ja,primaries:ja,toReference:i=>i.applyMatrix3(Ud),fromReference:i=>i.applyMatrix3(Dd)},[uu]:{transfer:ve,primaries:ja,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ud),fromReference:i=>i.applyMatrix3(Dd).convertLinearToSRGB()}},Z_=new Set([Ci,wl]),de={enabled:!0,_workingColorSpace:Ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Z_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=_a[t].toReference,s=_a[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _a[i].primaries},getTransfer:function(i){return i===Wn?Ja:_a[i].transfer}};function Er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,el=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=bo("canvas")),ir.width=t.width,ir.height=t.height;let n=ir.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Er(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Er(e[n]/255)*255):e[n]=Er(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J_=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=ks(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K_=0,Nn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Vn,o=vo,a=jn,l=Ki,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=ks(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ds?be:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ip)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===be?Ds:zp}set encoding(t){uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ds?be:Wn}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ip;Nn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(d+1)/2,S=(m+1)/2,b=(h+f)/4,w=(u+_)/4,I=(g+p)/4;return x>y&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=w/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=I/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(uo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ds?be:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rh=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let S=Math.sqrt(x),b=Math.atan2(S,m*v);p=Math.sin(p*b)/S,a=Math.sin(a*b)/S}let y=a*v;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+_*y,p===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new P,Nd=new Qi,Ke=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),va.subVectors(this.max,ro),sr.subVectors(t.a,ro),rr.subVectors(t.b,ro),or.subVectors(t.c,ro),Gi.subVectors(rr,sr),Vi.subVectors(or,rr),Ss.subVectors(sr,or);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-Ss.z,Ss.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,Ss.z,0,-Ss.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-Ss.y,Ss.x,0];return!Jc(e,sr,rr,or,va)||(e=[1,0,0,0,1,0,0,0,1],!Jc(e,sr,rr,or,va))?!1:(ya.crossVectors(Gi,Vi),e=[ya.x,ya.y,ya.z],Jc(e,sr,rr,or,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,xa=new Ke,sr=new P,rr=new P,or=new P,Gi=new P,Vi=new P,Ss=new P,ro=new P,va=new P,ya=new P,Es=new P;function Jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var j_=new Ke,oo=new P,Kc=new P,ts=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(Kc)),this.expandByPoint(oo.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new P,jc=new P,Ma=new P,Wi=new P,Qc=new P,ba=new P,th=new P,So=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jc.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=Wi.dot(this.direction),l=-Wi.dot(Ma),c=Wi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(Ma,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){Qc.subVectors(e,t),ba.subVectors(n,t),th.crossVectors(Qc,ba);let o=this.direction.dot(th),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(ba.crossVectors(Wi,ba));if(l<0)return null;let c=a*this.direction.dot(Qc.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(th);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q_,t,tx)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(n,Dn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(n,Dn)),Xi.normalize(),Sa.crossVectors(Dn,Xi),s[0]=Xi.x,s[4]=Sa.x,s[8]=Dn.x,s[1]=Xi.y,s[5]=Sa.y,s[9]=Dn.y,s[2]=Xi.z,s[6]=Sa.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],y=n[11],S=n[15],b=s[0],w=s[4],I=s[8],M=s[12],A=s[1],N=s[5],G=s[9],Y=s[13],D=s[2],F=s[6],H=s[10],K=s[14],Q=s[3],j=s[7],rt=s[11],O=s[15];return r[0]=o*b+a*A+l*D+c*Q,r[4]=o*w+a*N+l*F+c*j,r[8]=o*I+a*G+l*H+c*rt,r[12]=o*M+a*Y+l*K+c*O,r[1]=h*b+u*A+f*D+d*Q,r[5]=h*w+u*N+f*F+d*j,r[9]=h*I+u*G+f*H+d*rt,r[13]=h*M+u*Y+f*K+d*O,r[2]=g*b+_*A+p*D+m*Q,r[6]=g*w+_*N+p*F+m*j,r[10]=g*I+_*G+p*H+m*rt,r[14]=g*M+_*Y+p*K+m*O,r[3]=v*b+x*A+y*D+S*Q,r[7]=v*w+x*N+y*F+S*j,r[11]=v*I+x*G+y*H+S*rt,r[15]=v*M+x*Y+y*K+S*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=u*p*c-_*f*c+_*l*d-a*p*d-u*l*m+a*f*m,x=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*m+o*u*m,S=g*u*l-h*_*l-g*a*f+o*_*f+h*a*p-o*u*p,b=e*v+n*x+s*y+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*w,t[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*m+n*l*m)*w,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*w,t[4]=x*w,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*w,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=S*w,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*w,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=l*c,x=l*h,y=l*u,S=n.x,b=n.y,w=n.z;return s[0]=(1-(_+m))*S,s[1]=(d+y)*S,s[2]=(g-x)*S,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+x)*w,s[9]=(p-v)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ri){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,_;if(a===Ri)g=(o+r)*u,_=-2*u;else if(a===Qa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new P,Zn=new Re,Q_=new P(0,0,0),tx=new P(1,1,1),Xi=new P,Sa=new P,Dn=new P,Od=new Re,Fd=new Qi,sl=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sl.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ex=0,Bd=new P,lr=new Qi,Si=new Re,Ea=new P,ao=new P,nx=new P,ix=new Qi,zd=new P(1,0,0),kd=new P(0,1,0),Hd=new P(0,0,1),sx={type:"added"},rx={type:"removed"},cn=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new sl,n=new Qi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ne}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(zd,t)}rotateY(t){return this.rotateOnAxis(kd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zd,t)}translateY(t){return this.translateOnAxis(kd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ao,Ea,this.up):Si.lookAt(Ea,ao,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Si),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(sx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,ix,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new P(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new P,Ei=new P,eh=new P,Ti=new P,cr=new P,hr=new P,Gd=new P,nh=new P,ih=new P,sh=new P,Ta=!1,Ps=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ei.subVectors(n,e),eh.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Ei),l=Jn.dot(eh),c=Ei.dot(Ei),h=Ei.dot(eh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getUV(t,e,n,s,r,o,a,l){return Ta===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ta=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ta===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ta=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),nh.subVectors(t,n);let l=cr.dot(nh),c=hr.dot(nh);if(l<=0&&c<=0)return e.copy(n);ih.subVectors(t,s);let h=cr.dot(ih),u=hr.dot(ih);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);sh.subVectors(t,r);let d=cr.dot(sh),g=hr.dot(sh);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(hr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Gd.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Gd,a);let m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},wa={h:0,s:0,l:0};function rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=fu(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rh(o,r,t+1/3),this.g=rh(o,r,t),this.b=rh(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}copyLinearToSRGB(t){return this.r=Yc(t.r),this.g=Yc(t.g),this.b=Yc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return de.fromWorkingColorSpace(an.copy(this),t),Math.round(He(an.r*255,0,255))*65536+Math.round(He(an.g*255,0,255))*256+Math.round(He(an.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=be){de.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(wa);let n=ho(qi.h,wa.h,e),s=ho(qi.s,wa.s,e),r=ho(qi.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new zt;zt.NAMES=Vp;var ox=0,es=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=br,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=bh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mh&&(n.blendSrc=this.blendSrc),this.blendDst!==bh&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ya&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tn=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new P,Aa=new ft,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cd&&(t.usage=this.usage),t}};var rl=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ol=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}};var ax=0,Gn=new Re,oh=new cn,ur=new P,Un=new Ke,lo=new Ke,Je=new P,Ve=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?ol:rl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Un.min,lo.min),Un.expandByPoint(Je),Je.addVectors(Un.max,lo.max),Un.expandByPoint(Je)):(Un.expandByPoint(lo.min),Un.expandByPoint(lo.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(t,c),Je.add(ur)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new P,h[A]=new P;let u=new P,f=new P,d=new P,g=new ft,_=new ft,p=new ft,m=new P,v=new P;function x(A,N,G){u.fromArray(s,A*3),f.fromArray(s,N*3),d.fromArray(s,G*3),g.fromArray(o,A*2),_.fromArray(o,N*2),p.fromArray(o,G*2),f.sub(u),d.sub(u),_.sub(g),p.sub(g);let Y=1/(_.x*p.y-p.x*_.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(Y),v.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[A].add(m),c[N].add(m),c[G].add(m),h[A].add(v),h[N].add(v),h[G].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let A=0,N=y.length;A<N;++A){let G=y[A],Y=G.start,D=G.count;for(let F=Y,H=Y+D;F<H;F+=3)x(n[F+0],n[F+1],n[F+2])}let S=new P,b=new P,w=new P,I=new P;function M(A){w.fromArray(r,A*3),I.copy(w);let N=c[A];S.copy(N),S.sub(w.multiplyScalar(w.dot(N))).normalize(),b.crossVectors(I,N);let Y=b.dot(h[A])<0?-1:1;l[A*4]=S.x,l[A*4+1]=S.y,l[A*4+2]=S.z,l[A*4+3]=Y}for(let A=0,N=y.length;A<N;++A){let G=y[A],Y=G.start,D=G.count;for(let F=Y,H=Y+D;F<H;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Re,Ts=new So,Ra=new ts,Wd=new P,fr=new P,dr=new P,pr=new P,ah=new P,Ca=new P,Pa=new ft,Ia=new ft,La=new ft,Xd=new P,qd=new P,Yd=new P,Da=new P,Ua=new P,Mt=class extends cn{constructor(t=new Ve,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ah.fromBufferAttribute(u,t),o?Ca.addScaledVector(ah,h):Ca.addScaledVector(ah.sub(e),h))}e.add(Ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Ra.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ra,Wd)===null||Ts.origin.distanceToSquared(Wd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,S=x;y<S;y+=3){let b=a.getX(y),w=a.getX(y+1),I=a.getX(y+2);s=Na(this,m,t,n,c,h,u,b,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);s=Na(this,o,t,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,S=x;y<S;y+=3){let b=y,w=y+1,I=y+2;s=Na(this,m,t,n,c,h,u,b,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=p,x=p+1,y=p+2;s=Na(this,o,t,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lx(i,t,e,n,s,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fr),i.getVertexPosition(l,dr),i.getVertexPosition(c,pr);let h=lx(i,t,e,n,fr,dr,pr,Da);if(h){s&&(Pa.fromBufferAttribute(s,a),Ia.fromBufferAttribute(s,l),La.fromBufferAttribute(s,c),h.uv=Ps.getInterpolation(Da,fr,dr,pr,Pa,Ia,La,new ft)),r&&(Pa.fromBufferAttribute(r,a),Ia.fromBufferAttribute(r,l),La.fromBufferAttribute(r,c),h.uv1=Ps.getInterpolation(Da,fr,dr,pr,Pa,Ia,La,new ft),h.uv2=h.uv1),o&&(Xd.fromBufferAttribute(o,a),qd.fromBufferAttribute(o,l),Yd.fromBufferAttribute(o,c),h.normal=Ps.getInterpolation(Da,fr,dr,pr,Xd,qd,Yd,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Ps.getNormal(fr,dr,pr,u.normal),h.face=u}return h}var Qn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(_,p,m,v,x,y,S,b,w,I,M){let A=y/w,N=S/I,G=y/2,Y=S/2,D=b/2,F=w+1,H=I+1,K=0,Q=0,j=new P;for(let rt=0;rt<H;rt++){let O=rt*N-Y;for(let et=0;et<F;et++){let B=et*A-G;j[_]=B*v,j[p]=O*x,j[m]=D,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[m]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(et/w),u.push(1-rt/I),K+=1}}for(let rt=0;rt<I;rt++)for(let O=0;O<w;O++){let et=f+O+F*rt,B=f+O+F*(rt+1),Z=f+(O+1)+F*(rt+1),q=f+(O+1)+F*rt;l.push(et,B,q),l.push(B,Z,q),Q+=6}a.addGroup(d,Q,M),d+=Q,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Cr(i[e]);for(let s in n)t[s]=n[s]}return t}function cx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wp(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var hx={clone:Cr,merge:gn},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},al=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends al{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,Ch=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new ln(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new ln(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new ln(mr,gr,t,e);a.layers=this.layers,this.add(a);let l=new ln(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new ln(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ll=class extends Nn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ph=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(uo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ds?be:Wn),this.texture=new ll(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Zi});r.uniforms.tEquirect.value=e;let o=new Mt(s,r),a=e.minFilter;return e.minFilter===vo&&(e.minFilter=Vn),new Ch(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},lh=new P,dx=new P,px=new ne,Ai=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lh.subVectors(n,e).cross(dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||px.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new ts,Oa=new P,To=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-d,y-m).normalize(),n[1].setComponents(l+r,f+c,p+d,y+m).normalize(),n[2].setComponents(l+o,f+h,p+g,y+v).normalize(),n[3].setComponents(l-o,f-h,p-g,y-v).normalize(),n[4].setComponents(l-a,f-u,p-_,y-x).normalize(),e===Ri)n[5].setComponents(l+a,f+u,p+_,y+x).normalize();else if(e===Qa)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mx(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var wn=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-v,0),_.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let x=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),b=v+1+c*m;d.push(x,y,b),d.push(y,S,b)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`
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
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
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
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,By=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:gx,alphahash_pars_fragment:_x,alphamap_fragment:xx,alphamap_pars_fragment:vx,alphatest_fragment:yx,alphatest_pars_fragment:Mx,aomap_fragment:bx,aomap_pars_fragment:Sx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:wx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Ux,color_fragment:Nx,color_pars_fragment:Ox,color_pars_vertex:Fx,color_vertex:Bx,common:zx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:$x,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:cv,envmap_vertex:jx,fog_vertex:Qx,fog_pars_vertex:tv,fog_fragment:ev,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:xv,logdepthbuf_fragment:vv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:Sv,map_pars_fragment:Ev,map_particle_fragment:Tv,map_particle_pars_fragment:wv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphcolor_vertex:Cv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Iv,morphtarget_vertex:Lv,normal_fragment_begin:Dv,normal_fragment_maps:Uv,normal_pars_fragment:Nv,normal_pars_vertex:Ov,normal_vertex:Fv,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:kv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Gv,opaque_fragment:Vv,packing:Wv,premultiplied_alpha_fragment:Xv,project_vertex:qv,dithering_fragment:Yv,dithering_pars_fragment:$v,roughnessmap_fragment:Zv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Kv,shadowmap_pars_vertex:jv,shadowmap_vertex:Qv,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:fy,uv_vertex:dy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:_y,backgroundCube_frag:xy,cube_vert:vy,cube_frag:yy,depth_vert:My,depth_frag:by,distanceRGBA_vert:Sy,distanceRGBA_frag:Ey,equirect_vert:Ty,equirect_frag:wy,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Uy,meshnormal_vert:Ny,meshnormal_frag:Oy,meshphong_vert:Fy,meshphong_frag:By,meshphysical_vert:zy,meshphysical_frag:ky,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:$y},pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},fi={basic:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:gn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:gn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:gn([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:gn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:gn([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:gn([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:gn([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:gn([pt.lights,pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};fi.physical={uniforms:gn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Fa={r:0,b:0,g:0};function Zy(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let v=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Tl)?(h===void 0&&(h=new Mt(new Qn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Cr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=de.getTransfer(x.colorSpace)!==ve,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Mt(new wn(2,2),new Ii({name:"BackgroundMaterial",uniforms:Cr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=de.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(Fa,Wp(i)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function Jy(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(D,F,H,K,Q){let j=!1;if(o){let rt=_(K,H,F);c!==rt&&(c=rt,d(c.object)),j=m(D,K,H,Q),j&&v(D,K,H,Q)}else{let rt=F.wireframe===!0;(c.geometry!==K.id||c.program!==H.id||c.wireframe!==rt)&&(c.geometry=K.id,c.program=H.id,c.wireframe=rt,j=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,I(D,F,H,K),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,F,H){let K=H.wireframe===!0,Q=a[D.id];Q===void 0&&(Q={},a[D.id]=Q);let j=Q[F.id];j===void 0&&(j={},Q[F.id]=j);let rt=j[K];return rt===void 0&&(rt=p(f()),j[K]=rt),rt}function p(D){let F=[],H=[],K=[];for(let Q=0;Q<s;Q++)F[Q]=0,H[Q]=0,K[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:K,object:D,attributes:{},index:null}}function m(D,F,H,K){let Q=c.attributes,j=F.attributes,rt=0,O=H.getAttributes();for(let et in O)if(O[et].location>=0){let Z=Q[et],q=j[et];if(q===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),Z===void 0||Z.attribute!==q||q&&Z.data!==q.data)return!0;rt++}return c.attributesNum!==rt||c.index!==K}function v(D,F,H,K){let Q={},j=F.attributes,rt=0,O=H.getAttributes();for(let et in O)if(O[et].location>=0){let Z=j[et];Z===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));let q={};q.attribute=Z,Z&&Z.data&&(q.data=Z.data),Q[et]=q,rt++}c.attributes=Q,c.attributesNum=rt,c.index=K}function x(){let D=c.newAttributes;for(let F=0,H=D.length;F<H;F++)D[F]=0}function y(D){S(D,0)}function S(D,F){let H=c.newAttributes,K=c.enabledAttributes,Q=c.attributeDivisors;H[D]=1,K[D]===0&&(i.enableVertexAttribArray(D),K[D]=1),Q[D]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,F),Q[D]=F)}function b(){let D=c.newAttributes,F=c.enabledAttributes;for(let H=0,K=F.length;H<K;H++)F[H]!==D[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function w(D,F,H,K,Q,j,rt){rt===!0?i.vertexAttribIPointer(D,F,H,Q,j):i.vertexAttribPointer(D,F,H,K,Q,j)}function I(D,F,H,K){if(n.isWebGL2===!1&&(D.isInstancedMesh||K.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Q=K.attributes,j=H.getAttributes(),rt=F.defaultAttributeValues;for(let O in j){let et=j[O];if(et.location>=0){let B=Q[O];if(B===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let Z=B.normalized,q=B.itemSize,ht=e.get(B);if(ht===void 0)continue;let ut=ht.buffer,Tt=ht.type,Ct=ht.bytesPerElement,nt=n.isWebGL2===!0&&(Tt===i.INT||Tt===i.UNSIGNED_INT||B.gpuType===Lp);if(B.isInterleavedBufferAttribute){let Et=B.data,C=Et.stride,V=B.offset;if(Et.isInstancedInterleavedBuffer){for(let J=0;J<et.locationSize;J++)S(et.location+J,Et.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let J=0;J<et.locationSize;J++)y(et.location+J);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let J=0;J<et.locationSize;J++)w(et.location+J,q/et.locationSize,Tt,Z,C*Ct,(V+q/et.locationSize*J)*Ct,nt)}else{if(B.isInstancedBufferAttribute){for(let Et=0;Et<et.locationSize;Et++)S(et.location+Et,B.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Et=0;Et<et.locationSize;Et++)y(et.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Et=0;Et<et.locationSize;Et++)w(et.location+Et,q/et.locationSize,Tt,Z,q*Ct,q/et.locationSize*Et*Ct,nt)}}else if(rt!==void 0){let Z=rt[O];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(et.location,Z);break;case 3:i.vertexAttrib3fv(et.location,Z);break;case 4:i.vertexAttrib4fv(et.location,Z);break;default:i.vertexAttrib1fv(et.location,Z)}}}}b()}function M(){G();for(let D in a){let F=a[D];for(let H in F){let K=F[H];for(let Q in K)g(K[Q].object),delete K[Q];delete F[H]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;let F=a[D.id];for(let H in F){let K=F[H];for(let Q in K)g(K[Q].object),delete K[Q];delete F[H]}delete a[D.id]}function N(D){for(let F in a){let H=a[F];if(H[D.id]===void 0)continue;let K=H[D.id];for(let Q in K)g(K[Q].object),delete K[Q];delete H[D.id]}}function G(){Y(),h=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:G,resetDefaultState:Y,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function Ky(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function jy(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,y=o||t.has("OES_texture_float"),S=x&&y,b=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:S,maxSamples:b}}function Qy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ai,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,x=v*4,y=m.clippingState||null;l.value=y,y=h(g,f,x,d);for(let S=0;S!==x;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function t1(i){let t=new WeakMap;function e(o,a){return a===Sh?o.mapping=wr:a===Eh&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sh||a===Eh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ph(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cl=class extends al{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vr=4,$d=[.125,.215,.35,.446,.526,.582],Cs=20,ch=new cl,Zd=new zt,hh=null,uh=0,fh=0,As=(1+Math.sqrt(5))/2,_r=1/As,Jd=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,As,_r),new P(0,As,-_r),new P(_r,0,As),new P(-_r,0,As),new P(As,_r,0),new P(-As,_r,0)],Pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,fh),t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:yo,format:jn,colorSpace:Ci,depthBuffer:!1},s=Kd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=n1(r,t,e)}return s}_compileMaterial(t){let e=new Mt(this._lodPlanes[0],t);this._renderer.compile(e,ch)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Zd),h.toneMapping=Ji,h.autoClear=!1;let d=new Tn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new Mt(new Qn,d),_=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(Zd),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let x=this._cubeSize;Ba(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Jd[(s-1)%Jd.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Cs;p>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Cs}`);let m=[],v=0;for(let w=0;w<Cs;++w){let I=w/_,M=Math.exp(-I*I/2);m.push(M),w===0?v+=M:w<p&&(v+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[s],S=3*y*(s>x-vr?s-x+vr:0),b=4*(this._cubeSize-y);Ba(e,S,b,3*y,2*y),l.setRenderTarget(e),l.render(u,ch)}};function e1(i){let t=[],e=[],n=[],s=i,r=i-vr+1+$d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vr?l=$d[o-i+vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),x=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,I=b>2?0:-1,M=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];v.set(M,_*g*b),x.set(f,p*g*b);let A=[b,b,b,b,b,b];y.set(A,m*g*b)}let S=new Ve;S.setAttribute("position",new Ge(v,_)),S.setAttribute("uv",new Ge(x,p)),S.setAttribute("faceIndex",new Ge(y,m)),t.push(S),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kd(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function n1(i,t,e){let n=new Float32Array(Cs),s=new P(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function jd(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Qd(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function i1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sh||l===Eh,h=l===wr||l===Ar;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Pr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Pr(i));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function s1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){let S=v[x+0],b=v[x+1],w=v[x+2];f.push(S,b,b,w,w,S)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let S=x+0,b=x+1,w=x+2;f.push(S,b,b,w,w,S)}}else return;let p=new(Gp(f)?ol:rl)(f,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o1(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),e.update(g,r,1)}function u(d,g,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,d*l,_),e.update(g,r,_)}function f(d,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,_);let m=0;for(let v=0;v<_;v++)m+=g[v];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function a1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,t){return i[0]-t[0]}function c1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function h1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Se,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==g){let D=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],I=0;v===!0&&(I=1),x===!0&&(I=2),y===!0&&(I=3);let M=h.attributes.position.count*I,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let N=new Float32Array(M*A*4*g),G=new il(N,M,A,g);G.type=$i,G.needsUpdate=!0;let Y=I*4;for(let F=0;F<g;F++){let H=S[F],K=b[F],Q=w[F],j=M*A*4*F;for(let rt=0;rt<H.count;rt++){let O=rt*Y;v===!0&&(o.fromBufferAttribute(H,rt),N[j+O+0]=o.x,N[j+O+1]=o.y,N[j+O+2]=o.z,N[j+O+3]=0),x===!0&&(o.fromBufferAttribute(K,rt),N[j+O+4]=o.x,N[j+O+5]=o.y,N[j+O+6]=o.z,N[j+O+7]=0),y===!0&&(o.fromBufferAttribute(Q,rt),N[j+O+8]=o.x,N[j+O+9]=o.y,N[j+O+10]=o.z,N[j+O+11]=Q.itemSize===4?o.w:1)}}_={count:g,texture:G,size:new ft(M,A)},r.set(h,_),h.addEventListener("dispose",D)}let p=0;for(let v=0;v<f.length;v++)p+=f[v];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let y=g[x];y[0]=x,y[1]=f[x]}g.sort(c1);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(l1);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let y=a[x],S=y[0],b=y[1];S!==Number.MAX_SAFE_INTEGER&&b?(_&&h.getAttribute("morphTarget"+x)!==_[S]&&h.setAttribute("morphTarget"+x,_[S]),p&&h.getAttribute("morphNormal"+x)!==p[S]&&h.setAttribute("morphNormal"+x,p[S]),s[x]=b,m+=b):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function u1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var hl=class extends Nn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ls,h!==Ls&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=Yi),n===void 0&&h===Rr&&(n=Is),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qp=new Nn,Yp=new hl(1,1);Yp.compareFunction=Hp;var $p=new il,Zp=new Rh,Jp=new ll,tp=[],ep=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tp[s];if(r===void 0&&(r=new Float32Array(s),tp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),Xe(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),Xe(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),Xe(e,n)}}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Yp:qp;e.setTexture2D(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zp,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jp,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$p,s)}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return E1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,t){i.uniform1fv(this.addr,t)}function D1(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function U1(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function N1(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F1(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B1(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function H1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function W1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function q1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qp,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function K1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return O1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}var Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}},Dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function rp(i,t){i.seq.push(t),i.map[t.id]=t}function j1(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rp(e,c===void 0?new Ih(a,i,t):new Lh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Dh(a),rp(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);j1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q1=37297,tM=0;function eM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function nM(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===ja&&e===Ka?n="LinearDisplayP3ToLinearSRGB":t===Ka&&e===ja&&(n="LinearSRGBToLinearDisplayP3"),i){case Ci:case wl:return[n,"LinearTransferOETF"];case be:case uu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+eM(i.getShaderSource(t),o)}else return s}function iM(i,t){let e=nM(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sM(i,t){let e;switch(t){case h_:e="Linear";break;case u_:e="Reinhard";break;case f_:e="OptimizedCineon";break;case cu:e="ACESFilmic";break;case p_:e="AgX";break;case d_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(yr).join(`
`)}function oM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(yr).join(`
`)}function aM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yr(i){return i!==""}function lp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(cM,uM)}var hM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uM(i,t){let e=jt[t];if(e===void 0){let n=hM.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uh(e)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(fM,dM)}function dM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function mM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Ar:t="ENVMAP_TYPE_CUBE";break;case Tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function _M(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pp:t="ENVMAP_BLENDING_MULTIPLY";break;case l_:t="ENVMAP_BLENDING_MIX";break;case c_:t="ENVMAP_BLENDING_ADD";break}return t}function xM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pM(e),c=mM(e),h=gM(e),u=_M(e),f=xM(e),d=e.isWebGL2?"":rM(e),g=oM(e),_=aM(r),p=s.createProgram(),m,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(yr).join(`
`),m.length>0&&(m+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(yr).join(`
`),v.length>0&&(v+=`
`)):(m=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),v=[d,up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?sM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,iM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=Uh(o),o=lp(o,e),o=cp(o,e),a=Uh(a),a=lp(a,e),a=cp(a,e),o=hp(o),a=hp(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+m+o,S=x+v+a,b=op(s,s.VERTEX_SHADER,y),w=op(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(G){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(b).trim(),F=s.getShaderInfoLog(w).trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{let Q=ap(s,b,"vertex"),j=ap(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+Q+`
`+j)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(D===""||F==="")&&(K=!1);K&&(G.diagnostics={runnable:H,programLog:Y,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:v}})}s.deleteShader(b),s.deleteShader(w),M=new Tr(s,p),A=lM(s,p)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Q1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var yM=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=yM++,this.code=t,this.usedTimes=0}};function MM(i,t,e,n,s,r,o){let a=new Eo,l=new Nh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,A,N,G,Y){let D=G.fog,F=Y.geometry,H=M.isMeshStandardMaterial?G.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),Q=K&&K.mapping===Tl?K.image.height:null,j=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=rt!==void 0?rt.length:0,et=0;F.morphAttributes.position!==void 0&&(et=1),F.morphAttributes.normal!==void 0&&(et=2),F.morphAttributes.color!==void 0&&(et=3);let B,Z,q,ht;if(j){let un=fi[j];B=un.vertexShader,Z=un.fragmentShader}else B=M.vertexShader,Z=M.fragmentShader,l.update(M),q=l.getVertexShaderID(M),ht=l.getFragmentShaderID(M);let ut=i.getRenderTarget(),Tt=Y.isInstancedMesh===!0,Ct=Y.isBatchedMesh===!0,nt=!!M.map,Et=!!M.matcap,C=!!K,V=!!M.aoMap,J=!!M.lightMap,ct=!!M.bumpMap,tt=!!M.normalMap,At=!!M.displacementMap,gt=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,z=M.anisotropy>0,ot=M.clearcoat>0,at=M.iridescence>0,it=M.sheen>0,Rt=M.transmission>0,mt=z&&!!M.anisotropyMap,yt=ot&&!!M.clearcoatMap,Lt=ot&&!!M.clearcoatNormalMap,Xt=ot&&!!M.clearcoatRoughnessMap,lt=at&&!!M.iridescenceMap,re=at&&!!M.iridescenceThicknessMap,qt=it&&!!M.sheenColorMap,Yt=it&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,Pt=!!M.specularColorMap,Kt=!!M.specularIntensityMap,fe=Rt&&!!M.transmissionMap,Pe=Rt&&!!M.thicknessMap,te=!!M.gradientMap,dt=!!M.alphaMap,U=M.alphaTest>0,_t=!!M.alphaHash,xt=!!M.extensions,kt=!!F.attributes.uv1,Ft=!!F.attributes.uv2,me=!!F.attributes.uv3,ge=Ji;return M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ge=i.toneMapping),{isWebGL2:h,shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:B,fragmentShader:Z,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:ht,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ct,instancing:Tt,instancingColor:Tt&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ci,map:nt,matcap:Et,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:Q,aoMap:V,lightMap:J,bumpMap:ct,normalMap:tt,displacementMap:f&&At,emissiveMap:gt,normalMapObjectSpace:tt&&M.normalMapType===w_,normalMapTangentSpace:tt&&M.normalMapType===kp,metalnessMap:T,roughnessMap:E,anisotropy:z,anisotropyMap:mt,clearcoat:ot,clearcoatMap:yt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Xt,iridescence:at,iridescenceMap:lt,iridescenceThicknessMap:re,sheen:it,sheenColorMap:qt,sheenRoughnessMap:Yt,specularMap:Nt,specularColorMap:Pt,specularIntensityMap:Kt,transmission:Rt,transmissionMap:fe,thicknessMap:Pe,gradientMap:te,opaque:M.transparent===!1&&M.blending===br,alphaMap:dt,alphaTest:U,alphaHash:_t,combine:M.combine,mapUv:nt&&_(M.map.channel),aoMapUv:V&&_(M.aoMap.channel),lightMapUv:J&&_(M.lightMap.channel),bumpMapUv:ct&&_(M.bumpMap.channel),normalMapUv:tt&&_(M.normalMap.channel),displacementMapUv:At&&_(M.displacementMap.channel),emissiveMapUv:gt&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:E&&_(M.roughnessMap.channel),anisotropyMapUv:mt&&_(M.anisotropyMap.channel),clearcoatMapUv:yt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&_(M.sheenRoughnessMap.channel),specularMapUv:Nt&&_(M.specularMap.channel),specularColorMapUv:Pt&&_(M.specularColorMap.channel),specularIntensityMapUv:Kt&&_(M.specularIntensityMap.channel),transmissionMapUv:fe&&_(M.transmissionMap.channel),thicknessMapUv:Pe&&_(M.thicknessMap.channel),alphaMapUv:dt&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Ft,vertexUv3s:me,pointsUvs:Y.isPoints===!0&&!!F.attributes.uv&&(nt||dt),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:et,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,useLegacyLights:i._useLegacyLights,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fe,flipSided:M.side===Be,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:xt&&M.extensions.derivatives===!0,extensionFragDepth:xt&&M.extensions.fragDepth===!0,extensionDrawBuffers:xt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)A.push(N),A.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(v(A,M),x(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function v(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function x(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let A=g[M.type],N;if(A){let G=fi[A];N=hx.clone(G.uniforms)}else N=M.uniforms;return N}function S(M,A){let N;for(let G=0,Y=c.length;G<Y;G++){let D=c[G];if(D.cacheKey===A){N=D,++N.usedTimes;break}}return N===void 0&&(N=new vM(i,A,M,r),c.push(N)),N}function b(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:I}}function bM(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function SM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,_,p){let m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||SM),n.length>1&&n.sort(f||fp),s.length>1&&s.sort(f||fp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function EM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dp,i.set(n,[o])):s>=r.length?(o=new dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var AM=0;function RM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i,t){let e=new TM,n=wM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,o=new Re,a=new Re;function l(h,u){let f=0,d=0,g=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let _=0,p=0,m=0,v=0,x=0,y=0,S=0,b=0,w=0,I=0,M=0;h.sort(RM);let A=u===!0?Math.PI:1;for(let G=0,Y=h.length;G<Y;G++){let D=h[G],F=D.color,H=D.intensity,K=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=F.r*H*A,d+=F.g*H*A,g+=F.b*H*A;else if(D.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(D.sh.coefficients[j],H);M++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){let rt=D.shadow,O=n.get(D);O.shadowBias=rt.bias,O.shadowNormalBias=rt.normalBias,O.shadowRadius=rt.radius,O.shadowMapSize=rt.mapSize,s.directionalShadow[_]=O,s.directionalShadowMap[_]=Q,s.directionalShadowMatrix[_]=D.shadow.matrix,y++}s.directional[_]=j,_++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(H*A),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,s.spot[m]=j;let rt=D.shadow;if(D.map&&(s.spotLightMap[w]=D.map,w++,rt.updateMatrices(D),D.castShadow&&I++),s.spotLightMatrix[m]=rt.matrix,D.castShadow){let O=n.get(D);O.shadowBias=rt.bias,O.shadowNormalBias=rt.normalBias,O.shadowRadius=rt.radius,O.shadowMapSize=rt.mapSize,s.spotShadow[m]=O,s.spotShadowMap[m]=Q,b++}m++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),s.rectArea[v]=j,v++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*A),j.distance=D.distance,j.decay=D.decay,D.castShadow){let rt=D.shadow,O=n.get(D);O.shadowBias=rt.bias,O.shadowNormalBias=rt.normalBias,O.shadowRadius=rt.radius,O.shadowMapSize=rt.mapSize,O.shadowCameraNear=rt.camera.near,O.shadowCameraFar=rt.camera.far,s.pointShadow[p]=O,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=D.shadow.matrix,S++}s.point[p]=j,p++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(H*A),j.groundColor.copy(D.groundColor).multiplyScalar(H*A),s.hemi[x]=j,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==_||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==v||N.hemiLength!==x||N.numDirectionalShadows!==y||N.numPointShadows!==S||N.numSpotShadows!==b||N.numSpotMaps!==w||N.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=v,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=b+w-I,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=M,N.directionalLength=_,N.pointLength=p,N.spotLength=m,N.rectAreaLength=v,N.hemiLength=x,N.numDirectionalShadows=y,N.numPointShadows=S,N.numSpotShadows=b,N.numSpotMaps=w,N.numLightProbes=M,s.version=AM++)}function c(h,u){let f=0,d=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let y=h[v];if(y.isDirectionalLight){let S=s.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let S=s.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(y.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let S=s.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=s.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function pp(i,t){let e=new CM(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PM(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new pp(i,t),e.set(r,[l])):o>=a.length?(l=new pp(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fh=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bh=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LM=`uniform sampler2D shadow_pass;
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
}`;function DM(i,t,e){let n=new To,s=new ft,r=new ft,o=new Se,a=new Fh({depthPacking:T_}),l=new Bh,c={},h=e.maxTextureSize,u={[di]:Be,[Be]:di,[Fe]:Fe},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:IM,fragmentShader:LM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cp;let m=this.type;this.render=function(b,w,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Zi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=m!==wi&&this.type===wi,D=m===wi&&this.type!==wi;for(let F=0,H=b.length;F<H;F++){let K=b[F],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let j=Q.getFrameExtents();if(s.multiply(j),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,Q.mapSize.y=r.y)),Q.map===null||Y===!0||D===!0){let O=this.type!==wi?{minFilter:_n,magFilter:_n}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Pi(s.x,s.y,O),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let rt=Q.getViewportCount();for(let O=0;O<rt;O++){let et=Q.getViewport(O);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),G.viewport(o),Q.updateMatrices(K,O),n=Q.getFrustum(),y(w,I,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===wi&&v(Q,I),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,A,N)};function v(b,w){let I=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,I,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,I,d,_,null)}function x(b,w,I,M){let A=null,N=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)A=N;else if(A=I.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let G=A.uuid,Y=w.uuid,D=c[G];D===void 0&&(D={},c[G]=D);let F=D[Y];F===void 0&&(F=A.clone(),D[Y]=F,w.addEventListener("dispose",S)),A=F}if(A.visible=w.visible,A.wireframe=w.wireframe,M===wi?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=I}return A}function y(b,w,I,M,A){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===wi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let Y=t.update(b),D=b.material;if(Array.isArray(D)){let F=Y.groups;for(let H=0,K=F.length;H<K;H++){let Q=F[H],j=D[Q.materialIndex];if(j&&j.visible){let rt=x(b,j,M,A);b.onBeforeShadow(i,b,w,I,Y,rt,Q),i.renderBufferDirect(I,null,Y,rt,b,Q),b.onAfterShadow(i,b,w,I,Y,rt,Q)}}}else if(D.visible){let F=x(b,D,M,A);b.onBeforeShadow(i,b,w,I,Y,F,null),i.renderBufferDirect(I,null,Y,F,b,null),b.onAfterShadow(i,b,w,I,Y,F,null)}}let G=b.children;for(let Y=0,D=G.length;Y<D;Y++)y(G[Y],w,I,M,A)}function S(b){b.target.removeEventListener("dispose",S);for(let I in c){let M=c[I],A=b.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function UM(i,t,e){let n=e.isWebGL2;function s(){let U=!1,_t=new Se,xt=null,kt=new Se(0,0,0,0);return{setMask:function(Ft){xt!==Ft&&!U&&(i.colorMask(Ft,Ft,Ft,Ft),xt=Ft)},setLocked:function(Ft){U=Ft},setClear:function(Ft,me,ge,Ye,un){un===!0&&(Ft*=Ye,me*=Ye,ge*=Ye),_t.set(Ft,me,ge,Ye),kt.equals(_t)===!1&&(i.clearColor(Ft,me,ge,Ye),kt.copy(_t))},reset:function(){U=!1,xt=null,kt.set(-1,0,0,0)}}}function r(){let U=!1,_t=null,xt=null,kt=null;return{setTest:function(Ft){Ft?Ct(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!U&&(i.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(xt!==Ft){switch(Ft){case e_:i.depthFunc(i.NEVER);break;case n_:i.depthFunc(i.ALWAYS);break;case i_:i.depthFunc(i.LESS);break;case Ya:i.depthFunc(i.LEQUAL);break;case s_:i.depthFunc(i.EQUAL);break;case r_:i.depthFunc(i.GEQUAL);break;case o_:i.depthFunc(i.GREATER);break;case a_:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ft}},setLocked:function(Ft){U=Ft},setClear:function(Ft){kt!==Ft&&(i.clearDepth(Ft),kt=Ft)},reset:function(){U=!1,_t=null,xt=null,kt=null}}}function o(){let U=!1,_t=null,xt=null,kt=null,Ft=null,me=null,ge=null,Ye=null,un=null;return{setTest:function(_e){U||(_e?Ct(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!U&&(i.stencilMask(_e),_t=_e)},setFunc:function(_e,fn,oi){(xt!==_e||kt!==fn||Ft!==oi)&&(i.stencilFunc(_e,fn,oi),xt=_e,kt=fn,Ft=oi)},setOp:function(_e,fn,oi){(me!==_e||ge!==fn||Ye!==oi)&&(i.stencilOp(_e,fn,oi),me=_e,ge=fn,Ye=oi)},setLocked:function(_e){U=_e},setClear:function(_e){un!==_e&&(i.clearStencil(_e),un=_e)},reset:function(){U=!1,_t=null,xt=null,kt=null,Ft=null,me=null,ge=null,Ye=null,un=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,_=[],p=null,m=!1,v=null,x=null,y=null,S=null,b=null,w=null,I=null,M=new zt(0,0,0),A=0,N=!1,G=null,Y=null,D=null,F=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,j=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Q=j>=1):rt.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Q=j>=2);let O=null,et={},B=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),q=new Se().fromArray(B),ht=new Se().fromArray(Z);function ut(U,_t,xt,kt){let Ft=new Uint8Array(4),me=i.createTexture();i.bindTexture(U,me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<xt;ge++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(_t+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return me}let Tt={};Tt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Tt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ct(i.DEPTH_TEST),l.setFunc(Ya),gt(!1),T(Yf),Ct(i.CULL_FACE),tt(Zi);function Ct(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function nt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Et(U,_t){return d[U]!==_t?(i.bindFramebuffer(U,_t),d[U]=_t,n&&(U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function C(U,_t){let xt=_,kt=!1;if(U)if(xt=g.get(_t),xt===void 0&&(xt=[],g.set(_t,xt)),U.isWebGLMultipleRenderTargets){let Ft=U.texture;if(xt.length!==Ft.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ge=Ft.length;me<ge;me++)xt[me]=i.COLOR_ATTACHMENT0+me;xt.length=Ft.length,kt=!0}}else xt[0]!==i.COLOR_ATTACHMENT0&&(xt[0]=i.COLOR_ATTACHMENT0,kt=!0);else xt[0]!==i.BACK&&(xt[0]=i.BACK,kt=!0);kt&&(e.isWebGL2?i.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function V(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let J={[Rs]:i.FUNC_ADD,[kg]:i.FUNC_SUBTRACT,[Hg]:i.FUNC_REVERSE_SUBTRACT};if(n)J[Kf]=i.MIN,J[jf]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(J[Kf]=U.MIN_EXT,J[jf]=U.MAX_EXT)}let ct={[Gg]:i.ZERO,[Vg]:i.ONE,[Wg]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[Jg]:i.SRC_ALPHA_SATURATE,[$g]:i.DST_COLOR,[qg]:i.DST_ALPHA,[Xg]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Zg]:i.ONE_MINUS_DST_COLOR,[Yg]:i.ONE_MINUS_DST_ALPHA,[Kg]:i.CONSTANT_COLOR,[jg]:i.ONE_MINUS_CONSTANT_COLOR,[Qg]:i.CONSTANT_ALPHA,[t_]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(U,_t,xt,kt,Ft,me,ge,Ye,un,_e){if(U===Zi){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Ct(i.BLEND),m=!0),U!==zg){if(U!==v||_e!==N){if((x!==Rs||b!==Rs)&&(i.blendEquation(i.FUNC_ADD),x=Rs,b=Rs),_e)switch(U){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFunc(i.ONE,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,w=null,I=null,M.set(0,0,0),A=0,v=U,N=_e}return}Ft=Ft||_t,me=me||xt,ge=ge||kt,(_t!==x||Ft!==b)&&(i.blendEquationSeparate(J[_t],J[Ft]),x=_t,b=Ft),(xt!==y||kt!==S||me!==w||ge!==I)&&(i.blendFuncSeparate(ct[xt],ct[kt],ct[me],ct[ge]),y=xt,S=kt,w=me,I=ge),(Ye.equals(M)===!1||un!==A)&&(i.blendColor(Ye.r,Ye.g,Ye.b,un),M.copy(Ye),A=un),v=U,N=!1}function At(U,_t){U.side===Fe?nt(i.CULL_FACE):Ct(i.CULL_FACE);let xt=U.side===Be;_t&&(xt=!xt),gt(xt),U.blending===br&&U.transparent===!1?tt(Zi):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let kt=U.stencilWrite;c.setTest(kt),kt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){G!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),G=U)}function T(U){U!==Og?(Ct(i.CULL_FACE),U!==Y&&(U===Yf?i.cullFace(i.BACK):U===Fg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),Y=U}function E(U){U!==D&&(Q&&i.lineWidth(U),D=U)}function z(U,_t,xt){U?(Ct(i.POLYGON_OFFSET_FILL),(F!==_t||H!==xt)&&(i.polygonOffset(_t,xt),F=_t,H=xt)):nt(i.POLYGON_OFFSET_FILL)}function ot(U){U?Ct(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function at(U){U===void 0&&(U=i.TEXTURE0+K-1),O!==U&&(i.activeTexture(U),O=U)}function it(U,_t,xt){xt===void 0&&(O===null?xt=i.TEXTURE0+K-1:xt=O);let kt=et[xt];kt===void 0&&(kt={type:void 0,texture:void 0},et[xt]=kt),(kt.type!==U||kt.texture!==_t)&&(O!==xt&&(i.activeTexture(xt),O=xt),i.bindTexture(U,_t||Tt[U]),kt.type=U,kt.texture=_t)}function Rt(){let U=et[O];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function mt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function fe(U){ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function Pe(U,_t){let xt=u.get(_t);xt===void 0&&(xt=new WeakMap,u.set(_t,xt));let kt=xt.get(U);kt===void 0&&(kt=i.getUniformBlockIndex(_t,U.name),xt.set(U,kt))}function te(U,_t){let kt=u.get(_t).get(U);h.get(_t)!==kt&&(i.uniformBlockBinding(_t,kt,U.__bindingPointIndex),h.set(_t,kt))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},O=null,et={},d={},g=new WeakMap,_=[],p=null,m=!1,v=null,x=null,y=null,S=null,b=null,w=null,I=null,M=new zt(0,0,0),A=0,N=!1,G=null,Y=null,D=null,F=null,H=null,q.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ct,disable:nt,bindFramebuffer:Et,drawBuffers:C,useProgram:V,setBlending:tt,setMaterial:At,setFlipSided:gt,setCullFace:T,setLineWidth:E,setPolygonOffset:z,setScissorTest:ot,activeTexture:at,bindTexture:it,unbindTexture:Rt,compressedTexImage2D:mt,compressedTexImage3D:yt,texImage2D:Nt,texImage3D:Pt,updateUBOMapping:Pe,uniformBlockBinding:te,texStorage2D:qt,texStorage3D:Yt,texSubImage2D:Lt,texSubImage3D:Xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:re,scissor:Kt,viewport:fe,reset:dt}}function NM(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return d?new OffscreenCanvas(T,E):bo("canvas")}function _(T,E,z,ot){let at=1;if((T.width>ot||T.height>ot)&&(at=ot/Math.max(T.width,T.height)),at<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let it=E?tl:Math.floor,Rt=it(at*T.width),mt=it(at*T.height);u===void 0&&(u=g(Rt,mt));let yt=z?g(Rt,mt):u;return yt.width=Rt,yt.height=mt,yt.getContext("2d").drawImage(T,0,0,Rt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Rt+"x"+mt+")."),yt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return wh(T.width)&&wh(T.height)}function m(T){return a?!1:T.wrapS!==Kn||T.wrapT!==Kn||T.minFilter!==_n&&T.minFilter!==Vn}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==_n&&T.minFilter!==Vn}function x(T){i.generateMipmap(T)}function y(T,E,z,ot,at=!1){if(a===!1)return E;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let it=E;if(E===i.RED&&(z===i.FLOAT&&(it=i.R32F),z===i.HALF_FLOAT&&(it=i.R16F),z===i.UNSIGNED_BYTE&&(it=i.R8)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.R8UI),z===i.UNSIGNED_SHORT&&(it=i.R16UI),z===i.UNSIGNED_INT&&(it=i.R32UI),z===i.BYTE&&(it=i.R8I),z===i.SHORT&&(it=i.R16I),z===i.INT&&(it=i.R32I)),E===i.RG&&(z===i.FLOAT&&(it=i.RG32F),z===i.HALF_FLOAT&&(it=i.RG16F),z===i.UNSIGNED_BYTE&&(it=i.RG8)),E===i.RGBA){let Rt=at?Ja:de.getTransfer(ot);z===i.FLOAT&&(it=i.RGBA32F),z===i.HALF_FLOAT&&(it=i.RGBA16F),z===i.UNSIGNED_BYTE&&(it=Rt===ve?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function S(T,E,z){return v(T,z)===!0||T.isFramebufferTexture&&T.minFilter!==_n&&T.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function b(T){return T===_n||T===Qf||T===zc?i.NEAREST:i.LINEAR}function w(T){let E=T.target;E.removeEventListener("dispose",w),M(E),E.isVideoTexture&&h.delete(E)}function I(T){let E=T.target;E.removeEventListener("dispose",I),N(E)}function M(T){let E=n.get(T);if(E.__webglInit===void 0)return;let z=T.source,ot=f.get(z);if(ot){let at=ot[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&A(T),Object.keys(ot).length===0&&f.delete(z)}n.remove(T)}function A(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let z=T.source,ot=f.get(z);delete ot[E.__cacheKey],o.memory.textures--}function N(T){let E=T.texture,z=n.get(T),ot=n.get(E);if(ot.__webglTexture!==void 0&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(z.__webglFramebuffer[at]))for(let it=0;it<z.__webglFramebuffer[at].length;it++)i.deleteFramebuffer(z.__webglFramebuffer[at][it]);else i.deleteFramebuffer(z.__webglFramebuffer[at]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[at])}else{if(Array.isArray(z.__webglFramebuffer))for(let at=0;at<z.__webglFramebuffer.length;at++)i.deleteFramebuffer(z.__webglFramebuffer[at]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let at=0;at<z.__webglColorRenderbuffer.length;at++)z.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[at]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let at=0,it=E.length;at<it;at++){let Rt=n.get(E[at]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(E[at])}n.remove(E),n.remove(T)}let G=0;function Y(){G=0}function D(){let T=G;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function F(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function H(T,E){let z=n.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let ot=T.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,T,E);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function K(T,E){let z=n.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Q(T,E){let z=n.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function j(T,E){let z=n.get(T);if(T.version>0&&z.__version!==T.version){ht(z,T,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let rt={[_o]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},O={[_n]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[m_]:i.LINEAR_MIPMAP_NEAREST,[vo]:i.LINEAR_MIPMAP_LINEAR},et={[A_]:i.NEVER,[D_]:i.ALWAYS,[R_]:i.LESS,[Hp]:i.LEQUAL,[C_]:i.EQUAL,[L_]:i.GEQUAL,[P_]:i.GREATER,[I_]:i.NOTEQUAL};function B(T,E,z){if(z?(i.texParameteri(T,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,rt[E.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,O[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,O[E.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==Kn||E.wrapT!==Kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,b(E.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,b(E.minFilter)),E.minFilter!==_n&&E.minFilter!==Vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ot=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===_n||E.minFilter!==zc&&E.minFilter!==vo||E.type===$i&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===yo&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(T,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function Z(T,E){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",w));let ot=E.source,at=f.get(ot);at===void 0&&(at={},f.set(ot,at));let it=F(E);if(it!==T.__cacheKey){at[it]===void 0&&(at[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),at[it].usedTimes++;let Rt=at[T.__cacheKey];Rt!==void 0&&(at[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&A(E)),T.__cacheKey=it,T.__webglTexture=at[it].texture}return z}function q(T,E,z){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let at=Z(T,E),it=E.source;e.bindTexture(ot,T.__webglTexture,i.TEXTURE0+z);let Rt=n.get(it);if(it.version!==Rt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let mt=de.getPrimaries(de.workingColorSpace),yt=E.colorSpace===Wn?null:de.getPrimaries(E.colorSpace),Lt=E.colorSpace===Wn||mt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Xt=m(E)&&p(E.image)===!1,lt=_(E.image,Xt,!1,s.maxTextureSize);lt=gt(E,lt);let re=p(lt)||a,qt=r.convert(E.format,E.colorSpace),Yt=r.convert(E.type),Nt=y(E.internalFormat,qt,Yt,E.colorSpace,E.isVideoTexture);B(ot,E,re);let Pt,Kt=E.mipmaps,fe=a&&E.isVideoTexture!==!0&&Nt!==Bp,Pe=Rt.__version===void 0||at===!0,te=S(E,lt,re);if(E.isDepthTexture)Nt=i.DEPTH_COMPONENT,a?E.type===$i?Nt=i.DEPTH_COMPONENT32F:E.type===Yi?Nt=i.DEPTH_COMPONENT24:E.type===Is?Nt=i.DEPTH24_STENCIL8:Nt=i.DEPTH_COMPONENT16:E.type===$i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ls&&Nt===i.DEPTH_COMPONENT&&E.type!==hu&&E.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Yi,Yt=r.convert(E.type)),E.format===Rr&&Nt===i.DEPTH_COMPONENT&&(Nt=i.DEPTH_STENCIL,E.type!==Is&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Is,Yt=r.convert(E.type))),Pe&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,qt,Yt,null));else if(E.isDataTexture)if(Kt.length>0&&re){fe&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Nt,Kt[0].width,Kt[0].height);for(let dt=0,U=Kt.length;dt<U;dt++)Pt=Kt[dt],fe?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,qt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Nt,Pt.width,Pt.height,0,qt,Yt,Pt.data);E.generateMipmaps=!1}else fe?(Pe&&e.texStorage2D(i.TEXTURE_2D,te,Nt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,qt,Yt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,qt,Yt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){fe&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Nt,Kt[0].width,Kt[0].height,lt.depth);for(let dt=0,U=Kt.length;dt<U;dt++)Pt=Kt[dt],E.format!==jn?qt!==null?fe?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,lt.depth,qt,Pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Pt.width,Pt.height,lt.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,lt.depth,qt,Yt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Pt.width,Pt.height,lt.depth,0,qt,Yt,Pt.data)}else{fe&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Nt,Kt[0].width,Kt[0].height);for(let dt=0,U=Kt.length;dt<U;dt++)Pt=Kt[dt],E.format!==jn?qt!==null?fe?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,qt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Nt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,qt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Nt,Pt.width,Pt.height,0,qt,Yt,Pt.data)}else if(E.isDataArrayTexture)fe?(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,Nt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,qt,Yt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,qt,Yt,lt.data);else if(E.isData3DTexture)fe?(Pe&&e.texStorage3D(i.TEXTURE_3D,te,Nt,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,qt,Yt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,qt,Yt,lt.data);else if(E.isFramebufferTexture){if(Pe)if(fe)e.texStorage2D(i.TEXTURE_2D,te,Nt,lt.width,lt.height);else{let dt=lt.width,U=lt.height;for(let _t=0;_t<te;_t++)e.texImage2D(i.TEXTURE_2D,_t,Nt,dt,U,0,qt,Yt,null),dt>>=1,U>>=1}}else if(Kt.length>0&&re){fe&&Pe&&e.texStorage2D(i.TEXTURE_2D,te,Nt,Kt[0].width,Kt[0].height);for(let dt=0,U=Kt.length;dt<U;dt++)Pt=Kt[dt],fe?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,qt,Yt,Pt):e.texImage2D(i.TEXTURE_2D,dt,Nt,qt,Yt,Pt);E.generateMipmaps=!1}else fe?(Pe&&e.texStorage2D(i.TEXTURE_2D,te,Nt,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,Yt,lt)):e.texImage2D(i.TEXTURE_2D,0,Nt,qt,Yt,lt);v(E,re)&&x(ot),Rt.__version=it.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ht(T,E,z){if(E.image.length!==6)return;let ot=Z(T,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let it=n.get(at);if(at.version!==it.__version||ot===!0){e.activeTexture(i.TEXTURE0+z);let Rt=de.getPrimaries(de.workingColorSpace),mt=E.colorSpace===Wn?null:de.getPrimaries(E.colorSpace),yt=E.colorSpace===Wn||Rt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,Xt=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let dt=0;dt<6;dt++)!Lt&&!Xt?lt[dt]=_(E.image[dt],!1,!0,s.maxCubemapSize):lt[dt]=Xt?E.image[dt].image:E.image[dt],lt[dt]=gt(E,lt[dt]);let re=lt[0],qt=p(re)||a,Yt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Pt=y(E.internalFormat,Yt,Nt,E.colorSpace),Kt=a&&E.isVideoTexture!==!0,fe=it.__version===void 0||ot===!0,Pe=S(E,re,qt);B(i.TEXTURE_CUBE_MAP,E,qt);let te;if(Lt){Kt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Pt,re.width,re.height);for(let dt=0;dt<6;dt++){te=lt[dt].mipmaps;for(let U=0;U<te.length;U++){let _t=te[U];E.format!==jn?Yt!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,_t.width,_t.height,Yt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,_t.width,_t.height,Yt,Nt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,Pt,_t.width,_t.height,0,Yt,Nt,_t.data)}}}else{te=E.mipmaps,Kt&&fe&&(te.length>0&&Pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Pt,lt[0].width,lt[0].height));for(let dt=0;dt<6;dt++)if(Xt){Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,lt[dt].width,lt[dt].height,Yt,Nt,lt[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Pt,lt[dt].width,lt[dt].height,0,Yt,Nt,lt[dt].data);for(let U=0;U<te.length;U++){let xt=te[U].image[dt].image;Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,xt.width,xt.height,Yt,Nt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,Pt,xt.width,xt.height,0,Yt,Nt,xt.data)}}else{Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Yt,Nt,lt[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Pt,Yt,Nt,lt[dt]);for(let U=0;U<te.length;U++){let _t=te[U];Kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,Yt,Nt,_t.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,Pt,Yt,Nt,_t.image[dt])}}}v(E,qt)&&x(i.TEXTURE_CUBE_MAP),it.__version=at.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ut(T,E,z,ot,at,it){let Rt=r.convert(z.format,z.colorSpace),mt=r.convert(z.type),yt=y(z.internalFormat,Rt,mt,z.colorSpace);if(!n.get(E).__hasExternalTextures){let Xt=Math.max(1,E.width>>it),lt=Math.max(1,E.height>>it);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,it,yt,Xt,lt,E.depth,0,Rt,mt,null):e.texImage2D(at,it,yt,Xt,lt,0,Rt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),tt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,at,n.get(z).__webglTexture,0,ct(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,at,n.get(z).__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(T,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let ot=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||tt(E)){let at=E.depthTexture;at&&at.isDepthTexture&&(at.type===$i?ot=i.DEPTH_COMPONENT32F:at.type===Yi&&(ot=i.DEPTH_COMPONENT24));let it=ct(E);tt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,ot,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,it,ot,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let ot=ct(E);z&&tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,i.DEPTH24_STENCIL8,E.width,E.height):tt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let ot=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let at=0;at<ot.length;at++){let it=ot[at],Rt=r.convert(it.format,it.colorSpace),mt=r.convert(it.type),yt=y(it.internalFormat,Rt,mt,it.colorSpace),Lt=ct(E);z&&tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,yt,E.width,E.height):tt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let ot=n.get(E.depthTexture).__webglTexture,at=ct(E);if(E.depthTexture.format===Ls)tt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(E.depthTexture.format===Rr)tt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function nt(T){let E=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ct(E.__webglFramebuffer,T)}else if(z){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Tt(E.__webglDepthbuffer[ot],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),Tt(E.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(T,E,z){let ot=n.get(T);E!==void 0&&ut(ot.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&nt(T)}function C(T){let E=T.texture,z=n.get(T),ot=n.get(E);T.addEventListener("dispose",I),T.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,o.memory.textures++);let at=T.isWebGLCubeRenderTarget===!0,it=T.isWebGLMultipleRenderTargets===!0,Rt=p(T)||a;if(at){z.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(a&&E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[mt]=[];for(let yt=0;yt<E.mipmaps.length;yt++)z.__webglFramebuffer[mt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)z.__webglFramebuffer[mt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(it)if(s.drawBuffers){let mt=T.texture;for(let yt=0,Lt=mt.length;yt<Lt;yt++){let Xt=n.get(mt[yt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&tt(T)===!1){let mt=it?E:[E];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let yt=0;yt<mt.length;yt++){let Lt=mt[yt];z.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[yt]);let Xt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),re=y(Lt.internalFormat,Xt,lt,Lt.colorSpace,T.isXRRenderTarget===!0),qt=ct(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,z.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),B(i.TEXTURE_CUBE_MAP,E,Rt);for(let mt=0;mt<6;mt++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)ut(z.__webglFramebuffer[mt][yt],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else ut(z.__webglFramebuffer[mt],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);v(E,Rt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let mt=T.texture;for(let yt=0,Lt=mt.length;yt<Lt;yt++){let Xt=mt[yt],lt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),B(i.TEXTURE_2D,Xt,Rt),ut(z.__webglFramebuffer,T,Xt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(Xt,Rt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(mt,ot.__webglTexture),B(mt,E,Rt),a&&E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)ut(z.__webglFramebuffer[yt],T,E,i.COLOR_ATTACHMENT0,mt,yt);else ut(z.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,mt,0);v(E,Rt)&&x(mt),e.unbindTexture()}T.depthBuffer&&nt(T)}function V(T){let E=p(T)||a,z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ot=0,at=z.length;ot<at;ot++){let it=z[ot];if(v(it,E)){let Rt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,mt=n.get(it).__webglTexture;e.bindTexture(Rt,mt),x(Rt),e.unbindTexture()}}}function J(T){if(a&&T.samples>0&&tt(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],z=T.width,ot=T.height,at=i.COLOR_BUFFER_BIT,it=[],Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(T),yt=T.isWebGLMultipleRenderTargets===!0;if(yt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){it.push(i.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&it.push(Rt);let Xt=mt.__ignoreDepthValues!==void 0?mt.__ignoreDepthValues:!1;if(Xt===!1&&(T.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Lt]),Xt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Rt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Rt])),yt){let lt=n.get(E[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,z,ot,0,0,z,ot,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Lt]);let Xt=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}}function ct(T){return Math.min(s.maxSamples,T.samples)}function tt(T){let E=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(T){let E=o.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function gt(T,E){let z=T.colorSpace,ot=T.format,at=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Th||z!==Ci&&z!==Wn&&(de.getTransfer(z)===ve?a===!1?t.has("EXT_sRGB")===!0&&ot===jn?(T.format=Th,T.minFilter=Vn,T.generateMipmaps=!1):E=el.sRGBToLinear(E):(ot!==jn||at!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}this.allocateTextureUnit=D,this.resetTextureUnits=Y,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=Et,this.setupRenderTarget=C,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=tt}function OM(i,t,e){let n=e.isWebGL2;function s(r,o=Wn){let a,l=de.getTransfer(o);if(r===Ki)return i.UNSIGNED_BYTE;if(r===Dp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Up)return i.UNSIGNED_SHORT_5_5_5_1;if(r===g_)return i.BYTE;if(r===__)return i.SHORT;if(r===hu)return i.UNSIGNED_SHORT;if(r===Lp)return i.INT;if(r===Yi)return i.UNSIGNED_INT;if(r===$i)return i.FLOAT;if(r===yo)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===x_)return i.ALPHA;if(r===jn)return i.RGBA;if(r===v_)return i.LUMINANCE;if(r===y_)return i.LUMINANCE_ALPHA;if(r===Ls)return i.DEPTH_COMPONENT;if(r===Rr)return i.DEPTH_STENCIL;if(r===Th)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===M_)return i.RED;if(r===Np)return i.RED_INTEGER;if(r===b_)return i.RG;if(r===Op)return i.RG_INTEGER;if(r===Fp)return i.RGBA_INTEGER;if(r===kc||r===Hc||r===Gc||r===Vc)if(l===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===kc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===kc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===td||r===ed||r===nd||r===id)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===td)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ed)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===id)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sd||r===rd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===sd)return l===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===rd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===od||r===ad||r===ld||r===cd||r===hd||r===ud||r===fd||r===dd||r===pd||r===md||r===gd||r===_d||r===xd||r===vd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===od)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ad)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ld)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===cd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ud)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===md)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_d)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vd)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wc||r===yd||r===Md)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Wc)return l===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Md)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===S_||r===bd||r===Sd||r===Ed)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Wc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===bd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ed)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Is?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var zh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},FM={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(FM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kh=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=e.getContextAttributes(),p=null,m=null,v=[],x=[],y=new ft,S=null,b=new ln;b.layers.enable(1),b.viewport=new Se;let w=new ln;w.layers.enable(2),w.viewport=new Se;let I=[b,w],M=new zh;M.layers.enable(1),M.layers.enable(2);let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=v[B];return Z===void 0&&(Z=new fo,v[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=v[B];return Z===void 0&&(Z=new fo,v[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=v[B];return Z===void 0&&(Z=new fo,v[B]=Z),Z.getHandSpace()};function G(B){let Z=x.indexOf(B.inputSource);if(Z===-1)return;let q=v[Z];q!==void 0&&(q.update(B.inputSource,B.frame,c||o),q.dispatchEvent({type:B.type,data:B.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",D);for(let B=0;B<v.length;B++){let Z=x[B];Z!==null&&(x[B]=null,v[B].disconnect(Z))}A=null,N=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Z={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Pi(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Z=null,q=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?Rr:Ls,q=_.stencil?Is:Yi);let ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new Pi(f.textureWidth,f.textureHeight,{format:jn,type:Ki,depthTexture:new hl(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Tt=t.properties.get(m);Tt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(B){for(let Z=0;Z<B.removed.length;Z++){let q=B.removed[Z],ht=x.indexOf(q);ht>=0&&(x[ht]=null,v[ht].disconnect(q))}for(let Z=0;Z<B.added.length;Z++){let q=B.added[Z],ht=x.indexOf(q);if(ht===-1){for(let Tt=0;Tt<v.length;Tt++)if(Tt>=x.length){x.push(q),ht=Tt;break}else if(x[Tt]===null){x[Tt]=q,ht=Tt;break}if(ht===-1)break}let ut=v[ht];ut&&ut.connect(q)}}let F=new P,H=new P;function K(B,Z,q){F.setFromMatrixPosition(Z.matrixWorld),H.setFromMatrixPosition(q.matrixWorld);let ht=F.distanceTo(H),ut=Z.projectionMatrix.elements,Tt=q.projectionMatrix.elements,Ct=ut[14]/(ut[10]-1),nt=ut[14]/(ut[10]+1),Et=(ut[9]+1)/ut[5],C=(ut[9]-1)/ut[5],V=(ut[8]-1)/ut[0],J=(Tt[8]+1)/Tt[0],ct=Ct*V,tt=Ct*J,At=ht/(-V+J),gt=At*-V;Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(gt),B.translateZ(At),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let T=Ct+At,E=nt+At,z=ct-gt,ot=tt+(ht-gt),at=Et*nt/E*T,it=C*nt/E*T;B.projectionMatrix.makePerspective(z,ot,at,it,T,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function Q(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;M.near=w.near=b.near=B.near,M.far=w.far=b.far=B.far,(A!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,N=M.far);let Z=B.parent,q=M.cameras;Q(M,Z);for(let ht=0;ht<q.length;ht++)Q(q[ht],Z);q.length===2?K(M,b,w):M.projectionMatrix.copy(b.projectionMatrix),j(B,M,Z)};function j(B,Z,q){q===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(q.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Mo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let rt=null;function O(B,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let ht=!1;q.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let ut=0;ut<q.length;ut++){let Tt=q[ut],Ct=null;if(d!==null)Ct=d.getViewport(Tt);else{let Et=u.getViewSubImage(f,Tt);Ct=Et.viewport,ut===0&&(t.setRenderTargetTextures(m,Et.colorTexture,f.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(m))}let nt=I[ut];nt===void 0&&(nt=new ln,nt.layers.enable(ut),nt.viewport=new Se,I[ut]=nt),nt.matrix.fromArray(Tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ut===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(nt)}}for(let q=0;q<v.length;q++){let ht=x[q],ut=v[q];ht!==null&&ut!==void 0&&ut.update(ht,Z,c||o)}rt&&rt(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let et=new Xp;et.setAnimationLoop(O),this.setAnimationLoop=function(B){rt=B},this.dispose=function(){}}};function BM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Wp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Be&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Be&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*x,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let S=x.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let x=u();v.__bindingPointIndex=x;let y=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,w=y.length;b<w;b++){let I=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,A=I.length;M<A;M++){let N=I[M];if(d(N,b,M,S)===!0){let G=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],D=0;for(let F=0;F<Y.length;F++){let H=Y[F],K=_(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,G+D,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,y,S){let b=v.value,w=x+"_"+y;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let I=S[w];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return S[w]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(v){let x=v.uniforms,y=0,S=16;for(let w=0,I=x.length;w<I;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let A=0,N=M.length;A<N;A++){let G=M[A],Y=Array.isArray(G.value)?G.value:[G.value];for(let D=0,F=Y.length;D<F;D++){let H=Y[D],K=_(H),Q=y%S;Q!==0&&S-Q<K.boundary&&(y+=S-Q),G.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=K.storage}}}let b=y%S;return b>0&&(y+=S-b),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var wo=class{constructor(t={}){let{canvas:e=$_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this._useLegacyLights=!1,this.toneMapping=Ji,this.toneMappingExposure=1;let x=this,y=!1,S=0,b=0,w=null,I=-1,M=null,A=new Se,N=new Se,G=null,Y=new zt(0),D=0,F=e.width,H=e.height,K=1,Q=null,j=null,rt=new Se(0,0,F,H),O=new Se(0,0,F,H),et=!1,B=new To,Z=!1,q=!1,ht=null,ut=new Re,Tt=new ft,Ct=new P,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Et(){return w===null?K:1}let C=n;function V(R,k){for(let X=0;X<R.length;X++){let $=R[X],W=e.getContext($,k);if(W!==null)return W}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lu}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let k=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&k.shift(),C=V(k,R),C===null)throw V(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,ct,tt,At,gt,T,E,z,ot,at,it,Rt,mt,yt,Lt,Xt,lt,re,qt,Yt,Nt,Pt,Kt,fe;function Pe(){J=new s1(C),ct=new jy(C,J,t),J.init(ct),Pt=new OM(C,J,ct),tt=new UM(C,J,ct),At=new a1(C),gt=new bM,T=new NM(C,J,tt,gt,ct,Pt,At),E=new t1(x),z=new i1(x),ot=new mx(C,ct),Kt=new Jy(C,J,ot,ct),at=new r1(C,ot,At,Kt),it=new u1(C,at,ot,At),qt=new h1(C,ct,T),Xt=new Qy(gt),Rt=new MM(x,E,z,J,ct,Kt,Xt),mt=new BM(x,gt),yt=new EM,Lt=new PM(J,ct),re=new Zy(x,E,z,tt,it,f,l),lt=new DM(x,it,ct),fe=new zM(C,At,ct,tt),Yt=new Ky(C,J,At,ct),Nt=new o1(C,J,At,ct),At.programs=Rt.programs,x.capabilities=ct,x.extensions=J,x.properties=gt,x.renderLists=yt,x.shadowMap=lt,x.state=tt,x.info=At}Pe();let te=new kh(x,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(F,H,!1))},this.getSize=function(R){return R.set(F,H)},this.setSize=function(R,k,X=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,H=k,e.width=Math.floor(R*K),e.height=Math.floor(k*K),X===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(F*K,H*K).floor()},this.setDrawingBufferSize=function(R,k,X){F=R,H=k,K=X,e.width=Math.floor(R*X),e.height=Math.floor(k*X),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(rt)},this.setViewport=function(R,k,X,$){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,k,X,$),tt.viewport(A.copy(rt).multiplyScalar(K).floor())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,k,X,$){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,k,X,$),tt.scissor(N.copy(O).multiplyScalar(K).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){tt.setScissorTest(et=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(R=!0,k=!0,X=!0){let $=0;if(R){let W=!1;if(w!==null){let St=w.texture.format;W=St===Fp||St===Op||St===Np}if(W){let St=w.texture.type,It=St===Ki||St===Yi||St===hu||St===Is||St===Dp||St===Up,Bt=re.getClearColor(),Gt=re.getClearAlpha(),Qt=Bt.r,$t=Bt.g,Zt=Bt.b;It?(d[0]=Qt,d[1]=$t,d[2]=Zt,d[3]=Gt,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=Qt,g[1]=$t,g[2]=Zt,g[3]=Gt,C.clearBufferiv(C.COLOR,0,g))}else $|=C.COLOR_BUFFER_BIT}k&&($|=C.DEPTH_BUFFER_BIT),X&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),yt.dispose(),Lt.dispose(),gt.dispose(),E.dispose(),z.dispose(),it.dispose(),Kt.dispose(),fe.dispose(),Rt.dispose(),te.dispose(),te.removeEventListener("sessionstart",un),te.removeEventListener("sessionend",_e),ht&&(ht.dispose(),ht=null),fn.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=At.autoReset,k=lt.enabled,X=lt.autoUpdate,$=lt.needsUpdate,W=lt.type;Pe(),At.autoReset=R,lt.enabled=k,lt.autoUpdate=X,lt.needsUpdate=$,lt.type=W}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let k=R.target;k.removeEventListener("dispose",xt),kt(k)}function kt(R){Ft(R),gt.remove(R)}function Ft(R){let k=gt.get(R).programs;k!==void 0&&(k.forEach(function(X){Rt.releaseProgram(X)}),R.isShaderMaterial&&Rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,X,$,W,St){k===null&&(k=nt);let It=W.isMesh&&W.matrixWorld.determinant()<0,Bt=Qm(R,k,X,$,W);tt.setMaterial($,It);let Gt=X.index,Qt=1;if($.wireframe===!0){if(Gt=at.getWireframeAttribute(X),Gt===void 0)return;Qt=2}let $t=X.drawRange,Zt=X.attributes.position,Ue=$t.start*Qt,Pn=($t.start+$t.count)*Qt;St!==null&&(Ue=Math.max(Ue,St.start*Qt),Pn=Math.min(Pn,(St.start+St.count)*Qt)),Gt!==null?(Ue=Math.max(Ue,0),Pn=Math.min(Pn,Gt.count)):Zt!=null&&(Ue=Math.max(Ue,0),Pn=Math.min(Pn,Zt.count));let $e=Pn-Ue;if($e<0||$e===1/0)return;Kt.setup(W,$,Bt,X,Gt);let mi,Ee=Yt;if(Gt!==null&&(mi=ot.get(Gt),Ee=Nt,Ee.setIndex(mi)),W.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*Et()),Ee.setMode(C.LINES)):Ee.setMode(C.TRIANGLES);else if(W.isLine){let ee=$.linewidth;ee===void 0&&(ee=1),tt.setLineWidth(ee*Et()),W.isLineSegments?Ee.setMode(C.LINES):W.isLineLoop?Ee.setMode(C.LINE_LOOP):Ee.setMode(C.LINE_STRIP)}else W.isPoints?Ee.setMode(C.POINTS):W.isSprite&&Ee.setMode(C.TRIANGLES);if(W.isBatchedMesh)Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Ee.renderInstances(Ue,$e,W.count);else if(X.isInstancedBufferGeometry){let ee=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gl=Math.min(X.instanceCount,ee);Ee.renderInstances(Ue,$e,Gl)}else Ee.render(Ue,$e)};function me(R,k,X){R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Be,R.needsUpdate=!0,Qo(R,k,X),R.side=di,R.needsUpdate=!0,Qo(R,k,X),R.side=Fe):Qo(R,k,X)}this.compile=function(R,k,X=null){X===null&&(X=R),p=Lt.get(X),p.init(),v.push(p),X.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==X&&R.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights(x._useLegacyLights);let $=new Set;return R.traverse(function(W){let St=W.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let Bt=St[It];me(Bt,X,W),$.add(Bt)}else me(St,X,W),$.add(St)}),v.pop(),p=null,$},this.compileAsync=function(R,k,X=null){let $=this.compile(R,k,X);return new Promise(W=>{function St(){if($.forEach(function(It){gt.get(It).currentProgram.isReady()&&$.delete(It)}),$.size===0){W(R);return}setTimeout(St,10)}J.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ge=null;function Ye(R){ge&&ge(R)}function un(){fn.stop()}function _e(){fn.start()}let fn=new Xp;fn.setAnimationLoop(Ye),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(R){ge=R,te.setAnimationLoop(R),R===null?fn.stop():fn.start()},te.addEventListener("sessionstart",un),te.addEventListener("sessionend",_e),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(k),k=te.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,k,w),p=Lt.get(R,v.length),p.init(),v.push(p),ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B.setFromProjectionMatrix(ut),q=this.localClippingEnabled,Z=Xt.init(this.clippingPlanes,q),_=yt.get(R,m.length),_.init(),m.push(_),oi(R,k,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Q,j),this.info.render.frame++,Z===!0&&Xt.beginShadows();let X=p.state.shadowsArray;if(lt.render(X,R,k),Z===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(_,R),p.setupLights(x._useLegacyLights),k.isArrayCamera){let $=k.cameras;for(let W=0,St=$.length;W<St;W++){let It=$[W];Uu(_,R,It,It.viewport)}}else Uu(_,R,k);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,k),Kt.resetDefaultState(),I=-1,M=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function oi(R,k,X,$){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){$&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ut);let It=it.update(R),Bt=R.material;Bt.visible&&_.push(R,It,Bt,X,Ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){let It=it.update(R),Bt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ct.copy(It.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(ut)),Array.isArray(Bt)){let Gt=It.groups;for(let Qt=0,$t=Gt.length;Qt<$t;Qt++){let Zt=Gt[Qt],Ue=Bt[Zt.materialIndex];Ue&&Ue.visible&&_.push(R,It,Ue,X,Ct.z,Zt)}}else Bt.visible&&_.push(R,It,Bt,X,Ct.z,null)}}let St=R.children;for(let It=0,Bt=St.length;It<Bt;It++)oi(St[It],k,X,$)}function Uu(R,k,X,$){let W=R.opaque,St=R.transmissive,It=R.transparent;p.setupLightsView(X),Z===!0&&Xt.setGlobalState(x.clippingPlanes,X),St.length>0&&jm(W,St,k,X),$&&tt.viewport(A.copy($)),W.length>0&&jo(W,k,X),St.length>0&&jo(St,k,X),It.length>0&&jo(It,k,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function jm(R,k,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let St=ct.isWebGL2;ht===null&&(ht=new Pi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?yo:Ki,minFilter:vo,samples:St?4:0})),x.getDrawingBufferSize(Tt),St?ht.setSize(Tt.x,Tt.y):ht.setSize(tl(Tt.x),tl(Tt.y));let It=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(Y),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let Bt=x.toneMapping;x.toneMapping=Ji,jo(R,X,$),T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht);let Gt=!1;for(let Qt=0,$t=k.length;Qt<$t;Qt++){let Zt=k[Qt],Ue=Zt.object,Pn=Zt.geometry,$e=Zt.material,mi=Zt.group;if($e.side===Fe&&Ue.layers.test($.layers)){let Ee=$e.side;$e.side=Be,$e.needsUpdate=!0,Nu(Ue,X,$,Pn,$e,mi),$e.side=Ee,$e.needsUpdate=!0,Gt=!0}}Gt===!0&&(T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht)),x.setRenderTarget(It),x.setClearColor(Y,D),x.toneMapping=Bt}function jo(R,k,X){let $=k.isScene===!0?k.overrideMaterial:null;for(let W=0,St=R.length;W<St;W++){let It=R[W],Bt=It.object,Gt=It.geometry,Qt=$===null?It.material:$,$t=It.group;Bt.layers.test(X.layers)&&Nu(Bt,k,X,Gt,Qt,$t)}}function Nu(R,k,X,$,W,St){R.onBeforeRender(x,k,X,$,W,St),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(x,k,X,$,R,St),W.transparent===!0&&W.side===Fe&&W.forceSinglePass===!1?(W.side=Be,W.needsUpdate=!0,x.renderBufferDirect(X,k,$,W,R,St),W.side=di,W.needsUpdate=!0,x.renderBufferDirect(X,k,$,W,R,St),W.side=Fe):x.renderBufferDirect(X,k,$,W,R,St),R.onAfterRender(x,k,X,$,W,St)}function Qo(R,k,X){k.isScene!==!0&&(k=nt);let $=gt.get(R),W=p.state.lights,St=p.state.shadowsArray,It=W.state.version,Bt=Rt.getParameters(R,W.state,St,k,X),Gt=Rt.getProgramCacheKey(Bt),Qt=$.programs;$.environment=R.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(R.isMeshStandardMaterial?z:E).get(R.envMap||$.environment),Qt===void 0&&(R.addEventListener("dispose",xt),Qt=new Map,$.programs=Qt);let $t=Qt.get(Gt);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===It)return Fu(R,Bt),$t}else Bt.uniforms=Rt.getUniforms(R),R.onBuild(X,Bt,x),R.onBeforeCompile(Bt,x),$t=Rt.acquireProgram(Bt,Gt),Qt.set(Gt,$t),$.uniforms=Bt.uniforms;let Zt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Xt.uniform),Fu(R,Bt),$.needsLights=e0(R),$.lightsStateVersion=It,$.needsLights&&(Zt.ambientLightColor.value=W.state.ambient,Zt.lightProbe.value=W.state.probe,Zt.directionalLights.value=W.state.directional,Zt.directionalLightShadows.value=W.state.directionalShadow,Zt.spotLights.value=W.state.spot,Zt.spotLightShadows.value=W.state.spotShadow,Zt.rectAreaLights.value=W.state.rectArea,Zt.ltc_1.value=W.state.rectAreaLTC1,Zt.ltc_2.value=W.state.rectAreaLTC2,Zt.pointLights.value=W.state.point,Zt.pointLightShadows.value=W.state.pointShadow,Zt.hemisphereLights.value=W.state.hemi,Zt.directionalShadowMap.value=W.state.directionalShadowMap,Zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Zt.spotShadowMap.value=W.state.spotShadowMap,Zt.spotLightMatrix.value=W.state.spotLightMatrix,Zt.spotLightMap.value=W.state.spotLightMap,Zt.pointShadowMap.value=W.state.pointShadowMap,Zt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=$t,$.uniformsList=null,$t}function Ou(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Fu(R,k){let X=gt.get(R);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Qm(R,k,X,$,W){k.isScene!==!0&&(k=nt),T.resetTextureUnits();let St=k.fog,It=$.isMeshStandardMaterial?k.environment:null,Bt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ci,Gt=($.isMeshStandardMaterial?z:E).get($.envMap||It),Qt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Zt=!!X.morphAttributes.position,Ue=!!X.morphAttributes.normal,Pn=!!X.morphAttributes.color,$e=Ji;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&($e=x.toneMapping);let mi=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=mi!==void 0?mi.length:0,ee=gt.get($),Gl=p.state.lights;if(Z===!0&&(q===!0||R!==M)){let Fn=R===M&&$.id===I;Xt.setState($,R,Fn)}let Ie=!1;$.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Gl.state.version||ee.outputColorSpace!==Bt||W.isBatchedMesh&&ee.batching===!1||!W.isBatchedMesh&&ee.batching===!0||W.isInstancedMesh&&ee.instancing===!1||!W.isInstancedMesh&&ee.instancing===!0||W.isSkinnedMesh&&ee.skinning===!1||!W.isSkinnedMesh&&ee.skinning===!0||W.isInstancedMesh&&ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ee.instancingColor===!1&&W.instanceColor!==null||ee.envMap!==Gt||$.fog===!0&&ee.fog!==St||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Xt.numPlanes||ee.numIntersection!==Xt.numIntersection)||ee.vertexAlphas!==Qt||ee.vertexTangents!==$t||ee.morphTargets!==Zt||ee.morphNormals!==Ue||ee.morphColors!==Pn||ee.toneMapping!==$e||ct.isWebGL2===!0&&ee.morphTargetsCount!==Ee)&&(Ie=!0):(Ie=!0,ee.__version=$.version);let cs=ee.currentProgram;Ie===!0&&(cs=Qo($,k,W));let Bu=!1,Xr=!1,Vl=!1,en=cs.getUniforms(),hs=ee.uniforms;if(tt.useProgram(cs.program)&&(Bu=!0,Xr=!0,Vl=!0),$.id!==I&&(I=$.id,Xr=!0),Bu||M!==R){en.setValue(C,"projectionMatrix",R.projectionMatrix),en.setValue(C,"viewMatrix",R.matrixWorldInverse);let Fn=en.map.cameraPosition;Fn!==void 0&&Fn.setValue(C,Ct.setFromMatrixPosition(R.matrixWorld)),ct.logarithmicDepthBuffer&&en.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&en.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Xr=!0,Vl=!0)}if(W.isSkinnedMesh){en.setOptional(C,W,"bindMatrix"),en.setOptional(C,W,"bindMatrixInverse");let Fn=W.skeleton;Fn&&(ct.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),en.setValue(C,"boneTexture",Fn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(en.setOptional(C,W,"batchingTexture"),en.setValue(C,"batchingTexture",W._matricesTexture,T));let Wl=X.morphAttributes;if((Wl.position!==void 0||Wl.normal!==void 0||Wl.color!==void 0&&ct.isWebGL2===!0)&&qt.update(W,X,cs),(Xr||ee.receiveShadow!==W.receiveShadow)&&(ee.receiveShadow=W.receiveShadow,en.setValue(C,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(hs.envMap.value=Gt,hs.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Xr&&(en.setValue(C,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&t0(hs,Vl),St&&$.fog===!0&&mt.refreshFogUniforms(hs,St),mt.refreshMaterialUniforms(hs,$,K,H,ht),Tr.upload(C,Ou(ee),hs,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tr.upload(C,Ou(ee),hs,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&en.setValue(C,"center",W.center),en.setValue(C,"modelViewMatrix",W.modelViewMatrix),en.setValue(C,"normalMatrix",W.normalMatrix),en.setValue(C,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Fn=$.uniformsGroups;for(let Xl=0,n0=Fn.length;Xl<n0;Xl++)if(ct.isWebGL2){let zu=Fn[Xl];fe.update(zu,cs),fe.bind(zu,cs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return cs}function t0(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function e0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,k,X){gt.get(R.texture).__webglTexture=k,gt.get(R.depthTexture).__webglTexture=X;let $=gt.get(R);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,k){let X=gt.get(R);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,X=0){w=R,S=k,b=X;let $=!0,W=null,St=!1,It=!1;if(R){let Gt=gt.get(R);Gt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(C.FRAMEBUFFER,null),$=!1):Gt.__webglFramebuffer===void 0?T.setupRenderTarget(R):Gt.__hasExternalTextures&&T.rebindTextures(R,gt.get(R.texture).__webglTexture,gt.get(R.depthTexture).__webglTexture);let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(It=!0);let $t=gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[k])?W=$t[k][X]:W=$t[k],St=!0):ct.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?W=gt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?W=$t[X]:W=$t,A.copy(R.viewport),N.copy(R.scissor),G=R.scissorTest}else A.copy(rt).multiplyScalar(K).floor(),N.copy(O).multiplyScalar(K).floor(),G=et;if(tt.bindFramebuffer(C.FRAMEBUFFER,W)&&ct.drawBuffers&&$&&tt.drawBuffers(R,W),tt.viewport(A),tt.scissor(N),tt.setScissorTest(G),St){let Gt=gt.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,X)}else if(It){let Gt=gt.get(R.texture),Qt=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.__webglTexture,X||0,Qt)}I=-1},this.readRenderTargetPixels=function(R,k,X,$,W,St,It){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){tt.bindFramebuffer(C.FRAMEBUFFER,Bt);try{let Gt=R.texture,Qt=Gt.format,$t=Gt.type;if(Qt!==jn&&Pt.convert(Qt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=$t===yo&&(J.has("EXT_color_buffer_half_float")||ct.isWebGL2&&J.has("EXT_color_buffer_float"));if($t!==Ki&&Pt.convert($t)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===$i&&(ct.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-$&&X>=0&&X<=R.height-W&&C.readPixels(k,X,$,W,Pt.convert(Qt),Pt.convert($t),St)}finally{let Gt=w!==null?gt.get(w).__webglFramebuffer:null;tt.bindFramebuffer(C.FRAMEBUFFER,Gt)}}},this.copyFramebufferToTexture=function(R,k,X=0){let $=Math.pow(2,-X),W=Math.floor(k.image.width*$),St=Math.floor(k.image.height*$);T.setTexture2D(k,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,R.x,R.y,W,St),tt.unbindTexture()},this.copyTextureToTexture=function(R,k,X,$=0){let W=k.image.width,St=k.image.height,It=Pt.convert(X.format),Bt=Pt.convert(X.type);T.setTexture2D(X,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment),k.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,$,R.x,R.y,W,St,It,Bt,k.image.data):k.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,$,R.x,R.y,k.mipmaps[0].width,k.mipmaps[0].height,It,k.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,$,R.x,R.y,It,Bt,k.image),$===0&&X.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,k,X,$,W=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=R.max.x-R.min.x+1,It=R.max.y-R.min.y+1,Bt=R.max.z-R.min.z+1,Gt=Pt.convert($.format),Qt=Pt.convert($.type),$t;if($.isData3DTexture)T.setTexture3D($,0),$t=C.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)T.setTexture2DArray($,0),$t=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);let Zt=C.getParameter(C.UNPACK_ROW_LENGTH),Ue=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Pn=C.getParameter(C.UNPACK_SKIP_PIXELS),$e=C.getParameter(C.UNPACK_SKIP_ROWS),mi=C.getParameter(C.UNPACK_SKIP_IMAGES),Ee=X.isCompressedTexture?X.mipmaps[W]:X.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Ee.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ee.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,R.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R.min.z),X.isDataTexture||X.isData3DTexture?C.texSubImage3D($t,W,k.x,k.y,k.z,St,It,Bt,Gt,Qt,Ee.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D($t,W,k.x,k.y,k.z,St,It,Bt,Gt,Ee.data)):C.texSubImage3D($t,W,k.x,k.y,k.z,St,It,Bt,Gt,Qt,Ee),C.pixelStorei(C.UNPACK_ROW_LENGTH,Zt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ue),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pn),C.pixelStorei(C.UNPACK_SKIP_ROWS,$e),C.pixelStorei(C.UNPACK_SKIP_IMAGES,mi),W===0&&$.generateMipmaps&&C.generateMipmap($t),tt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,tt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===uu?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===wl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===be?Ds:zp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ds?be:Ci}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Hh=class extends wo{};Hh.prototype.isWebGL1Renderer=!0;var Ir=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Lr=class extends es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mp=new P,gp=new P,_p=new Re,ph=new So,za=new ts,Gh=class extends cn{constructor(t=new Ve,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)mp.fromBufferAttribute(e,s-1),gp.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=mp.distanceTo(gp);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;_p.copy(s).invert(),ph.copy(t.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new P,h=new P,u=new P,f=new P,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=m,y=v-1;x<y;x+=d){let S=g.getX(x),b=g.getX(x+1);if(c.fromBufferAttribute(p,S),h.fromBufferAttribute(p,b),ph.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(f);I<t.near||I>t.far||e.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let x=m,y=v-1;x<y;x+=d){if(c.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),ph.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let b=t.ray.origin.distanceTo(f);b<t.near||b>t.far||e.push({distance:b,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},xp=new P,vp=new P,Ao=class extends Gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xp.fromBufferAttribute(e,s),vp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xp.distanceTo(vp);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends Nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,l=new Re;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vh=class extends Ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ka=new P,mh=new pu,gh=new pu,_h=new pu,Co=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),c=ka);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),mh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),gh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mh.calc(l),gh.calc(l),_h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function kM(i,t){let e=1-i;return e*e*t}function HM(i,t){return 2*(1-i)*i*t}function GM(i,t){return i*i*t}function po(i,t,e,n){return kM(i,t)+HM(i,e)+GM(i,n)}function VM(i,t){let e=1-i;return e*e*e*t}function WM(i,t){let e=1-i;return 3*e*e*i*t}function XM(i,t){return 3*(1-i)*i*i*t}function qM(i,t){return i*i*i*t}function mo(i,t,e,n,s){return VM(i,t)+WM(i,e)+XM(i,n)+qM(i,s)}var ul=class extends Xn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(t,s.x,r.x,o.x,a.x),mo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wh=class extends Xn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(t,s.x,r.x,o.x,a.x),mo(t,s.y,r.y,o.y,a.y),mo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Xn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Xn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(po(t,s.x,r.x,o.x),po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(po(t,s.x,r.x,o.x),po(t,s.y,r.y,o.y),po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(yp(a,l.x,c.x,h.x,u.x),yp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:Vh,CatmullRomCurve3:Co,CubicBezierCurve:ul,CubicBezierCurve3:Wh,EllipseCurve:Ro,LineCurve:fl,LineCurve3:Xh,QuadraticBezierCurve:dl,QuadraticBezierCurve3:pl,SplineCurve:ml}),qh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},ns=class extends qh{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fl(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new dl(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ul(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ro(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_l=class i extends Ve{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new ft,d=new P,g=new P,_=new P,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*s,y=Math.sin(x),S=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);let w=l[3*b+0]*y,I=l[3*b+1],M=l[3*b+0]*S;c.push(w,I,M)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let y=x+v*t.length,S=y,b=y+t.length,w=y+t.length+1,I=y+1;r.push(S,b,I),r.push(w,I,b)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var is=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function v(){let y=new P,S=new P,b=0,w=(e-t)/n;for(let I=0;I<=r;I++){let M=[],A=I/r,N=A*(e-t)+t;for(let G=0;G<=s;G++){let Y=G/s,D=Y*l+a,F=Math.sin(D),H=Math.cos(D);S.x=N*F,S.y=-A*n+p,S.z=N*H,u.push(S.x,S.y,S.z),y.set(F,w,H).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-A),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let A=_[M][I],N=_[M+1][I],G=_[M+1][I+1],Y=_[M][I+1];h.push(A,N,Y),h.push(N,G,Y),b+=6}c.addGroup(m,b,0),m+=b}function x(y){let S=g,b=new ft,w=new P,I=0,M=y===!0?t:e,A=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let N=g;for(let G=0;G<=s;G++){let D=G/s*l+a,F=Math.cos(D),H=Math.sin(D);w.x=M*H,w.y=p*A,w.z=M*F,u.push(w.x,w.y,w.z),f.push(0,A,0),b.x=F*.5+.5,b.y=H*.5*A+.5,d.push(b.x,b.y),g++}for(let G=0;G<s;G++){let Y=S+G,D=N+G;y===!0?h.push(D,D+1,Y):h.push(D+1,D,Y),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class i extends is{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=new P,Ga=new P,xh=new P,Va=new Ps,xl=class extends Ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Sr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:p,c:m}=Va;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Va.getNormal(xh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let x=(v+1)%3,y=u[v],S=u[x],b=Va[h[v]],w=Va[h[x]],I=`${y}_${S}`,M=`${S}_${y}`;M in f&&f[M]?(xh.dot(f[M].normal)<=r&&(d.push(b.x,b.y,b.z),d.push(w.x,w.y,w.z)),f[M]=null):I in f||(f[I]={index0:c[v],index1:c[x],normal:xh.clone()})}}for(let g in f)if(f[g]){let{index0:_,index1:p}=f[g];Ha.fromBufferAttribute(a,_),Ga.fromBufferAttribute(a,p),d.push(Ha.x,Ha.y,Ha.z),d.push(Ga.x,Ga.y,Ga.z)}this.setAttribute("position",new ce(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ss=class extends ns{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ns().fromJSON(s))}return this}},YM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=jM(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Io(r,o,e,a,l,d,0),o}};function Kp(i,t,e,n,s){let r,o;if(s===cb(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Mp(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Mp(r,i[r],i[r+1],o);return o&&Rl(o,o.next)&&(Do(o),o=o.next),o}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ib(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ZM(i,n,s,r):$M(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Do(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=JM(Ns(i),t,e),Io(i,t,e,n,s,r,2)):o===2&&KM(i,t,e,n,s,r):Io(Ns(i),t,e,n,s,r,1);break}}}function $M(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Mr(s,a,r,l,o,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ZM(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Yh(d,g,t,e,n),v=Yh(_,p,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Mr(a,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Mr(a,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Mr(a,h,l,u,c,f,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Mr(a,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function JM(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&jp(s,n,n.next,r)&&Lo(s,r)&&Lo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Do(n),Do(n.next),n=i=r),n=n.next}while(n!==i);return Ns(n)}function KM(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ob(o,a)){let l=Qp(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Io(o,t,e,n,s,r,0),Io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jM(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(rb(c));for(s.sort(QM),r=0;r<s.length;r++)e=tb(s[r],e);return e}function QM(i,t){return i.x-t.x}function tb(i,t){let e=eb(i,t);if(!e)return t;let n=Qp(e,i);return Ns(n,n.next),Ns(e,e.next)}function eb(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Mr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&nb(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function nb(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function ib(i,t,e,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sb(s)}function sb(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rb(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ob(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ab(i,t)&&(Lo(i,t)&&Lo(t,i)&&lb(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Rl(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function jp(i,t,e,n){let s=Xa(Ae(i,t,e)),r=Xa(Ae(i,t,n)),o=Xa(Ae(e,n,i)),a=Xa(Ae(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xa(i){return i>0?1:i<0?-1:0}function ab(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lo(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function lb(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qp(i,t){let e=new $h(i.i,i.x,i.y),n=new $h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mp(i,t,e,n){let s=new $h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cb(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var go=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bp(t),Sp(n,t);let o=t.length;e.forEach(bp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sp(n,e[l]);let a=YM.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Os=class i extends Ve{constructor(t=new ss([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:hb,x,y=!1,S,b,w,I;m&&(x=m.getSpacedPoints(h),y=!0,f=!1,S=m.computeFrenetFrames(h,!1),b=new P,w=new P,I=new P),f||(p=0,d=0,g=0,_=0);let M=a.extractPoints(c),A=M.shape,N=M.holes;if(!go.isClockWise(A)){A=A.reverse();for(let C=0,V=N.length;C<V;C++){let J=N[C];go.isClockWise(J)&&(N[C]=J.reverse())}}let Y=go.triangulateShape(A,N),D=A;for(let C=0,V=N.length;C<V;C++){let J=N[C];A=A.concat(J)}function F(C,V,J){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(V,J)}let H=A.length,K=Y.length;function Q(C,V,J){let ct,tt,At,gt=C.x-V.x,T=C.y-V.y,E=J.x-C.x,z=J.y-C.y,ot=gt*gt+T*T,at=gt*z-T*E;if(Math.abs(at)>Number.EPSILON){let it=Math.sqrt(ot),Rt=Math.sqrt(E*E+z*z),mt=V.x-T/it,yt=V.y+gt/it,Lt=J.x-z/Rt,Xt=J.y+E/Rt,lt=((Lt-mt)*z-(Xt-yt)*E)/(gt*z-T*E);ct=mt+gt*lt-C.x,tt=yt+T*lt-C.y;let re=ct*ct+tt*tt;if(re<=2)return new ft(ct,tt);At=Math.sqrt(re/2)}else{let it=!1;gt>Number.EPSILON?E>Number.EPSILON&&(it=!0):gt<-Number.EPSILON?E<-Number.EPSILON&&(it=!0):Math.sign(T)===Math.sign(z)&&(it=!0),it?(ct=-T,tt=gt,At=Math.sqrt(ot)):(ct=gt,tt=T,At=Math.sqrt(ot/2))}return new ft(ct/At,tt/At)}let j=[];for(let C=0,V=D.length,J=V-1,ct=C+1;C<V;C++,J++,ct++)J===V&&(J=0),ct===V&&(ct=0),j[C]=Q(D[C],D[J],D[ct]);let rt=[],O,et=j.concat();for(let C=0,V=N.length;C<V;C++){let J=N[C];O=[];for(let ct=0,tt=J.length,At=tt-1,gt=ct+1;ct<tt;ct++,At++,gt++)At===tt&&(At=0),gt===tt&&(gt=0),O[ct]=Q(J[ct],J[At],J[gt]);rt.push(O),et=et.concat(O)}for(let C=0;C<p;C++){let V=C/p,J=d*Math.cos(V*Math.PI/2),ct=g*Math.sin(V*Math.PI/2)+_;for(let tt=0,At=D.length;tt<At;tt++){let gt=F(D[tt],j[tt],ct);ut(gt.x,gt.y,-J)}for(let tt=0,At=N.length;tt<At;tt++){let gt=N[tt];O=rt[tt];for(let T=0,E=gt.length;T<E;T++){let z=F(gt[T],O[T],ct);ut(z.x,z.y,-J)}}}let B=g+_;for(let C=0;C<H;C++){let V=f?F(A[C],et[C],B):A[C];y?(w.copy(S.normals[0]).multiplyScalar(V.x),b.copy(S.binormals[0]).multiplyScalar(V.y),I.copy(x[0]).add(w).add(b),ut(I.x,I.y,I.z)):ut(V.x,V.y,0)}for(let C=1;C<=h;C++)for(let V=0;V<H;V++){let J=f?F(A[V],et[V],B):A[V];y?(w.copy(S.normals[C]).multiplyScalar(J.x),b.copy(S.binormals[C]).multiplyScalar(J.y),I.copy(x[C]).add(w).add(b),ut(I.x,I.y,I.z)):ut(J.x,J.y,u/h*C)}for(let C=p-1;C>=0;C--){let V=C/p,J=d*Math.cos(V*Math.PI/2),ct=g*Math.sin(V*Math.PI/2)+_;for(let tt=0,At=D.length;tt<At;tt++){let gt=F(D[tt],j[tt],ct);ut(gt.x,gt.y,u+J)}for(let tt=0,At=N.length;tt<At;tt++){let gt=N[tt];O=rt[tt];for(let T=0,E=gt.length;T<E;T++){let z=F(gt[T],O[T],ct);y?ut(z.x,z.y+x[h-1].y,x[h-1].x+J):ut(z.x,z.y,u+J)}}}Z(),q();function Z(){let C=s.length/3;if(f){let V=0,J=H*V;for(let ct=0;ct<K;ct++){let tt=Y[ct];Tt(tt[2]+J,tt[1]+J,tt[0]+J)}V=h+p*2,J=H*V;for(let ct=0;ct<K;ct++){let tt=Y[ct];Tt(tt[0]+J,tt[1]+J,tt[2]+J)}}else{for(let V=0;V<K;V++){let J=Y[V];Tt(J[2],J[1],J[0])}for(let V=0;V<K;V++){let J=Y[V];Tt(J[0]+H*h,J[1]+H*h,J[2]+H*h)}}n.addGroup(C,s.length/3-C,0)}function q(){let C=s.length/3,V=0;ht(D,V),V+=D.length;for(let J=0,ct=N.length;J<ct;J++){let tt=N[J];ht(tt,V),V+=tt.length}n.addGroup(C,s.length/3-C,1)}function ht(C,V){let J=C.length;for(;--J>=0;){let ct=J,tt=J-1;tt<0&&(tt=C.length-1);for(let At=0,gt=h+p*2;At<gt;At++){let T=H*At,E=H*(At+1),z=V+ct+T,ot=V+tt+T,at=V+tt+E,it=V+ct+E;Ct(z,ot,at,it)}}}function ut(C,V,J){l.push(C),l.push(V),l.push(J)}function Tt(C,V,J){nt(C),nt(V),nt(J);let ct=s.length/3,tt=v.generateTopUV(n,s,ct-3,ct-2,ct-1);Et(tt[0]),Et(tt[1]),Et(tt[2])}function Ct(C,V,J,ct){nt(C),nt(V),nt(ct),nt(V),nt(J),nt(ct);let tt=s.length/3,At=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Et(At[0]),Et(At[1]),Et(At[3]),Et(At[1]),Et(At[2]),Et(At[3])}function nt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Et(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ub(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},hb={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-u),new ft(f,1-g),new ft(_,1-m)]:[new ft(a,1-l),new ft(h,1-u),new ft(d,1-g),new ft(p,1-m)]}};function ub(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ti=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],x=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(b+y,1-x),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let x=h[m][v+1],y=h[m][v],S=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(x,y,b),(m!==n-1||l<Math.PI)&&d.push(y,S,b)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var vl=class i extends Ve{constructor(t=new pl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ft,h=new P,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),v(),m()}function p(x){h=t.getPointAt(x/e,h);let y=o.normals[x],S=o.binormals[x];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,I=Math.sin(w),M=-Math.cos(w);l.x=M*y.x+I*S.x,l.y=M*y.y+I*S.y,l.z=M*y.z+I*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let S=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),w=(s+1)*x+y,I=(s+1)*(x-1)+y;g.push(S,b,I),g.push(b,w,I)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var An=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kp,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fs=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function qa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wd:r=t,a=2*e-n;break;case Ad:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wd:o=t,l=2*n-e;break;case Ad:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*_+.5*g,y=d*p-d*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+x*o[l+S]+y*o[u+S];return r}},Jh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Kh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&fb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Za;var Bs=class extends ei{};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=$a;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends ei{};jh.prototype.ValueTypeName="color";var Qh=class extends ei{};Qh.prototype.ValueTypeName="number";var tu=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends ei{InterpolantFactoryMethodLinear(t){return new tu(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.DefaultInterpolation=Za;Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends ei{};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=$a;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends ei{};eu.prototype.ValueTypeName="vector";var Ep={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},db=new nu,No=class{constructor(t){this.manager=t!==void 0?t:db,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var iu=class extends No{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ep.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=bo("img");function l(){h(),Ep.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Oo=class extends No{constructor(t){super(t)}load(t,e,n,s){let r=new Nn,o=new iu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Fo=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},yl=class extends Fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vh=new Re,Tp=new P,wp=new P,Ml=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wp),e.updateMatrixWorld(),vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ap=new Re,co=new P,yh=new P,su=class extends Ml{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),co.setFromMatrixPosition(t.matrixWorld),n.position.copy(co),yh.copy(n.position),yh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yh),n.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),Ap.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ap)}},bl=class extends Fo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ru=class extends Ml{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mu="\\[\\]\\.:\\/",pb=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",mb="[^"+mu.replace("\\.","")+"]",gb=/((?:WC+[\/:])*)/.source.replace("WC",gu),_b=/(WCOD+)?/.source.replace("WCOD",mb),xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),vb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),yb=new RegExp("^"+gb+_b+xb+vb+"$"),Mb=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pb,"")}static parseTrackName(t){let e=yb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=ou;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var El=class{constructor(t,e,n=0,s=1/0){this.ray=new So(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return au(t,this,n,e),n.sort(Rp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,n,e);return n.sort(Rp),n}};function Rp(i,t){return i.distance-t.distance}function au(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)au(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lu);var Cl=class extends Ir{constructor(t=null){super();let e=new Qn;e.deleteAttribute("uv");let n=new An({side:Be}),s=new An,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new bl(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Mt(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Mt(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Mt(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Mt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Mt(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Mt(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Mt(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new Mt(e,Nr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new Mt(e,Nr(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let p=new Mt(e,Nr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Mt(e,Nr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let v=new Mt(e,Nr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let x=new Mt(e,Nr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Nr(i){let t=new Tn;return t.color.setScalar(i),t}function tm(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new P,new P,new P],r=new P,o=new P,a=new P,l=new P;function c(_){let p=~~(_.x*n),m=~~(_.y*n),v=~~(_.z*n);return`${p},${m},${v}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let _=0,p=u.count/3;_<p;_++){let m=3*_,v=s[0].fromBufferAttribute(u,m+0),x=s[1].fromBufferAttribute(u,m+1),y=s[2].fromBufferAttribute(u,m+2);r.subVectors(y,x),o.subVectors(v,x);let S=new P().crossVectors(r,o).normalize();for(let b=0;b<3;b++){let w=s[b],I=c(w);I in f||(f[I]=[]),f[I].push(S)}}let d=new Float32Array(u.count*3),g=new Ge(d,3,!1);for(let _=0,p=u.count/3;_<p;_++){let m=3*_,v=s[0].fromBufferAttribute(u,m+0),x=s[1].fromBufferAttribute(u,m+1),y=s[2].fromBufferAttribute(u,m+2);r.subVectors(y,x),o.subVectors(v,x),a.crossVectors(r,o).normalize();for(let S=0;S<3;S++){let b=s[S],w=c(b),I=f[w];l.set(0,0,0);for(let M=0,A=I.length;M<A;M++){let N=I[M];a.dot(N)>e&&l.add(N)}l.normalize(),g.setXYZ(m+S,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}var Bo=new P;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(t),Bo[n]=0,Bo.normalize();let c=.5*o/(o+a),h=1-Bo.angleTo(i)/l;return Math.sign(Bo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Pl=class extends Qn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new P,_=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=qn(g,l,"z","y",r,n),f[m+1]=1-qn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[m+0]=1-qn(g,l,"z","y",r,n),f[m+1]=1-qn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[m+0]=1-qn(g,l,"x","z",r,t),f[m+1]=qn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-qn(g,l,"x","z",r,t),f[m+1]=1-qn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-qn(g,l,"x","y",r,t),f[m+1]=1-qn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[m+0]=qn(g,l,"x","y",r,t),f[m+1]=1-qn(g,l,"y","x",r,e);break}}};var zo=null,em=i=>zo=i;function wt(i,t,e,n=5,s=!1){let r=Math.round(i*n),o=Math.round(t*n),a=Math.min(1,2048/Math.max(r,o));r=Math.max(8,Math.round(r*a)),o=Math.max(8,Math.round(o*a));let l=document.createElement("canvas");l.width=r,l.height=o;let c=l.getContext("2d");c.scale(r/i,o/t),e(c,i,t);let h=new Us(l);return h.colorSpace=be,h.anisotropy=8,h.userData.alpha=s,h}var he=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)};function bb(i){let t=[1e9,1e9,-1e9,-1e9];for(let e of i)for(let n of zo[e])for(let[s,r]of n.outer)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],r),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],r);return t}function Wt(i,t,e,n,s,r=["icon","arabic","latin"]){let o=bb(r);i.save(),i.translate(t,e),i.scale(n,-n),i.translate(-(o[0]+o[2])/2,-(o[1]+o[3])/2),i.fillStyle=s;for(let a of r)for(let l of zo[a]){i.beginPath();let c=h=>{h.forEach(([u,f],d)=>d?i.lineTo(u,f):i.moveTo(u,f)),i.closePath()};c(l.outer),(l.holes||[]).forEach(c),i.fill("evenodd")}i.restore()}function vt(i,t,e,n,s,r,o={}){i.save(),i.fillStyle=r,i.font=`${o.w||""} ${s}px ${o.latin?'"Helvetica Neue",Arial,sans-serif':'"AlDonya","Geeza Pro",Arial,sans-serif'}`,i.textAlign=o.align||"center",i.textBaseline="middle",i.direction=o.latin?"ltr":"rtl",o.ls&&(i.letterSpacing=o.ls+"px"),o.rot?(i.translate(e,n),i.rotate(o.rot),i.fillText(t,0,0)):i.fillText(t,e,n),i.restore()}function ni(i,t,e,n,s,r,o=1.45,a={}){t.forEach((l,c)=>vt(i,l,e,n+c*s*o,s,r,a))}function ie(i,t,e,n,s,r,o=0){i.fillStyle=r,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,o):i.rect(t,e,n,s),i.fill()}function ko(i,t,e,n,s,r,o=.5,a=0){i.strokeStyle=r,i.lineWidth=o,i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,a):i.rect(t,e,n,s),i.stroke()}function ii(i,t,e,n,s,r,o=.5,a=[2.4,1.6]){i.save(),i.setLineDash(a),ko(i,t,e,n,s,r,o,2),i.restore()}function ze(i,t,e,n,s=800,r=.6,o=.08){i.save(),i.fillStyle=n,i.globalAlpha=o;for(let a=0;a<s;a++)i.fillRect(Math.random()*t,Math.random()*e,r,r);i.restore()}function Ho(i,t,e,n,s=60,r=.1){i.save(),i.strokeStyle=n,i.globalAlpha=r,i.lineWidth=.4;for(let o=0;o<s;o++){let a=Math.random()*e;i.beginPath(),i.moveTo(0,a);for(let l=0;l<=t;l+=8)i.lineTo(l,a+Math.sin(l/23+o)*1.4);i.stroke()}i.restore()}function Il(i,t,e,n,s,r,o=3.2,a=.25){i.save(),i.globalAlpha=a,i.fillStyle=r;for(let l=t;l<t+n;l+=o)i.fillRect(l,e,o*.32,s);i.restore()}function Go(i,t,e,n,s,r={}){let o=r.r||"#8e1b22",a=r.k||"#141414",l=r.w||"#f1ebe0";i.save(),i.beginPath(),i.rect(t,e,n,s),i.clip(),ie(i,t,e,n,s,o);let c=Math.max(1,Math.round(s/26)),h=s/c;for(let u=0;u<c;u++){let f=e+u*h,d=u%3;if(d===0){let g=h/4;for(let _=0;_*g<n;_++)for(let p=0;p<4;p++)(_+p)%2===0&&ie(i,t+_*g,f+p*g,g,g,p%2?a:l)}else if(d===1){ie(i,t,f+h*.18,n,h*.64,l);let g=h*.7;for(let _=0;_*g<n;_++){i.fillStyle=a,i.beginPath();let p=t+_*g;i.moveTo(p,f+h*.18),i.lineTo(p+g/2,f+h*.5),i.lineTo(p+g,f+h*.18),i.fill(),i.beginPath(),i.moveTo(p,f+h*.82),i.lineTo(p+g/2,f+h*.5),i.lineTo(p+g,f+h*.82),i.fill(),_%4===1&&ie(i,p+g*.3,f+h*.42,g*.4,h*.16,o)}}else{let g=h/5;for(let _=0;_*g*2<n;_++){let p=t+_*g*2;for(let m=0;m<3;m++)ie(i,p+m*g*.5,f+h-(m+1)*g*1.4,g*(2-m),g*1.4,a)}}}i.restore()}function Vo(i,t,e,n,s,r,o=.35){i.save(),i.strokeStyle=r,i.lineWidth=o;let a=4,l=n*.62,c=s*.7/a,h=t+n*.04,u=e+s*.82;for(let d=0;d<=a;d++)i.beginPath(),i.moveTo(h,u-d*c),i.lineTo(h+l,u-d*c),i.stroke();i.strokeRect(h,u-a*c,l,a*c);for(let d=0;d<a;d++)for(let g=0;g<6;g++)i.strokeRect(h+l*(.06+g*.155),u-(d+.75)*c,l*.09,c*.5);i.beginPath(),i.moveTo(t,u),i.lineTo(t+n,u),i.stroke();let f=t+n*.8;i.beginPath(),i.moveTo(f,u),i.lineTo(f,e+s*.05),i.moveTo(f-n*.35,e+s*.12),i.lineTo(f+n*.1,e+s*.12),i.moveTo(f,e+s*.05),i.lineTo(f-n*.3,e+s*.12),i.moveTo(f-n*.2,e+s*.12),i.lineTo(f-n*.2,e+s*.3),i.stroke();for(let d=0;d<6;d++){let g=h+l*(d/5);i.beginPath(),i.arc(g,u+s*.08,s*.035,0,6.3),i.stroke()}i.restore()}function nm(i,t,e,n,s,r,o){let a=["\u0627\u0644\u0623\u062D\u062F","\u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062E\u0645\u064A\u0633","\u0627\u0644\u062C\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062A"],l=n/7,c=s/6;a.forEach((f,d)=>vt(i,f,t+n-(d+.5)*l,e+c*.5,c*.38,d>4?o:r)),i.strokeStyle=r,i.globalAlpha=.25,i.lineWidth=.25;for(let f=1;f<=6;f++)i.beginPath(),i.moveTo(t,e+f*c),i.lineTo(t+n,e+f*c),i.stroke();i.globalAlpha=1;let h=1,u=5;for(let f=1;f<6;f++)for(let d=0;d<7;d++){let g=(f-1)*7+d-u+1;g>=1&&g<=31&&vt(i,String(g),t+n-(d+.5)*l,e+(f+.55)*c,c*.4,d>4?o:r,{latin:!0})}}function xu(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.strokeStyle=r,i.fillStyle=r,i.lineWidth=.14,i.lineCap="round",i.lineJoin="round";let o=(...a)=>{i.beginPath(),a.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.stroke()};if(t==="camel"&&(i.beginPath(),i.ellipse(0,0,.55,.28,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(-.05,-.25,.22,.18,0,0,6.3),i.fill(),o([.5,-.05],[.75,-.55],[.95,-.55]),o([-.35,.2],[-.38,.75]),o([-.15,.2],[-.14,.75]),o([.2,.2],[.2,.75]),o([.4,.2],[.44,.75])),t==="ibex"&&(i.beginPath(),i.ellipse(0,0,.5,.2,0,0,6.3),i.fill(),o([.45,-.05],[.6,-.4]),i.beginPath(),i.arc(.35,-.55,.4,-.2,1.4),i.stroke(),o([-.3,.15],[-.32,.7]),o([-.1,.15],[-.1,.7]),o([.15,.15],[.18,.7]),o([.35,.15],[.38,.7])),t==="archer"&&(i.beginPath(),i.arc(0,-.75,.12,0,6.3),i.fill(),o([0,-.6],[0,.1],[-.25,.7]),o([0,.1],[.25,.7]),o([0,-.4],[.45,-.4]),i.beginPath(),i.arc(.35,-.4,.35,-1.2,1.2),i.stroke()),t==="palm"){o([0,.8],[0,-.5]);for(let a of[-2.6,-2.1,-1.6,-1.1,-.6])i.beginPath(),i.moveTo(0,-.5),i.quadraticCurveTo(Math.cos(a)*.4,-.5+Math.sin(a)*.4,Math.cos(a)*.7,-.3+Math.sin(a)*.35),i.stroke()}i.restore()}var st=(i,t={})=>new An(Object.assign({color:i,roughness:.62,metalness:0},t)),rs=(i,t={})=>new An(Object.assign({map:i,roughness:.6,metalness:0,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},t)),On=()=>st("#c9a24e",{roughness:.28,metalness:.9}),os=()=>st("#c9ccd2",{roughness:.25,metalness:.9});function Ut(i,t,e,n,s,r=3){return new Mt(new Pl(i,t,e,r,Math.min(n,i/2-.01,t/2-.01,e/2-.01)),s)}function Dt(i,t,e,n){return new Mt(new Qn(i,t,e),n)}function Ot(i,t,e,n,s=48,r=!1){return new Mt(new is(i,t,e,s,1,r,-Math.PI,Math.PI*2),n)}function Ht(i,t,e,n="top",s={}){let r=new Mt(new wn(i,t),rs(e,s));return n==="top"&&(r.rotation.x=-Math.PI/2),n==="bottom"&&(r.rotation.x=Math.PI/2),n==="back"&&(r.rotation.y=Math.PI),n==="left"&&(r.rotation.y=-Math.PI/2),n==="right"&&(r.rotation.y=Math.PI/2),r}function Wo(i,t,e,n=0,s={}){let r=new Mt(new is(i,i,t,64,1,!0,-Math.PI,Math.PI*2),rs(e,Object.assign({side:di},s)));return r.position.y=n+t/2,r}var bt=(...i)=>{let t=new Vt;return i.forEach(e=>e&&t.add(e)),t},L=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,o),i);function oe(i,t,e,n){let s=new Ke().setFromObject(i);return i.position.x+=t-(s.min.x+s.max.x)/2,i.position.y+=e-s.min.y,i.position.z+=n-(s.min.z+s.max.z)/2,i}function Hs(i,t,e,n={}){let s=st(n.cover||"#555",{roughness:n.rough??.7}),r=bt(L(Ut(i,e,t,1.6,s),0,e/2,0));if(r.add(L(Dt(i-4,e-3,t-3,st(n.pages||"#f6f1e6",{roughness:.9})),-1.2,e/2,0)),n.art&&r.add(L(Ht(i-.4,t-.4,wt(i,t,n.art,5)),0,e+.05,0,-Math.PI/2)),n.elastic){let o=st(n.elastic,{roughness:.5});r.add(L(Dt(5,e+1.2,t+1.2,o),n.elasticX??i/2-14,e/2,0))}return n.spine&&r.add(L(Dt(n.spineW||12,e+.4,t+.4,st(n.spine,{roughness:.6})),(n.spineSide||-1)*(i/2-(n.spineW||12)/2+.1),e/2,0)),r}function Or(i,t,e,n={}){let s=new Vt,r=st(e,{roughness:n.rough??.35,metalness:n.metal??.2}),o=n.accent==="steel"?os():On(),a=i*.62;return s.add(L(Ot(t,t,a,r),-i*.08,0,0,0,0,Math.PI/2)),s.add(L(Ot(t*.98,t*.98,i*.26,n.cap?st(n.cap,{roughness:.35,metalness:.2}):r),i*.36,0,0,0,0,Math.PI/2)),s.add(L(Ot(t*1.03,t*1.03,i*.025,o),i*.22,0,0,0,0,Math.PI/2)),s.add(L(new Mt(new Po(t*.95,i*.12,32),o),-i*.45,0,0,0,0,Math.PI/2)),s.add(L(Dt(i*.3,t*.35,t*.55,o),i*.3,t*1.1,0)),n.print&&s.add(L(Wo(t+.06,a*.8,wt(a*.8,2*Math.PI*t,n.print,8,!0)),-i*.08,0,0,0,0,Math.PI/2)),s.position.y=t,bt(s)}function Ll(i,t,e,n={}){let s=st(e,{roughness:n.rough??.35}),r=bt(L(Ot(i,i*.96,t,s,64,!0),0,t/2,0),L(Ot(i-3,i-3.4,t-4,st(n.inner||e,{roughness:.3,side:Be}),64,!0),0,t/2+2,0),L(Ot(i-3.4,i-3.4,1,st(n.inner||e)),0,4,0),L(Ot(i*.96,i*.96,2,s),0,1,0),L(new Mt(new xn(i-1.5,1.5,12,64),s),0,t,0,Math.PI/2));return n.handle!==!1&&r.add(L(new Mt(new xn(t*.27,4.2,16,40,Math.PI*1.15),s),i+t*.12,t*.52,0,0,0,-Math.PI*.575)),n.band&&r.add(L(Ot(i+.3,i*.96+.3,n.band[1],st(n.band[0],{roughness:.4}),64,!0),0,n.band[1]/2,0)),n.print&&r.add(Wo(i+.45,t*(n.ph||.9),wt(2*Math.PI*i,t*(n.ph||.9),n.print,6,!0),n.py||0)),r}function Sb(i,t,e=0){let n=L(Ot(.6,.6,6,st("#222")),i,t+3,e),s=new Mt(new ti(2.2,16,12),new Tn({color:"#ffc46b"}));return s.scale.set(1,2.4,1),s.position.set(i,t+10,e),bt(n,s)}function vu(i=19,t=16){let e=bt(L(Ot(i,i,t,os(),48,!0),0,t/2,0),L(Ot(i-.6,i-.6,t-2,st("#f4ede0",{roughness:.85})),0,(t-2)/2,0));return e.add(Sb(0,t-4)),e}function Dl(i,t,e,n,s){return bt(L(Ut(i,e,t,.6,st(n,{roughness:.8})),0,e/2,0),s&&L(Ht(i-.2,t-.2,wt(i,t,s,6)),0,e+.05,0,-Math.PI/2))}function im(i,t,e,n,s){let r=bt(L(Ut(i,e,t-16,1.4,st(n,{roughness:.45,metalness:.15})),0,e/2,0));for(let o of[-1,1])r.add(L(Dt(i,e*.3,8,st(n,{roughness:.5,metalness:.15})),0,e*.5,o*(t/2-4)));return s&&r.add(L(Ht(i-.5,t-.5,wt(i,t,s,7)),0,e+.06,0,-Math.PI/2)),r}function sm(i,t,e,n){let s=bt(L(Ut(i,i,t,i*.14,st(e,{roughness:.5})),0,i/2,0));return s.add(L(Ht(i*.8,i*.8,wt(i*.8,i*.8,n,8)),0,i/2,t/2+.1,0)),s.add(L(Dt(i*.82,i*.82,.4,st("#ffffff",{transparent:!0,opacity:.15,roughness:.05})),0,i/2,t/2+1)),s}function yu(i,t,e,n={}){he(i,t,e,n.bg||"#faf7f1");let s=t/2,r=e/2,o=t*.42;for(let l=0;l<60;l++){let c=l/60*Math.PI*2;i.fillStyle=l%5?"#9a8f84":n.tick||"#c05a2b";let h=l%5?o*.95:o*.88;i.save(),i.translate(s+Math.sin(c)*o*.93,r-Math.cos(c)*o*.93),i.rotate(c),i.fillRect(-.25,-(o-h)/2,l%5?.5:.9,o-h),i.restore()}(n.nums||["\u0661\u0662","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669","\u0661\u0660","\u0661\u0661"]).forEach((l,c)=>{let h=c/12*Math.PI*2;vt(i,l,s+Math.sin(h)*o*.7,r-Math.cos(h)*o*.7,o*.17,n.num||"#3b2366",{latin:!!n.roman,w:n.roman?"600":""})}),Wt(i,s,r-o*.38,o*.2,n.num||"#3b2366",["icon","arabic"]),i.strokeStyle=n.hand||"#5b3596",i.lineCap="round",i.lineWidth=o*.05,i.beginPath(),i.moveTo(s,r),i.lineTo(s+o*.42,r+o*.18),i.stroke(),i.lineWidth=o*.035,i.beginPath(),i.moveTo(s,r),i.lineTo(s-o*.5,r-o*.55),i.stroke(),i.fillStyle="#c9a24e",i.beginPath(),i.arc(s,r,o*.05,0,6.3),i.fill()}function Mu(i,t,e,n){let s=new Vt,r=.32,o=t/Math.cos(r),a=st(e,{roughness:.8}),l=L(Dt(i,o,1.6,a),0,t/2,Math.sin(r)*o/2,r),c=L(Dt(i,o,1.6,a),0,t/2,-Math.sin(r)*o/2,-r),h=L(Ht(i-4,o-8,wt(i-4,o-8,n,5)),0,t/2-3,Math.sin(r)*o/2+1,r);s.add(l,c,h,L(Dt(i,1.6,2*Math.sin(r)*o,a),0,.8,0));let u=On();for(let f=0;f<Math.floor(i/9);f++)s.add(L(new Mt(new xn(3,.5,6,16),u),-i/2+6+f*9,t+1,0,0,Math.PI/2));return s}function rm(i,t,e,n={}){let s=bt(L(Ot(i,i*.82,t,st(e,{roughness:.45}),48,!0),0,t/2,0),L(Ot(i*.82,i*.82,2,st(e)),0,1,0),L(Ot(i-2,i-2,2,st("#7b5a3e",{roughness:1})),0,t-6,0)),r=st(n.leaf||"#7fa784",{roughness:.55}),o=st(n.tip||"#c98a9a",{roughness:.55});for(let a=0;a<3;a++)for(let l=0;l<7+a*2;l++){let c=l/(7+a*2)*Math.PI*2+a*.4,h=(3-a)*i*.22,u=i*(.55-a*.12),f=new Mt(new Po(u*.38,u,8),a===0?o:r);f.scale.z=.45,f.position.set(Math.cos(c)*h,t+u*.25+a*4,Math.sin(c)*h),f.lookAt(Math.cos(c)*h*3,t+u*1.2+a*10,Math.sin(c)*h*3),f.rotateX(Math.PI/2),s.add(f)}for(let a=0;a<26;a++)s.add(L(new Mt(new ti(2,6,5),st(a%3?"#e9e2d2":"#c7b7a0")),(Math.random()-.5)*i*1.5,t-5,(Math.random()-.5)*i*1.5));return n.print&&s.add(Wo(i*.91+.4,t*.7,wt(2*Math.PI*i*.91,t*.7,n.print,6,!0),t*.12)),s}function om(i,t,e,n=4){let s=new Vt;for(let r=0;r<n;r++)s.add(L(new Mt(new xn(i-r*.6,t,10,48),st(e,{roughness:.7})),r*.5,t+r*.3,0,Math.PI/2));return s}function Gs(i,t,e,n,s,r,o={}){let a=new Vt,l=o.outerMat||st(s,{roughness:o.rough??.7}),c=st(r,{roughness:.85});a.add(L(Dt(i,n,t,l),0,n/2,0)),a.add(L(Dt(i,e,n,l),0,e/2,t/2-n/2),L(Dt(i,e,n,l),0,e/2,-t/2+n/2)),a.add(L(Dt(n,e,t-2*n,l),i/2-n/2,e/2,0),L(Dt(n,e,t-2*n,l),-i/2+n/2,e/2,0));let h=L(Dt(i-2*n-.4,.6,t-2*n-.4,c),0,n+.3,0);a.add(h);for(let[u,f,d,g,_]of[["front","front",[0,e/2,t/2+.05],i,e],["back","back",[0,e/2,-t/2-.05],i,e],["right","right",[i/2+.05,e/2,0],t,e],["left","left",[-i/2-.05,e/2,0],t,e]])o[u]&&a.add(L(Ht(g,_,wt(g,_,o[u],o.ppm||4)),...d,0,f==="back"?Math.PI:f==="right"?Math.PI/2:f==="left"?-Math.PI/2:0));if(o.insert&&a.add(L(Dt(i-2*n-.4,o.insert[0],t-2*n-.4,st(o.insert[1],{roughness:.95})),0,o.insert[0]/2+n,0)),o.innerWalls)for(let[u,f,d,g]of[["f",[0,e/2+n/2,t/2-n-.05],Math.PI,i-2*n],["b",[0,e/2+n/2,-t/2+n+.05],0,i-2*n],["l",[-i/2+n+.05,e/2+n/2,0],Math.PI/2,t-2*n],["r",[i/2-n-.05,e/2+n/2,0],-Math.PI/2,t-2*n]])a.add(L(new Mt(new wn(g,e-n),c),...f,0,d));return a}var Li=(i,t,e)=>new P(i,t,e),Jo=(i,t,e,n)=>(i.quaternion.setFromRotationMatrix(new Re().makeBasis(Li(...t),Li(...e),Li(...n))),i),Tu=(i,t,e,n)=>{let s=new Vt;return s.position.copy(t),i.position.sub(t),s.add(i),s.rotateOnAxis(e,n),s};var Eb="#5b3596",Fl="#3b2366",qe="#1f2f5e",si="#7b3fc4",Vm=i=>(i.rotation.x=-Math.PI/2,bt(i));function am(){return Hs(150,215,18,{cover:"#2f1d58",elastic:"#2a1650",elasticX:58,art:(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#24154f"),n.addColorStop(.42,"#5a3584"),n.addColorStop(.6,"#c27a4a"),n.addColorStop(.62,"#e4b47e"),n.addColorStop(1,"#f0d3a8"),i.fillStyle=n,i.fillRect(0,0,t,e),ze(i,t,e*.45,"#fff",260,.5,.6),i.fillStyle="#f5ead8",i.beginPath(),i.arc(t*.62,e*.4,7,0,7),i.fill(),i.fillStyle="#a5552f",i.beginPath(),i.moveTo(8,e*.62),i.bezierCurveTo(10,e*.43,40,e*.4,62,e*.47),i.lineTo(66,e*.62),i.closePath(),i.fill(),i.fillStyle="#5a3584",i.beginPath(),i.ellipse(36,e*.58,10,9,0,Math.PI,0),i.fill(),i.fillStyle="#b5633a",i.beginPath(),i.moveTo(78,e*.62),i.lineTo(80,e*.45),i.quadraticCurveTo(105,e*.38,132,e*.46),i.lineTo(136,e*.62),i.fill(),ie(i,92,e*.49,30,e*.13,"#c97a4c"),ie(i,103,e*.55,8,e*.07,"#6d3a24");for(let s=0;s<5;s++)ie(i,92+s*6,e*.475,4,3,"#c97a4c");ie(i,0,e*.62,t,e*.38,"#e9c79b"),i.fillStyle="#d9b07e",i.beginPath(),i.moveTo(0,e*.7),i.quadraticCurveTo(t*.5,e*.64,t,e*.72),i.lineTo(t,e),i.lineTo(0,e),i.fill(),Wt(i,t*.46,34,24,"#f6efe6"),ie(i,t*.38,52,20,.5,"#f6efe6"),vt(i,"ALULA  \xB7  HEGRA",t*.46,e-16,5,"#6d4a37",{latin:!0,ls:1.2})}})}function lm(){return Vm(sm(110,36,"#f4f0e8",(i,t,e)=>yu(i,t,e,{num:Fl,tick:"#c46a2f",hand:Eb})))}function cm(){let i=new Vt,t=43,e=31,n=98,s=st("#f4f2ee",{roughness:.32});i.add(L(Ot(t,e,n,s,64,!0),0,n/2,0),L(Ot(e,e,2,s),0,1,0)),i.add(L(Ot(t+2,t+1.4,7,s,64),0,n+2.5,0),L(Ot(t-3,t-11,7,st("#ecebe8",{roughness:.35}),64),0,n+9,0)),i.add(L(Ut(14,3,7,2,st("#d9d6d0")),0,n+12.4,-t+15));let r=wt(2*Math.PI*38,40,(o,a,l)=>{he(o,a,l,"#b85f37"),ze(o,a,l,"#000",900,.5,.08),o.strokeStyle="#f0dcc4",o.lineWidth=.7;for(let c of[4,l-4]){o.beginPath();for(let h=0;h<=a;h+=5)o.lineTo(h,c+(h/5%2?1.6:-1.6));o.stroke()}["ibex","camel","archer","palm"].forEach((c,h)=>{xu(o,c,20+h*a/4,l/2,13,"#f6e6d3"),vt(o,h%2?"ALULA":"\u0627\u0644\u0639\u064F\u0644\u0627",20+h*a/4+a/8,l/2+1,7.5,"#f6e6d3",h%2?{latin:!0}:{})})},6);return i.add(L(Ot(41.6,37.2,42,rs(r,{roughness:.8}),64,!0),0,56,0)),i}function hm(){let i=st("#c8a253",{metalness:.92,roughness:.42}),t=st("#d9b766",{metalness:1,roughness:.14}),e=st("#b08a3e",{metalness:1,roughness:.2}),n=137,s=[[0,0],[.55,0],[.9,1.4],[2.1,2.6],[4.4,11],[5.05,18],[5.15,24],[5.15,71.2]],r=(c,h)=>new Mt(new _l(c.map(([u,f])=>new ft(u,f)),64),h),o=new Vt;o.add(r([[0,0],[.55,0],[.9,1.4],[2.1,2.6]],e),r(s.slice(3),i)),o.add(r([[5.15,71.2],[5.32,71.6],[5.32,74.4],[5.15,74.8]],t)),o.add(r([[5.15,74.8],[5.15,128],[4.95,129.6],[4.4,131],[0,131]],i)),o.add(r([[0,130.6],[3.35,130.6],[3.4,136.2],[3.1,137],[0,137]],t));let a=new ss;a.moveTo(-1.4,0),a.lineTo(1.4,0),a.lineTo(1.4,22),a.lineTo(2.9,23.5),a.lineTo(2.9,30),a.lineTo(0,32.5),a.lineTo(-2.9,30),a.lineTo(-2.9,23.5),a.lineTo(-1.4,22),a.closePath();let l=new Mt(new Os(a,{depth:1.1,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelSegments:2}),t);l.position.set(0,98,5.5),o.add(l,L(new Mt(new ti(1.25,16,12),t),0,98.6,6.4));for(let c=0;c<3;c++)o.add(L(Dt(5.2-c*.6,.35,.5,st("#a8843a",{metalness:1,roughness:.3})),0,124.5-c*1.8,7.05));return o.add(L(Wo(5.18,30,wt(2*Math.PI*5.15,30,(c,h,u)=>{c.save(),c.translate(h*.5,u*.5),c.rotate(Math.PI/2),Wt(c,0,0,4.4,"#7a5a22",["arabic"]),c.restore()},10,!0)),0,46,0,0,Math.PI,0)),o.rotation.z=-Math.PI/2,o.position.set(-n/2,5.3,0),bt(o)}function um(i){let s=new Vt,r=i;s.add(L(Dt(150,8,250,st(Fl,{roughness:.75})),-r*150/2,8/2,0));let o=wt(250,150,(l,c,h)=>{he(l,c,h,"#c8893f"),ze(l,c,h,"#5a2d0c",600,.5,.1),l.strokeStyle="#f7e6cc",l.lineWidth=.5;for(let u of[7,h-7]){l.beginPath();for(let f=6;f<=c-6;f+=4)l.lineTo(f,u+(f/4%2?1:-1));l.stroke()}if(r<0)Wt(l,c/2,30,20,"#fbf0e2"),vt(l,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643",c/2,62,13,"#fbf0e2"),ni(l,["\u0641\u064A \u062A\u062C\u0631\u0628\u0629 \u0625\u0647\u062F\u0627\u0621 \u0645\u0633\u062A\u0648\u062D\u0627\u0629","\u0645\u0646 \u0627\u0644\u0639\u064F\u0644\u0627"],c/2,78,6,"#fbf0e2"),ie(l,c/2-15,96,30,.4,"#fbf0e2"),vt(l,"\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0646\u0628\u0637\u064A\u0629",c/2,108,7.5,"#fbf0e2"),vt(l,"NABATAEAN NUMERALS",c/2,116,3.6,"#fbf0e2",{latin:!0,ls:.6}),["\u05DF","\u0254","X","|","\u1614","\u2144","\u13C6","IX"].forEach((u,f)=>{vt(l,u,c/2+45-f%4*30,128+Math.floor(f/4)*12,6,"#fbf0e2",{latin:!0})});else{vt(l,"\u0627\u0644\u062F\u0627\u062F\u0627\u0646\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",c/2,26,11,"#fbf0e2"),vt(l,"DADANITIC TO ARABIC LETTER GUIDE",c/2,36,3.6,"#fbf0e2",{latin:!0,ls:.5});let u=["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0644","\u0645","\u0646"],f=["\u10C4","H","\u10A8","\u1455","\u13AC","\u0393","\u15F0","\u144E"];u.forEach((d,g)=>{let _=g<4?c/2+40:c/2-40,p=54+g%4*22;vt(l,d,_+14,p,8,"#fbf0e2"),vt(l,f[g],_-14,p,8,"#fbf0e2",{latin:!0}),l.globalAlpha=.4,ie(l,_-26,p+9,52,.3,"#fbf0e2"),l.globalAlpha=1})}},5),a=new Mt(new wn(250,150),rs(o));return a.position.set(-r*150/2,-.06,0),Jo(a,r<0?[0,0,-1]:[0,0,1],[-r,0,0],[0,-1,0]),s.add(a),s}function Tb(){let n={nb:am,pen:hm,clock:lm,cup:cm},s=()=>Gs(300,250,110,8,Fl,"#e5d1ad",{insert:[86,"#e2cda7"],rough:.75}),r=()=>{let l=new Vt;return l.add(oe(am(),-62,92,0),oe(L(hm(),0,0,0,0,Math.PI/2),28,94,0),oe(lm(),88,94,-58),oe(cm(),88,8,62)),l},o=l=>{let c=um(-1),h=um(1);return c.position.set(-300/2,110,0),h.position.set(300/2,110,0),l&&(c.rotation.z=Rn.degToRad(100),h.rotation.z=Rn.degToRad(-100)),bt(c,h)},a=()=>{let l=bt(L(Ut(110,3,52,4,On()),0,1.5,0),L(Ht(104,46,wt(104,46,(c,h,u)=>Wt(c,h/2,u/2,34,Fl),5,!0)),0,3.1,0,-Math.PI/2));return l.position.y=118,l};return{full:()=>bt(s(),r(),o(!0)),box:()=>bt(s(),o(!1),a()),...n}}var pi="#18234a",as="#0b1230",Vs="#34477c";function wb(i,t,e,n,s,r){let o=Math.floor((e-t)/(s*1.6));for(let a=0;a<o;a++){let l=t+(a+.5)*(e-t)/o;if(a%2)i.strokeStyle=r,i.lineWidth=.5,i.beginPath(),i.moveTo(l,n-s/2),i.lineTo(l+s/2,n),i.lineTo(l,n+s/2),i.lineTo(l-s/2,n),i.closePath(),i.stroke(),i.fillStyle=r,i.fillRect(l-.8,n-.8,1.6,1.6);else{i.strokeStyle=r,i.lineWidth=.4,i.beginPath(),i.moveTo(l,n+s/2),i.lineTo(l,n-s/2);for(let c=0;c<3;c++)i.moveTo(l,n+s/4-c*s/4),i.lineTo(l+s/5,n-c*s/4),i.moveTo(l,n+s/4-c*s/4),i.lineTo(l-s/5,n-c*s/4);i.stroke()}}i.fillStyle=r;for(let a=t;a<e;a+=4)i.beginPath(),i.moveTo(a,n+s*.75),i.lineTo(a+2,n+s*.75+2.5),i.lineTo(a+4,n+s*.75),i.fill()}function fm(){return Hs(150,215,18,{cover:pi,elastic:"#3a5aa8",elasticX:58,art:(i,t,e)=>{he(i,t,e,pi),ze(i,t,e,"#000",900,.5,.06),ii(i,3,3,t-6,e-6,Vs),Wt(i,t*.45,56,26,as),wb(i,12,t-24,e-40,9,as)}})}function dm(){return bt(L(Ut(64,9,98,7,st(pi,{roughness:.7})),0,4.5,0),L(Ht(62,96,wt(62,96,(t,e,n)=>{ii(t,2.5,2.5,e-5,n-5,Vs),Wt(t,e/2,n*.55,20,as),t.fillStyle="rgba(8,14,36,.45)",t.beginPath(),t.arc(e/2,0,12,0,Math.PI),t.fill()},6,!0)),0,9.1,0,-Math.PI/2))}function Ab(i=!0){let t=st(pi,{roughness:.7}),e=st(as,{roughness:.75}),n=new Vt,s=Rn.degToRad(70),r=bt(L(Ut(64,2.2,98,7,t),0,1.1,-49),L(Dt(16,.4,56,e),0,2.3,-40));n.add(r);let o=new Vt;o.add(L(Ut(64,98,7,7,t),0,49,-3.5)),o.add(L(Dt(46,14,.6,st("#f4f1ee")),0,93,-7.2)),o.add(L(new Mt(new xn(22,1.4,8,48),st("#d9d4e3",{metalness:.5,roughness:.3})),0,49,.1)),o.add(L(Ht(40,18,wt(40,18,(f,d,g)=>Wt(f,d/2,g/2,14,as),8,!0)),0,82,.2,0,0,0)),o.rotation.x=-(Math.PI/2-s),n.add(o);let a=new P(0,55*Math.sin(s),-55*Math.cos(s)-7*Math.sin(s)),l=new P(0,2.4,-62),c=a.distanceTo(l),h=a.clone().add(l).multiplyScalar(.5),u=Dt(14,c,2,e);if(u.position.copy(h),u.rotation.x=Math.atan2(a.z-l.z,a.y-l.y),n.add(u),i){let f=bt(L(Ut(150,72,8,10,st("#1d1d22",{roughness:.3})),0,0,4),L(Ut(142,64,.4,8,new Tn({color:"#2c2f45"})),0,0,8.1));f.position.set(0,49*Math.sin(s)+.1,49*Math.cos(s)*-1+.3),f.rotation.x=o.rotation.x,f.position.y+=0,n.add(f),f.position.set(0,49*Math.sin(s),-49*Math.cos(s)),f.translateZ(.2)}return n}function pm(){return bt(L(Ut(66,4,92,4,st(pi,{roughness:.7})),0,2,0),L(Ht(66,92,wt(66,92,(i,t,e)=>{ii(i,2,2,t-4,e-4,Vs),ie(i,9,22,t-18,e-32,"#c9d3ea",3),ko(i,9,22,t-18,e-32,Vs,.5,3),ie(i,t/2-9,4,18,11,as,2)},6,!0)),0,4.1,0,-Math.PI/2),L(Ot(2.2,2.2,1.6,os()),0,5,-36))}function mm(){return bt(L(Ut(34,4,82,4,st("#2a3c70",{roughness:.7})),0,2,10),L(Ht(34,82,wt(34,82,(i,t,e)=>{ii(i,2,2,t-4,e-4,Vs),i.strokeStyle="#e9d9b8",i.lineWidth=1;for(let n of[14,9,4])i.beginPath(),i.moveTo(t/2,e*.6-n),i.lineTo(t/2+n,e*.6),i.lineTo(t/2,e*.6+n),i.lineTo(t/2-n,e*.6),i.closePath(),i.stroke()},6,!0)),0,4.1,10,-Math.PI/2),L(new Mt(new xn(13,1.6,10,40),os()),0,3,-43,Math.PI/2),L(Ot(2.4,2.4,1.6,os()),0,5,-22))}function gm(){let i=st("#cfd2d8",{metalness:.95,roughness:.2});return bt(L(Ut(28,3.2,24,3,i),0,1.6,0),L(Ht(22,18,wt(22,18,(t,e,n)=>Wt(t,e/2,n/2+.5,22,pi,["icon"]),10,!0)),0,3.3,0,-Math.PI/2),L(Ot(2.4,2.4,3,os()),0,-1.5,0))}function Rb(){let i={nb:fm,pen:()=>Or(140,4.5,"#c9cdd6",{accent:"steel",metal:.7,rough:.25}),stand:dm,standOpen:Ab,ch:pm,kc:mm,pin:gm},t=424,e=326,n=42,s=120,r=()=>st(pi,{roughness:.66}),o=wt(t,s,(p,m,v)=>{he(p,m,v,pi),ze(p,m,v,"#000",1600,.6,.06),ii(p,4,4,m-8,v-8,Vs),Wt(p,m/2,v*.62,30,as);let x=(y,S,b,w)=>{p.strokeStyle=w,p.lineWidth=.8,p.beginPath(),p.moveTo(y,S-b),p.lineTo(y+b,S),p.lineTo(y,S+b),p.lineTo(y-b,S),p.closePath(),p.stroke()};for(let[y,S]of[[24,m*.3],[m*.7,m-24]]){p.fillStyle=as,p.fillRect(y,v*.25+8,S-y,.6);for(let b=y+6;b<S-3;b+=13)x(b,v*.25,4.6,"#6a7db5"),x(b,v*.25,1.8,"#6a7db5")}p.fillStyle="rgba(255,255,255,.05)",p.fillRect(0,0,m,1.2)},3),a=wt(t,e,(p,m,v)=>{he(p,m,v,pi),ze(p,m,v,"#000",2600,.6,.06),ii(p,4,4,m-8,v-8,Vs)},3),l=()=>bt(L(Ut(t,3,s,10,r()),0,1.5,0),L(Ht(t,s,o),0,3.1,0,-Math.PI/2),L(Ot(9,9,1.4,st("#2b3b6c",{roughness:.5})),0,-.4,s/2-18)),c=()=>bt(L(Ut(t,n,e,14,r()),0,n/2,0),L(Ht(t,e,a),0,n+.1,0,-Math.PI/2)),h=()=>L(new Mt(new is(n/2+1.6,n/2+1.6,t-2,40,1,!0,Math.PI/2,Math.PI),st(pi,{roughness:.66,side:Fe})),0,n/2,0,0,0,Math.PI/2),u=14,f=4,d=()=>[oe(fm(),-108,f,0),oe(L(i.pen(),0,0,0,0,Math.PI/2),-16,f,0),oe(dm(),55,f,-62),oe(pm(),55,f,70),oe(gm(),150,f,-95),oe(mm(),150,f,40)],g=wt(400,300,(p,m,v)=>{he(p,m,v,"#2a3a6c"),ze(p,m,v,"#000",9e3,.5,.12),ze(p,m,v,"#fff",5e3,.4,.06)},2),_=p=>{let m=new ss,v=10,x=200,y=150;m.moveTo(-x+v,-y),m.lineTo(x-v,-y),m.quadraticCurveTo(x,-y,x,-y+v),m.lineTo(x,y-v),m.quadraticCurveTo(x,y,x-v,y),m.lineTo(-x+v,y),m.quadraticCurveTo(-x,y,-x,y-v),m.lineTo(-x,-y+v),m.quadraticCurveTo(-x,-y,-x+v,-y);for(let w of p){let I=new Ke().setFromObject(w),M=I.min.x-2.5,A=I.max.x+2.5,N=I.min.z-2.5,G=I.max.z+2.5,Y=Math.min(4,(A-M)/2-.1,(G-N)/2-.1),D=new ns;D.moveTo(M+Y,-G),D.lineTo(A-Y,-G),D.quadraticCurveTo(A,-G,A,-G+Y),D.lineTo(A,-N-Y),D.quadraticCurveTo(A,-N,A-Y,-N),D.lineTo(M+Y,-N),D.quadraticCurveTo(M,-N,M,-N-Y),D.lineTo(M,-G+Y),D.quadraticCurveTo(M,-G,M+Y,-G),m.holes.push(D)}let S=st("#33447a",{map:g,roughness:1,side:Fe}),b=new Mt(new Os(m,{depth:u-f,bevelEnabled:!0,bevelThickness:1.2,bevelSize:1.2,bevelSegments:2,curveSegments:6}),S);return b.rotation.x=-Math.PI/2,b.position.y=f,bt(L(Ut(400,f,300,1.5,S),0,f/2,0),b)};return{full:()=>{let m=c();m.position.set(0,0,-345);let v=L(Dt(t-18,n-10,2,st("#060a1c",{roughness:.9})),0,n/2,-345-e/2-.6),x=l();x.position.set(0,0,-345-e/2-s/2-2),x.rotation.y=Math.PI;let y=d();return bt(m,v,x,_(y),...y)},box:()=>{let p=-e/2+n/2,m=l();m.position.set(0,n+.2,p+s/2),m.rotation.y=Math.PI;let v=h();v.position.z=p;let x=bt(c(),v,m);return x.rotation.y=Math.PI,x},...i}}var wu={r:"#8e1b22",k:"#151515",w:"#efe8dc"};function Ul(i){let t=[["\u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629","\u0642\u0647\u0648\u0629 3 \u0641\u064A 1","\u0667 \u062F\u064A\u0633\u0645\u0628\u0631 \u0625\u0644\u0649 \u0661\u0664 \u064A\u0646\u0627\u064A\u0631","#7c1c1f","#e5c27a","#f5e9da"],["\u0627\u0644\u0634\u0628\u0637","\u0643\u0631\u0643 \u0628\u0627\u0644\u062D\u0644\u064A\u0628","\u0661\u0665 \u064A\u0646\u0627\u064A\u0631 \u0625\u0644\u0649 \u0669 \u0641\u0628\u0631\u0627\u064A\u0631","#151515","#e5c27a","#f5e9da"],["\u0627\u0644\u0639\u0642\u0627\u0631\u0628","\u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629 \u0633\u0627\u062E\u0646\u0629","\u0645\u0646 \u0661\u0660 \u0641\u0628\u0631\u0627\u064A\u0631","#d39a1b","#1d1712","#1d1712"]][i];return im(62,140,5,t[3],(e,n,s)=>{he(e,n,s,t[3]),ze(e,n,s,"#000",500,.5,.08);for(let r of[0,s-9])for(let o=0;o<n;o+=1.6)ie(e,o,r,.6,9,"rgba(0,0,0,.18)");Wt(e,n/2,22,13,t[4]),ie(e,n*.3,32,n*.4,.4,t[4]),vt(e,t[0],n/2,42,8.5,t[5]),vt(e,"\u2615",n/2,54,6,t[4],{latin:!0}),vt(e,t[1],n/2,63,5.2,t[4]),Go(e,0,71,n,9,{r:"#efe8dc",k:"#151515",w:"#efe8dc"}),vt(e,t[2],n/2,90,4.4,t[5]),vt(e,"\u0645\u0648\u0633\u0645 \u0645\u0646 \u0645\u0648\u0627\u0633\u0645 \u0627\u0644\u0634\u062A\u0627\u0621",n/2,98,3.8,t[5]),ie(e,n/2-5,106,10,.5,t[4]),vt(e,"\u0662\u0660 \u062C\u0645",n/2,116,4,t[4])})}var Xo=(i,t,e={})=>n=>{Go(n,0,0,i,t,wu),e.plate&&(ie(n,i/2-34,t*.5-14,68,28,"#1d1715",2),Wt(n,i/2,t*.5,18,"#d9b25c"))};function _m(){let i=new Vt,t=st("#f7f4ee",{roughness:.25});return i.add(L(Ot(40,33,58,t,64,!0),0,29,0),L(Ot(36,30,54,st("#f3efe8",{side:Be,roughness:.2}),64,!0),0,31,0),L(Ot(33,33,2,t),0,1,0),L(Ot(30,30,1,st("#efe9df")),0,5,0)),i}function xm(){let i=new Vt,t=wt(2*Math.PI*30,150,(r,o,a)=>{Go(r,0,0,o,a,wu),ze(r,o,a,"#fff",1500,.6,.12)},4);i.add(L(Ot(30,30,150,st("#7a2020",{map:t,roughness:1}),48),0,30,0,0,0,Math.PI/2));let e=wt(2*Math.PI*31,46,(r,o,a)=>{he(r,o,a,"#1b1716"),Wt(r,o/2+o*.25,a/2,16,"#d9b25c")},6);i.add(L(Ot(31.2,31.2,46,st("#1b1716",{map:e,roughness:.6}),48,!0),0,30,0,Math.PI/2,0,Math.PI/2));let n=st("#e8dcc4",{roughness:1}),s=st("#7a2020",{roughness:1});for(let r of[-1,1])for(let o=0;o<26;o++){let a=o/26*Math.PI*2,l=22+o%3*2.5;i.add(L(Ot(.9,.6,13+o%4*2,o%2?n:s,6),r*81,30+Math.sin(a)*l,Math.cos(a)*l,0,0,Math.PI/2))}return i.add(L(Ut(150,1.6,9,.6,st("#7a2020",{map:t,roughness:1})),0,30+30.4,3,-.25,0,0)),i}function Cb(){let s=[-95,8,43],r=[-40,-40,138,56],o=()=>{let f=new ss;f.moveTo(-286/2,-196/2),f.lineTo(286/2,-196/2),f.lineTo(286/2,196/2),f.lineTo(-286/2,196/2),f.closePath();let d=new ns;d.absarc(s[0],-s[1],s[2],0,Math.PI*2,!0),f.holes.push(d);let[g,_,p,m]=r,v=10,x=new ns;x.moveTo(g+v,-m),x.lineTo(p-v,-m),x.quadraticCurveTo(p,-m,p,-m+v),x.lineTo(p,-_-v),x.quadraticCurveTo(p,-_,p-v,-_),x.lineTo(g+v,-_),x.quadraticCurveTo(g,-_,g,-_-v),x.lineTo(g,-m+v),x.quadraticCurveTo(g,-m,g+v,-m),f.holes.push(x);let y=st("#e8dfca",{roughness:.95}),S=new Mt(new Os(f,{depth:46,bevelEnabled:!1,curveSegments:48}),y);return S.rotation.x=-Math.PI/2,S.position.y=30,bt(L(Dt(286,23,196,y),0,7+11.5,0),S)},a=()=>bt(Gs(300,210,95,7,"#7a1a1f","#e7ddc8",{front:Xo(300,95,{plate:!0}),back:Xo(300,95),left:Xo(210,95),right:Xo(210,95),ppm:5}),o()),l=h=>{let u=new Vt;u.add(L(Ut(304,28,214,2,st("#7a1a1f",{roughness:.9})),0,28/2,0)),u.add(L(Ht(304,214,wt(304,214,Xo(304,214,{plate:!0}),4)),0,28+.06,0,-Math.PI/2));for(let d of[-1,1])u.add(L(Ht(304,28,wt(304,28,(g,_,p)=>Go(g,0,0,_,p,wu),4)),0,28/2,d*(210/2+2.06),0,d<0?Math.PI:0));let f=new Mt(new wn(294,204),rs(wt(294,204,(d,g,_)=>{he(d,g,_,"#f3ead9"),ze(d,g,_,"#a08a6a",700,.5,.12);for(let p=0;p<g;p+=8)xu(d,p%16?"camel":"palm",p+4,6,3.6,"#1d1715");ie(d,g*.18,_*.62,g*.64,14,"#1d1715"),vt(d,"\u062B\u0644\u0627\u062B \u0645\u0648\u0627\u0633\u0645\u060C \u062B\u0644\u0627\u062B \u0645\u0634\u0631\u0648\u0628\u0627\u062A",g/2,_*.62+7,8,"#e0ba63"),ni(d,["\u0647\u0646\u0627 \u0627\u0644\u0645\u0631\u0628\u0639\u0627\u0646\u064A\u0629 \u0648\u0637\u0627\u0628 \u062C\u0648\u0647\u0627\u060C \u0648\u0627\u0644\u0634\u0628\u0637 \u062F\u0641\u0651\u0646\u0647\u0627\u060C \u0648\u0627\u0644\u0639\u0642\u0627\u0631\u0628 \u062D\u0644\u062A","\u0628\u0634\u0631\u0627\u0628\u0647\u0627... \u062B\u0644\u0627\u062B \u0646\u0643\u0647\u0627\u062A \u0644\u062B\u0644\u0627\u062B \u0644\u062D\u0638\u0627\u062A \u0645\u0646 \u0634\u062A\u0627\u0626\u0646\u0627 \u0627\u0644\u062C\u0645\u064A\u0644."],g/2,_*.74,4.6,"#2a2521"),Wt(d,g/2,_*.9,14,"#b48a3c")},4)));f.position.set(0,-.06,0),Jo(f,[1,0,0],[0,0,1],[0,-1,0]),u.add(f);for(let d=0;d<3;d++){let g=Ul(d);g.rotation.x=Math.PI,g.position.set(-82+d*82,-.2,-38),u.add(g)}return u.position.set(0,95,0),h?Tu(u,Li(0,95,-210/2-2),Li(1,0,0),Rn.degToRad(-90)):u},c=()=>bt(oe(_m(),s[0],30,s[1]),oe(xm(),(r[0]+r[2])/2,30,(r[1]+r[3])/2));return{full:()=>bt(a(),c(),l(!0)),box:()=>bt(a(),l(!1)),s1:()=>Ul(0),s2:()=>Ul(1),s3:()=>Ul(2),cup:_m,socks:xm}}var Br="#e8cfa6",Yo="#ebb8bd",hn="#b3245c",$o=(i,t)=>st(Br,{map:wt(i,t,(e,n,s)=>{he(e,n,s,Br),Ho(e,n,s,"#a37a48",90,.18)},2),roughness:.65});function vm(){return rm(45,78,"#efe4d2",{print:(i,t,e)=>Wt(i,t/2,e*.5,20,hn)})}function ym(){let i=new Vt,t=st(Yo,{roughness:.45}),e=st("#f6f3ef",{roughness:.35}),n=On(),s=L(Ut(34,5,52,3,t),0,2.5,0),r=L(Ut(34,5,46,3,t),0,15,3,-.18,0,0);i.add(s,r,L(Ot(4.5,4.5,34,e),0,12,-24,0,0,Math.PI/2));for(let c of[22,16,10])i.add(L(Dt(30,1.2,2,st("#e7c3c9",{roughness:.8})),0,18.6+(c-10)*-.18,c));i.add(L(Dt(30,1.2,40,st("#d8a2ab",{roughness:.95})),0,5.4,2));let o=L(Ut(30,58,22,8,e),0,51,-22);i.add(o),i.add(L(Ot(4.2,4.2,2,n),0,58,-10.8,Math.PI/2,0,0),L(Ut(9,3.5,2,1.5,st("#3a3a3c")),0,24,-10.8)),i.add(L(Ht(24,18,wt(24,18,(c,h,u)=>Wt(c,h/2,u/2,10,hn),10,!0)),0,40,-10.9,0,0,0));let a=new Co([new P(0,80,-22),new P(0,125,-26),new P(0,160,-6),new P(0,170,30)]);i.add(new Mt(new vl(a,48,3,12,!1),e));for(let c=0;c<18;c++){let h=a.getPoint(c/18);i.add(L(new Mt(new xn(3.1,.35,6,16),e),h.x,h.y,h.z,Math.PI/2,0,0))}let l=bt(L(Ot(18,18,9,t,48),0,0,0),L(Ot(15,15,.6,new Tn({color:"#fff3d6"}),48),0,-4.8,0),L(new Mt(new xn(18,.7,8,48),n),0,0,0,Math.PI/2,0,0));return l.position.set(0,168,42),l.rotation.x=.35,i.add(l),i}function Mm(){return Ll(40,95,"#efb9bf",{inner:"#f3d0d3",print:(i,t,e)=>{Wt(i,t/2,e*.36,20,hn),i.strokeStyle="#c9a24e",i.lineWidth=1,i.beginPath();let n=e*.72,s=t/2-34;i.moveTo(s,n),i.lineTo(s+18,n),i.lineTo(s+22,n-8),i.lineTo(s+27,n+9),i.lineTo(s+31,n-3),i.lineTo(s+34,n),i.lineTo(s+44,n),i.stroke(),i.beginPath(),i.moveTo(s+52,n+4),i.bezierCurveTo(s+40,n-4,s+48,n-12,s+52,n-5),i.bezierCurveTo(s+56,n-12,s+64,n-4,s+52,n+4),i.stroke(),i.beginPath(),i.moveTo(s+60,n),i.lineTo(s+70,n),i.stroke()}})}function bm(){let i=Hs(165,215,24,{cover:"#dcc8b2",rough:.95,art:(t,e,n)=>{he(t,e,n,"#dccab4"),ze(t,e,n,"#7d6650",3e3,.6,.12),t.strokeStyle="#c9a24e",t.lineWidth=1,t.beginPath(),t.moveTo(e/2,24),t.bezierCurveTo(e/2-10,16,e/2-6,10,e/2,15),t.bezierCurveTo(e/2+6,10,e/2+10,16,e/2,24),t.stroke(),vt(t,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",e/2,44,15,hn),vt(t,"\u0635\u0641\u062D\u0629 \u0644\u0643\u0644 \u064A\u0648\u0645... \u062E\u0637\u0648\u0629 \u0646\u062D\u0648 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",e/2,62,6,hn),Wt(t,e*.4,104,22,hn),ie(t,e*.56,120,52,56,"#f8f3ea",2),ie(t,e*.58,126,40,12,"#c03a6b"),ie(t,e*.58,141,40,12,"#efb9c4"),ie(t,e*.58,156,40,12,"#f3e6c3"),vt(t,"\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A",e*.58+46,148,3.6,hn,{rot:Math.PI/2})}});return["#c03a6b","#efb9c4","#f3e6c3"].forEach((t,e)=>i.add(L(Dt(8,1,12,st(t)),85,23,-60+e*40))),i}function Sm(){let i=bt(L(Ut(48,2,178,3,st("#e7aab3",{roughness:.8})),0,1,0),L(Ht(46,176,wt(46,176,(e,n,s)=>{vt(e,"\u062A\u0648\u0642\u0641 \u0647\u0646\u0627... \u0648\u062A\u0646\u0641\u0651\u0633",n/2,s*.45,8,hn,{rot:Math.PI/2}),Wt(e,n/2,s-22,10,hn)},6,!0)),0,2.1,0,-Math.PI/2)),t=new Vt;for(let e=0;e<26;e++){let n=e/26*Math.PI*2;t.add(L(Ot(.6,.6,52,st("#d27b8c",{roughness:.9})),Math.cos(n)*3,0,Math.sin(n)*1.5-26,Math.PI/2))}return t.add(L(Ot(4,4,8,st("#d27b8c")),0,0,0,Math.PI/2)),t.position.set(10,2,-98),t.rotation.y=.5,i.add(t),i}function Pb(){let s=()=>$o(400,320),r=()=>{let c=new Vt,h=s();c.add(L(Dt(360,12,240,h),0,6,0),L(Dt(360,12,240,h),0,294,0),L(Dt(12,300,240,h),-174,150,0),L(Dt(12,300,240,h),174,150,0),L(Dt(360,300,12,h),0,150,-114)),c.add(L(Dt(336,14,228,h),0,158,6)),c.add(L(Ut(362,72,14,2,st(Yo,{roughness:.7})),0,264,120),L(Ht(360,70,wt(360,70,(u,f,d)=>{Wt(u,f/2,d/2,34,hn),vt(u,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",f*.82,d/2,9,hn),vt(u,"HEALING KIT",f*.16,d/2,6.5,hn,{latin:!0,w:"600",ls:.8})},5,!0)),0,264,127.1));for(let u of[-1,1])c.add(L(Ht(240,300,wt(240,300,(f,d,g)=>{he(f,d,g,Br),Ho(f,d,g,"#a37a48",70,.18)},2)),u*180.06,150,0,0,u*Math.PI/2));return c},o=c=>{let h=new Vt,u=s();h.add(L(Dt(330,8,210,u),0,4,0),L(Dt(330,92,8,u),0,46,-101),L(Dt(8,92,210,u),-161,46,0),L(Dt(8,92,210,u),161,46,0)),h.add(L(Dt(336,118,10,u),0,59,110),L(Ht(336,118,wt(336,118,(g,_,p)=>{Wt(g,_*.3,p*.55,26,hn),vt(g,"\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0634\u0627\u0641\u064A",_*.74,p*.55,11,hn),g.fillStyle="rgba(80,50,20,.35)",g.beginPath(),g.ellipse(_/2,0,20,12,0,0,Math.PI),g.fill()},4,!0)),0,59,115.1));let f=bt(L(Ut(78,10,196,6,st("#e8b9c0",{roughness:.95})),0,5,0),L(Ut(66,4,184,6,st("#d99aa4",{roughness:.98})),0,8.5,0)),d=ym();return d.rotation.set(-Math.PI/2,0,0),d.position.set(0,26,82),h.add(oe(bm(),-70,8,0),oe(bt(f,d),92,8,0),oe(Sm(),148,8,0)),h.position.set(0,16,c?110:0),h},a=(c,h)=>{let u=new Vt,f=180,d=228;return u.add(L(Dt(f,d,10,st(Yo,{roughness:.72})),-c*f/2,d/2,0)),u.add(L(Ht(f,d,wt(f,d,(g,_,p)=>{he(g,_,p,Yo);let m=c<0?_:0;g.save(),g.beginPath(),g.moveTo(m+(c<0?-150:150),p-14),g.lineTo(m+(c<0?-150:150),120),g.arc(m,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),g.lineTo(m,p-14),g.closePath(),g.clip(),Il(g,0,0,_,p,"#c98a92",5,.5),g.restore(),g.strokeStyle="#c9a24e",g.lineWidth=1,g.beginPath(),g.moveTo(m+(c<0?-150:150),p-14),g.lineTo(m+(c<0?-150:150),120),g.arc(m,120,150,c<0?Math.PI:0,c<0?Math.PI*1.5:-Math.PI/2,c>0),g.stroke()},3)),-c*f/2,d/2,5.1)),u.add(L(Ht(f,d,wt(f,d,(g,_,p)=>{he(g,_,p,Br),Ho(g,_,p,"#a37a48",60,.18),ie(g,c<0?0:_-6,0,6,p,Yo);let m=c<0?["\u0623\u0646\u062A \u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"]:["\u063A\u062F\u0627\u064B \u0623\u062C\u0645\u0644","\u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"];ni(g,m,_/2,56,17,hn),Wt(g,_/2,160,30,hn)},3)),-c*f/2,d/2,-5.1,0,Math.PI)),u.add(L(new Mt(new ti(10,24,16),$o(20,20)),-c*(f-22),d/2,14),L(Ot(4,4,8,$o(8,8)),-c*(f-22),d/2,8,Math.PI/2,0,0)),u.position.set(c*360/2,12,126),h&&(u.rotation.y=Rn.degToRad(c<0?-115:115)),u},l=()=>bt(oe(vm(),-75,165,10),oe(Mm(),75,165,10));return{full:()=>bt(r(),l(),o(!0),a(-1,!0),a(1,!0)),box:()=>bt(r(),a(-1,!1),a(1,!1)),pot:vm,light:ym,mug:Mm,journal:bm,bookmark:Sm}}var Su="#ead5ad",Em="#a9c2da";function Tm(){let i=bt(L(Ut(172,4,94,2,st("#a9c8e8",{roughness:.95})),0,2,0),L(Ht(172,94,wt(172,94,(t,e,n)=>{he(t,e,n,"#a9c8e8");for(let s=1;s<4;s++)ie(t,0,s*n/4-1,e,2,"rgba(40,80,130,.18)");for(let s of[5,e-5])for(let r=4;r<n;r+=3)ie(t,s-2,r,4,1,"rgba(255,255,255,.6)");Wt(t,e/2,n/2,30,si)},5)),0,4.1,0,-Math.PI/2));for(let t of[-1,1]){let e=new Mt(new xn(34,1.3,8,40),st("#ffffff"));e.scale.set(1,.55,1),e.rotation.x=Math.PI/2,e.position.set(t*58,4.6,0),i.add(e)}return i}function wm(){return bt(L(Ut(52,24,104,10,st("#f7f7f5",{roughness:.3})),0,12,0),L(Ut(40,20,18,4,st("#9dbad6",{roughness:.4})),0,12,60),L(Ht(46,90,wt(46,90,(i,t,e)=>{Wt(i,t/2,22,12,si),vt(i,"\u0645\u0639\u0642\u0645 \u064A\u062F\u064A\u0646",t/2,46,7.5,qe),vt(i,"HAND SANITIZER 70% \xB7 50 ml",t/2,58,3,qe,{latin:!0})},7,!0)),0,24.1,-6,-Math.PI/2))}function Am(){return Hs(150,210,18,{cover:"#93b2cf",elastic:"#1f3a72",elasticX:52,rough:.9,art:(i,t,e)=>{he(i,t,e,"#93b2cf"),ze(i,t,e,"#2b4c70",2500,.6,.12),Wt(i,t*.45,40,26,"#f6f8fb"),vt(i,"\u064A\u0648\u0645\u064A\u0627\u062A \u0627\u0644\u062A\u0639\u0627\u0641\u064A",t*.45,104,13,"#f6f8fb"),vt(i,"WELLNESS JOURNAL",t*.45,118,4,"#f6f8fb",{latin:!0,ls:1})}})}function Fr(i){let t=[["\u0634\u0641\u0627\u0621","\u0639\u0627\u062C\u0644","#dfe2f3"],["\u0623\u0646\u062A","\u0623\u0642\u0648\u0649","#f3e4c4"],["\u063A\u062F\u0627\u064B","\u0623\u062C\u0645\u0644","#d4ece2"]][i];return bt(L(Ut(82,20,82,1.5,st(t[2],{roughness:.9})),0,10,0),L(Ht(82,82,wt(82,82,(e,n,s)=>{ni(e,[t[0],t[1]],n/2,20,15,qe,1.05),Wt(e,n/2,66,12,si)},6)),0,20.1,0,-Math.PI/2))}function Rm(){return Dl(112,160,3,"#f6f0e4",(i,t,e)=>{he(i,t,e,"#f6f0e4"),ko(i,6,6,t-12,e-12,"#c9a24e",.7),vt(i,"\u0623\u0647\u0644\u0627\u064B \u0628\u0643\u0645",t/2,30,13,qe),ni(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0625\u0642\u0627\u0645\u0629 \u0645\u0631\u064A\u062D\u0629","\u0648\u0634\u0641\u0627\u0621\u064B \u0639\u0627\u062C\u0644\u0627\u064B \u0628\u0625\u0630\u0646 \u0627\u0644\u0644\u0647"],t/2,52,7,qe),ni(i,["Wishing you a comfortable stay","and a speedy recovery"],t/2,82,3.6,qe,1.5,{latin:!0}),Wt(i,t/2,138,22,si)})}function Cm(){let i=bt(L(Ot(36,36,24,$o(80,80),64),0,12,0));return i.add(L(vu(22,14),0,16,0)),i.add(L(Ot(10,10,3,st("#c9ccd2",{metalness:.9,roughness:.25}),32),0,-1.4,0)),i}function Ib(){return bt(L(Ot(38.5,38.5,.3,st("#6f8aa6",{roughness:1}),64),0,53.05,0),L(Ot(36.6,36.6,.3,st("#56718e",{roughness:1}),64),0,53.2,0),L(Ot(10,10,3,st("#c9ccd2",{metalness:.9,roughness:.25}),32),0,35.5,0))}function Nl(i,t,e){return Gs(i,t,e,9,Su,Em,{insert:[44,Em],rough:.55})}function Lb(){let e=()=>{let a=new Vt;for(let l of[-140,140])for(let c of[-110,110])a.add(L(Ot(3.2,3.2,40,On()),l,66,c,Math.PI/2));return a},n=Ib();n.position.set(217,0,108);let s=()=>bt(oe(L(Tm(),0,0,0,0,Math.PI/2,0),-217,53,-78),oe(L(wm(),0,0,0),-217,53,92),oe(Am(),-40,53,-50),oe(L(Or(140,4.5,"#dcbf94",{rough:.6}),0,0,0,0,Math.PI/2),88,53,-50),oe(Fr(0),-88,53,118),oe(Fr(1),0,53,118),oe(Fr(2),88,53,118),oe(Rm(),217,53,-82),n,oe(Cm(),217,37,108)),r=()=>{let a=Nl(150,360,70),l=Nl(268,360,70),c=Nl(150,360,70);return a.position.x=-217,c.position.x=217,l.add(L(Ht(268,70,wt(268,70,(h,u,f)=>{vt(h,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",u/2,f*.45,11,qe),vt(h,"WELCOME KIT",u/2,f*.7,4,qe,{latin:!0,ls:1})},5,!0)),0,70/2,360/2+.1)),bt(a,l,c)};return{full:()=>bt(r(),e(),s()),box:()=>{let a=bt(Nl(268,360,70)),l=wt(268,360,(h,u,f)=>{he(h,u,f,Su),Il(h,0,0,u,f,"#b9955e",3,.45),ie(h,u/2-1,0,2,f,"#a98552")},3);a.add(L(Dt(268,60,360,st(Su,{roughness:.55})),0,100,0),L(Ht(268,360,l),0,70+60.1,0,-Math.PI/2));let c=st("#a9c2da",{roughness:.95});a.add(L(Dt(272,2,110,c),0,131,0),L(Dt(2,130,110,c),135,65,0),L(Dt(2,130,110,c),-135,65,0)),a.add(L(Ht(268,110,wt(268,110,(h,u,f)=>{Wt(h,u/2,f*.38,34,si),vt(h,"\u0628\u0627\u0642\u0629 \u062A\u0631\u062D\u064A\u0628 - \u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645 \u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644",u/2,f*.8,6.5,qe)},5,!0)),0,70+62.1,0,-Math.PI/2)),a.add(L(Ht(268,130,wt(268,130,(h,u,f)=>{vt(h,"\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628",u/2,f*.55,11,qe),vt(h,"WELCOME KIT",u/2,f*.7,4,qe,{latin:!0,ls:1})},5,!0)),0,65,360/2+.1));for(let h of[-1,1])a.add(L(Ot(3.4,3.4,50,On()),h*135,70,60,0,0,Math.PI/2));return a},mask:Tm,san:wm,journal:Am,pen:()=>Or(140,4.5,"#dcbf94",{rough:.6}),pads:()=>bt(L(Fr(0),-90,0,0),Fr(1),L(Fr(2),90,0,0)),card:Rm,candle:Cm}}var Zo="#a9c3de",Db=(i,t)=>st(Br,{map:wt(i,t,(e,n,s)=>{he(e,n,s,"#dcb57d"),Il(e,0,0,n,s,"#8e6634",2.4,.5),Ho(e,n,s,"#8e6634",30,.12)},3),roughness:.6});function Ub(){return Ll(40,90,"#9fbbd8",{inner:"#b6cce3",print:(i,t,e)=>Wt(i,t/2,e*.5,24,si)})}function Nb(){let i=bt(L(Ut(70,44,150,4,st(Zo,{map:wt(70,150,(t,e,n)=>{he(t,e,n,Zo);for(let s=4;s<e;s+=5)for(let r=4;r<n;r+=5)t.fillStyle="rgba(30,50,90,.35)",t.beginPath(),t.arc(s,r,.8,0,7),t.fill()},5),roughness:.8})),0,22,0));for(let t of[-45,0,45])i.add(L(vu(20,16),0,40,t));return i}function Ob(){let i=bt(L(Ut(110,10,160,4,$o(110,160)),0,5,0));return[["\u0634\u0641\u0627\u0643","\u0627\u0644\u0644\u0647"],["\u0623\u0642\u0648\u0649","\u0645\u0645\u0627 \u062A\u0638\u0646"],["\u0645\u0639\u0643","\u062F\u0627\u0626\u0645\u0627\u064B"],["\u062E\u0637\u0648\u0629","\u0628\u062E\u0637\u0648\u0629"],["\u0633\u062A\u0645\u0631","\u0628\u0633\u0644\u0627\u0645"],["\u0623\u064A\u0627\u0645","\u0623\u0641\u0636\u0644"]].forEach((e,n)=>{let s=n%2?26:-26,r=-50+Math.floor(n/2)*50;i.add(L(Ot(20,20,5,On()),s,12,r),L(Ht(36,36,wt(36,36,(o,a,l)=>{o.fillStyle="#f3f3f6",o.beginPath(),o.arc(a/2,l/2,a/2,0,7),o.fill(),ni(o,e,a/2,13,7,n===2||n===4?si:qe,1.15)},10,!0)),s,14.7,r,-Math.PI/2))}),i}function Fb(){return bt(L(Ut(96,42,136,2,st("#f7f7f9",{roughness:.9})),0,21,0),L(Ht(94,134,wt(94,134,(i,t,e)=>{Wt(i,t/2,26,18,si),ni(i,["\u0646\u062A\u0645\u0646\u0649 \u0644\u0643\u0645","\u0627\u0644\u0634\u0641\u0627\u0621 \u0627\u0644\u0639\u0627\u062C\u0644"],t/2,58,10,qe,1.25),vt(i,"Wishing you a speedy recovery",t/2,92,3.8,qe,{latin:!0})},6)),0,42.1,0,-Math.PI/2))}function Bb(){let e=()=>{let a=bt(L(Ut(290,30,290,3,st(Zo,{roughness:.75})),0,15,0));for(let l of[0,1,2,3])a.add(L(Ht(290,30,wt(290,30,(c,h,u)=>vt(c,"Get Well Soon  \xB7  \u0634\u0641\u0627\u0643\u0645 \u0627\u0644\u0644\u0647 \u0648\u0639\u0627\u0641\u0627\u0643\u0645",h/2,u/2,9,qe),5,!0)),Math.sin(l*Math.PI/2)*145.1,15,Math.cos(l*Math.PI/2)*145.1,0,l*Math.PI/2));return a},n=()=>{let a=Gs(260,260,190,8,Br,"#e9dfcf",{outerMat:Db(260,190)});return a.position.y=30,a},s=(a,l)=>{let c=l%2?64:-64,h=l<2?-64:64,u=new Vt;return u.add(L(Ut(122,178,122,2,st(Zo,{roughness:.8})),0,89,0)),u.add(L(Ht(122,122,wt(122,122,(f,d,g)=>{l===3&&Wt(f,d/2,g*.3,22,si),l===2&&(f.fillStyle="#7fa1c6",f.beginPath(),f.arc(d/2,g*.45,30,0,7),f.fill(),Wt(f,d/2,g*.45,14,si)),vt(f,a,d/2,l===3?g*.62:l===2?g*.84:g*.5,10,qe)},5)),0,178.1,0,-Math.PI/2)),u.position.set(c,38,h),u},r=()=>bt(s("365 \u0628\u0637\u0627\u0642\u0629 \u0623\u0645\u0644",0),s("\u062C\u0631\u0639\u0629 \u0623\u0645\u0644",1),s("\u0643\u0648\u0628 \u062F\u0627\u0641\u0626",2),s("\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",3)),o=()=>bt(L(Ut(274,72,274,3,st(Zo,{roughness:.7})),0,36,0),L(Ht(274,274,wt(274,274,(l,c,h)=>{Wt(l,c/2,h*.38,56,si),vt(l,"\u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629",c/2,h*.62,15,qe),vt(l,"CARE KIT",c/2,h*.7,5,qe,{latin:!0,ls:1})},4)),0,72.1,0,-Math.PI/2),L(Dt(20,26,2,st("#e9eaee",{roughness:.5})),0,50,138));return{full:()=>{let a=o();return a.position.set(330,0,0),bt(e(),n(),r(),a)},box:()=>{let a=o();return a.position.y=190,bt(e(),n(),a)},mug:Ub,candles:Nb,pins:Ob,cards:Fb}}var Ol="#3a3b3f",bu="#b8a088";function Pm(){return Hs(150,215,20,{cover:"#5c5e62",elastic:"#1b1b1d",elasticX:-52,rough:.95,art:(i,t,e)=>{he(i,t,e,"#5c5e62"),ze(i,t,e,"#000",2500,.6,.15),i.strokeStyle="#8c8e93",i.lineWidth=.3;for(let n=0;n<7;n++)i.beginPath(),i.moveTo(28,20+n*6),i.lineTo(t-12,20+n*6),i.stroke();for(let n=0;n<8;n++)i.beginPath(),i.moveTo(28+n*15,20),i.lineTo(28+n*15,56),i.stroke();Wt(i,t*.58,112,26,"#c9893f"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639",t*.58,140,12,"#c9893f"),vt(i,"SITE JOURNAL",t*.58,152,4,"#c9893f",{latin:!0,ls:1})}})}var Bl=(i,t,e)=>{he(i,t,e,"#f7f3ea"),vt(i,"01",16,14,11,"#c0582b",{latin:!0,w:"700"}),vt(i,"\u064A\u0646\u0627\u064A\u0631",t-22,14,11,"#c0582b"),vt(i,"JANUARY 2027",t/2,12,4,"#222",{latin:!0,w:"600"}),Vo(i,10,22,t*.7,e*.36,"#333"),Wt(i,t-28,38,9,"#222"),nm(i,6,e*.58,t-12,e*.4,"#222","#c0582b")};function zb(){return Mu(200,140,"#2b2b2e",Bl)}function Im(){return Ll(41,95,"#efebe3",{inner:"#f1ede6",print:(i,t,e)=>{Wt(i,t/2,16,14,"#c9a24e"),Vo(i,t/2-60,26,120,e*.55,qe,.45),vt(i,"\u0645\u0634\u0631\u0648\u0639\u0646\u0627... \u0628\u062F\u0627\u064A\u062A\u0643\u0645",t/2+22,e-10,6.5,"#c0582b")}})}function Lm(){return Or(142,4.6,"#151515",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function Dm(){let i=bt(om(30,2.4,"#d8d0c4",4));i.add(L(Ut(70,4,22,3,st("#56585c",{roughness:.8})),0,6,0),L(Ot(4,4,2,st("#b9773f",{metalness:.8,roughness:.3})),10,8.5,0));for(let t of[-1,1])i.add(L(Ut(9,5,20,2,os()),t*18,3,38));return i}var kb=(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#1b2140"),n.addColorStop(.55,"#6d4a6a"),n.addColorStop(.75,"#d98a4c"),n.addColorStop(1,"#2a2122"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="#121214",ie(i,t*.2,e*.45,t*.42,e*.3,"#151517");for(let s=0;s<5;s++)for(let r=0;r<3;r++)ie(i,t*.22+s*t*.08,e*.48+r*e*.08,t*.05,e*.05,"#3a3a40");Vo(i,t*.5,e*.15,t*.45,e*.65,"#111",.6),ie(i,0,e*.76,t,e*.24,"#141416"),i.fillStyle="rgba(255,255,255,.85)",i.beginPath(),i.arc(t/2,e*.48,9,0,7),i.fill(),i.fillStyle="#222",i.beginPath(),i.moveTo(t/2-3,e*.48-5),i.lineTo(t/2+5,e*.48),i.lineTo(t/2-3,e*.48+5),i.fill(),ie(i,12,e*.84,t-60,1,"#666"),ie(i,12,e*.84,(t-60)*.4,1,"#d8a84e"),vt(i,"00:40 / 02:40",t-24,e*.84,3.6,"#ddd",{latin:!0}),Wt(i,26,12,9,"#f2f2f2"),vt(i,"\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645 \u0641\u064A \u0645\u0634\u0631\u0648\u0639\u0646\u0627",t-34,11,5,"#e0b25c")};function Hb(){let s=()=>Gs(420,330,90,10,Ol,bu,{insert:[66,bu],rough:.8,front:(l,c,h)=>{he(l,c,h,Ol),ze(l,c,h,"#000",1500,.6,.12),ii(l,4,4,c-8,h-8,"#b58a4e"),vt(l,"JAZAYEL GIFTING  \xB7  PROJECT REVEAL",c/2,h*.6,6,"#c9a24e",{latin:!0,ls:1.4})}}),r=()=>{let l=new Vt,c=bt(L(Ut(170,8,120,2,st("#2b2b2e")),0,4,0),L(Ht(164,114,wt(164,114,Bl,5)),0,8.1,0,-Math.PI/2));return l.add(oe(Pm(),-108,76,-22),oe(c,90,76,-70),oe(Lm(),90,76,6),oe(Dm(),38,76,82),oe(L(Im(),0,0,0,Math.PI/2,0,Math.PI),140,8,82)),l},o=l=>{let c=new Vt;c.add(L(Ut(422,42,332,4,st(Ol,{roughness:.8})),0,21,0)),c.add(L(Ht(420,330,wt(420,330,(g,_,p)=>{he(g,_,p,Ol),ze(g,_,p,"#000",4e3,.6,.12),ii(g,10,10,_-20,p-20,"#b58a4e"),Wt(g,_/2,p*.42,54,"#c9a24e"),ie(g,_/2-25,p*.58,50,.6,"#c9a24e"),vt(g,"WELCOME ABOARD",_/2,p*.66,6,"#c9a24e",{latin:!0,ls:1.5})},3)),0,42.06,0,-Math.PI/2));let h=new Vt,u=new Mt(new wn(400,310),rs(wt(400,310,(g,_,p)=>{he(g,_,p,bu),ze(g,_,p,"#5d4630",3e3,.6,.12),ii(g,8,8,_-16,p-16,"#8d7357"),Wt(g,_/2,p*.74,40,"#a87b36"),vt(g,"\u0634\u0631\u0643\u0627\u0624\u0646\u0627 \u0641\u064A \u0627\u0644\u0628\u0646\u0627\u0621... \u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643\u0645",_/2,p*.9,11,"#a87b36")},3)));Jo(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=bt(L(Ut(186,8,122,4,st("#0e0e10",{roughness:.2})),0,-4,0)),d=new Mt(new wn(150,84),new Tn({map:wt(150,84,kb,6)}));Jo(d,[1,0,0],[0,0,1],[0,-1,0]),d.position.set(0,-8.1,8),f.add(d);for(let g=0;g<5;g++)f.add(L(Ot(4,4,1,st("#d8d8d8")),-40+g*20,-8.3,-46));f.position.z=-40,h.add(f);for(let g of[-1,1])h.add(L(Ot(20,20,4,On()),g*140,-2,-40),L(Ht(36,36,wt(36,36,(_,p,m)=>{for(let v=3;v<17;v+=3)for(let x=0;x<6.28;x+=6/v)_.fillStyle="#4a3a20",_.beginPath(),_.arc(p/2+Math.cos(x)*v,m/2+Math.sin(x)*v,.7,0,7),_.fill()},8,!0)),g*140,-4.1,-40,Math.PI/2));return c.add(h),c.position.y=90,l?Tu(c,Li(0,90,-165),Li(1,0,0),Rn.degToRad(-98)):c},a=()=>bt(...[-1,1].map(l=>L(Ot(1.6,1.6,150,On()),l*206,145,-125,-.85)));return{full:()=>bt(s(),r(),o(!0),a()),box:()=>bt(s(),o(!1)),journal:Pm,cal:zb,mug:Im,pen:Lm,cable:Dm}}var Eu="#e2d1b4",qo="#1d1d20",Um="#6b4128",Nm=(i,t)=>st(Eu,{map:wt(i,t,(e,n,s)=>{he(e,n,s,Eu),e.globalAlpha=.16;for(let r=0;r<70;r++)e.fillStyle=r%2?"#b99d72":"#f2e7d3",e.fillRect(0,Math.random()*s,n,Math.random()*2.5);e.globalAlpha=1;for(let r=0;r<260;r++)e.fillStyle="rgba(120,95,60,.35)",e.beginPath(),e.ellipse(Math.random()*n,Math.random()*s,Math.random()*2.4+.4,.5,0,0,7),e.fill()},2),roughness:.55});function Om(){return Hs(195,150,22,{cover:"#e3d8c6",elastic:"#141414",elasticX:-62,rough:.95,art:(i,t,e)=>{he(i,t,e,"#e3d8c6"),ze(i,t,e,"#6e5b40",3e3,.6,.12),Vo(i,t*.22,8,t*.62,e*.4,"#8e8070",.35),Wt(i,t*.55,e*.58,18,"#b9893c"),vt(i,"\u062F\u0641\u062A\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",t*.55,e*.78,11,"#b9893c"),vt(i,"PROJECT NOTEBOOK",t*.55,e*.88,3.8,"#b9893c",{latin:!0,ls:1})}})}function Fm(){let i=new Vt,t=On(),e=82,n=62,s=96;i.add(L(Ut(e+8,8,n+8,2,t),0,10,0),L(Ut(e+8,8,n+8,2,t),0,s+10,0),L(Ut(e,4,n,1,t),0,s+16,0));for(let r of[-1,1])for(let o of[-1,1])i.add(L(Ot(3.4,3.4,s,t),r*(e/2-2),s/2+12,o*(n/2-2)),L(new Mt(new ti(5,16,12),t),r*(e/2-2),4,o*(n/2-2)));return i.add(L(Dt(e-6,s-4,n-6,st("#ffffff",{transparent:!0,opacity:.12,roughness:.05})),0,s/2+12,0),L(Dt(e-10,s-10,2,t),0,s/2+12,4)),i.add(L(Ht(62,62,wt(62,62,(r,o,a)=>yu(r,o,a,{bg:"#f3ecda",num:"#1a1a1a",tick:"#1a1a1a",hand:"#1b2a6b",roman:!0,nums:["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"]}),10)),0,s/2+12,5.2)),i.add(L(new Mt(new xn(22,2.4,10,30,Math.PI),t),0,s+18,0),L(new Mt(new ti(4.5,12,10),t),-22,s+19,0),L(new Mt(new ti(4.5,12,10),t),22,s+19,0)),i}function Bm(){return bt(L(Dt(220,6,32,st("#d9dde2",{roughness:.3,metalness:.7})),0,3,0),L(Ht(220,32,wt(220,32,(i,t,e)=>{vt(i,"JAZAYEL",16,7,4,"#111",{latin:!0,w:"700",align:"left"}),vt(i,"1:100",t-8,7,4,"#111",{latin:!0,align:"right"}),ie(i,0,12,t,.8,"#c0262d");for(let n=0;n<=200;n++){let s=10+n;ie(i,s,e-(n%10?4:7),.2,n%10?4:7,"#111"),n%13===0&&vt(i,String(n/13|0),s,e-10,2.4,"#111",{latin:!0})}},6,!0)),0,6.1,0,-Math.PI/2))}function zm(){return Or(140,4.6,"#121212",{rough:.25,print:(i,t,e)=>vt(i,"JAZAYEL",t/2,e*.5,4,"#d8b25e",{latin:!0,w:"700",ls:.6})})}function km(){return Dl(170,70,2,"#e9e2d4",(i,t,e)=>{he(i,t,e,"#e9e2d4"),vt(i,"\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644 \u0645\u0639\u0627\u064B",t/2,18,10,"#1d1d20"),vt(i,"BUILDING THE FUTURE, TOGETHER",t/2,30,3.4,"#1d1d20",{latin:!0,ls:.8}),Wt(i,t/2,50,16,"#b9893c")})}function Hm(){let i=new ss,t=110,e=zo.icon,n=[1e9,1e9,-1e9,-1e9];e.forEach(c=>c.outer.forEach(([h,u])=>{n[0]=Math.min(n[0],h),n[1]=Math.min(n[1],u),n[2]=Math.max(n[2],h),n[3]=Math.max(n[3],u)}));let s=t/(n[3]-n[1]),r=([c,h])=>[(c-(n[0]+n[2])/2)*s,(h-n[1])*s];e.reduce((c,h)=>h.outer.length>c.outer.length?h:c).outer.forEach((c,h)=>{let[u,f]=r(c);h?i.lineTo(u,f):i.moveTo(u,f)});let a=new Os(i,{depth:24,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}),l=bt(new Mt(a,[st("#e9d3a4",{roughness:.8}),st("#d7bb86",{roughness:.9})]));return l.add(L(Ht(90,40,wt(90,40,(c,h,u)=>{vt(c,"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639",h/2,u*.38,9.5,"#1d1d20"),vt(c,"SITE NOTES",h/2,u*.72,3.6,"#1d1d20",{latin:!0,w:"600",ls:.8})},7,!0)),0,t*.35,24.7,0)),Vm(l)}function Gm(){let i=Dl(112,82,3,"#efe9de",(t,e,n)=>{he(t,e,n,"#efe9de"),t.strokeStyle="#444",t.lineWidth=.3;for(let s of[6,e-6])t.beginPath(),t.moveTo(s,6),t.lineTo(s,n-22),t.stroke();for(let s=10;s<n-22;s+=12)t.beginPath(),t.moveTo(6,s),t.lineTo(e-6,s+12),t.stroke();vt(t,"\u0639\u0644\u0651\u0645 \u0645\u0631\u0627\u062D\u0644 \u0645\u0634\u0631\u0648\u0639\u0643",e/2,n-11,7,"#1d1d20")});return["#e8d7bd","#c9673c","#7f8f5a","#8d97a3","#d7a64c"].forEach((t,e)=>i.add(L(Ut(14,2,50,.8,st(t,{roughness:.8})),-36+e*18,4,-8))),i}function Gb(){return Mu(230,160,"#efe8dc",Bl)}function Vb(){let s=(l,c,h)=>{ko(l,10,10,c-20,h-20,"#c9a24e",.9)},r=l=>Gs(420,320,170,12,Eu,qo,{outerMat:Nm(420,170),front:(c,h,u)=>{s(c,h,u),l&&Wt(c,h/2,u/2,60,"#b9893c")},ppm:3,insert:l?null:[12,qo]}),o=l=>{let c=new Vt;c.add(L(Ut(422,56,322,2,Nm(420,320)),0,28,0)),c.add(L(Ht(420,320,wt(420,320,(g,_,p)=>{s(g,_,p),Wt(g,_/2,p*.42,76,"#b9893c"),ie(g,_/2-70,p*.66,40,.5,"#b9893c"),ie(g,_/2+30,p*.66,40,.5,"#b9893c"),vt(g,"THE SITE BOX",_/2,p*.66,6,"#8d6a33",{latin:!0,w:"600",ls:1.6})},3,!0)),0,56.06,0,-Math.PI/2));let h=new Vt,u=new Mt(new wn(390,290),rs(wt(390,290,(g,_,p)=>{he(g,_,p,qo),ze(g,_,p,"#555",3e3,.6,.15),ii(g,8,8,_-16,p-16,"#7b6a50"),vt(g,"JAZAYEL GIFTING   |   CONSTRUCTION CALENDAR 2027",_*.36,p-20,6,"#c9a24e",{latin:!0,ls:1.2})},3)));Jo(u,[1,0,0],[0,0,1],[0,-1,0]),u.position.y=-.08,h.add(u);let f=(g,_,p)=>{g.rotation.x=Math.PI;let m=new Ke().setFromObject(g);g.position.set(_,-.1-m.max.y+g.position.y,p),h.add(g)},d=bt(L(Ut(230,3,160,1,st("#f7f3ea")),0,1.5,0),L(Ht(226,156,wt(226,156,Bl,5)),0,3.1,0,-Math.PI/2));for(let g=0;g<24;g++)d.add(L(new Mt(new xn(3,.5,6,14),On()),-110+g*9.5,3,-82,0,Math.PI/2));return f(d,-60,10),f(Hm(),130,-40),f(Gm(),130,85),c.add(h),c.position.y=170,l?Tu(c,Li(0,170,-160),Li(1,0,0),Rn.degToRad(-100)):c},a=()=>{let l=new Vt;l.add(oe(Om(),-80,110,-55),L(Ut(150,90,150,2,st(qo,{roughness:.8})),120,57,-70),oe(Fm(),120,102,-70));let c=new Vt,h=st(Um,{roughness:.75});return c.add(L(Dt(250,6,140,st(qo)),0,3,0),L(Dt(6,70,140,h),-122,35,0),L(Dt(6,70,140,h),122,35,0),L(Dt(250,70,6,h),0,35,-67),L(Dt(256,80,10,h),0,40,74)),c.add(L(Ht(256,80,wt(256,80,(u,f,d)=>{vt(u,"\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0647\u0646\u062F\u0633",f/2,d*.72,11,"#c9a24e")},4,!0)),0,40,79.1),L(Ut(70,14,10,2,On()),0,56,82)),c.add(oe(km(),0,6,-30),oe(Bm(),0,6,22),oe(zm(),0,6,52)),c.position.set(-80,12,120),l.add(c),l.add(L(Ut(150,40,150,2,st(Um,{roughness:.8})),120,32,95),L(Ht(140,140,wt(140,140,(u,f,d)=>{Wt(u,f/2,28,18,"#c9a24e"),ni(u,["\u0646\u0628\u0646\u064A \u0645\u0639\u0627\u064B...","\u0628\u062B\u0642\u0629 \u0648\u0625\u062A\u0642\u0627\u0646"],f/2,64,12,"#c9a24e"),ni(u,["BUILDING TOGETHER","WITH TRUST & PRECISION"],f/2,104,4,"#c9a24e",1.6,{latin:!0})},4,!0)),120,52.1,95,-Math.PI/2)),l};return{full:()=>bt(r(!1),a(),o(!0)),box:()=>bt(r(!0),o(!1)),cal:Gb,notes:Hm,tabs:Gm,nb:Om,clock:Fm,ruler:Bm,pen:zm,card:km}}var Wm={al:Tb,lv:Rb,mb:Cb,hl:Pb,wt:Lb,cc:Bb,vb:Hb,sb:Vb};var je=window.JZ;em(je.logo);var Au={},se=(i,t=document)=>t.querySelector(i),le=(i,t=document)=>[...t.querySelectorAll(i)],Gr=i=>String(i).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),Vr=i=>Gr(String(i).padStart(2,"0")),Wb=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Jt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ce=matchMedia("(prefers-reduced-motion: reduce)").matches;try{localStorage.getItem("jz-rm")==="1"&&(Ce=!0)}catch{}var Cn=[{t:"bcover"},{t:"bquote"},{t:"babout"},{t:"bvm"},{t:"intro"},{t:"menu"}],Lu=5,Ko={},Wr={};je.cols.forEach(i=>{Ko[i.id]=Cn.length,Cn.push({t:"col",c:i}),i.kits.forEach((t,e)=>{let n=je.kits[t];Wr[t]=Cn.length;let s=["hero","story","parts"];(n.model||n.proc)&&s.push("3d"),s.push("spec"),s.forEach(r=>Cn.push({t:r,c:i,k:n,i:e,steps:s}))})});Cn.push({t:"end"});var Ru={hero:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629",story:"\u0627\u0644\u0641\u0643\u0631\u0629",parts:"\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A","3d":"\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F",spec:"\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A"},Du=(()=>{let i=se("#env"),t=i.getContext("2d"),e,n,s="intro",r=[],o=performance.now(),a=null,l=null,c=0,h=Math.min(2,devicePixelRatio||1);function u(){e=innerWidth,n=innerHeight,i.width=e*h,i.height=n*h,t.setTransform(h,0,0,h,0,0),d(),Ce&&g(performance.now())}function f(){let p=document.createElement("canvas"),m=240,v=64;p.width=m,p.height=v;let x=p.getContext("2d");x.fillStyle="#7d1a20",x.fillRect(0,0,m,v);let y=8;for(let S=0;S<m/y;S++)for(let b=0;b<2;b++)(S+b)%2===0&&(x.fillStyle=b?"#151010":"#efe4cf",x.fillRect(S*y,b*y,y,y));x.fillStyle="#efe4cf",x.fillRect(0,20,m,24),x.fillStyle="#151010";for(let S=0;S<m/24;S++){let b=S*24;x.beginPath(),x.moveTo(b,20),x.lineTo(b+12,32),x.lineTo(b+24,20),x.fill(),x.beginPath(),x.moveTo(b,44),x.lineTo(b+12,32),x.lineTo(b+24,44),x.fill()}for(let S=0;S<m/y;S++)for(let b=0;b<2;b++)(S+b)%2&&(x.fillStyle=b?"#efe4cf":"#151010",x.fillRect(S*y,48+b*y,y,y));return p}function d(){r=[];let p=s==="win"?Math.round(e*n/9e3):s==="intro"?70:s==="emp"?14:s==="hos"?5:s==="con"?9:0;for(let m=0;m<p;m++)r.push({x:Math.random()*e,y:Math.random()*n,r:Math.random(),s:Math.random(),p:Math.random()*6.28});s==="her"&&!l&&(l=f())}function g(p){let m=(p-o)/1e3;if(t.clearRect(0,0,e,n),s==="intro"){for(let x of r){let y=(x.y-m*(8+x.s*14))%n,S=y<0?y+n:y;t.fillStyle=`rgba(200,170,255,${.08+x.r*.25})`,t.beginPath(),t.arc(x.x+Math.sin(m*.4+x.p)*20,S,.6+x.r*1.8,0,7),t.fill()}let v=t.createRadialGradient(e*.5,n*.45,0,e*.5,n*.45,Math.max(e,n)*.6);v.addColorStop(0,"rgba(138,85,214,.22)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n)}if(s==="her"){let v=m*14%240;t.save(),t.globalAlpha=.16;for(let[y,S]of[[n*.06,1],[n*.86,-1]]){t.save(),t.translate(S>0?-v:v-240,y);let b=t.createPattern(l,"repeat");t.fillStyle=b,t.fillRect(0,0,e+480,64),t.restore()}t.restore();let x=t.createRadialGradient(e*.3,n*.35,0,e*.3,n*.35,e*.75);x.addColorStop(0,"rgba(232,160,80,.20)"),x.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=x,t.fillRect(0,0,e,n)}if(s==="win"){let v=t.createRadialGradient(e*.7,n*.2,0,e*.7,n*.2,e*.8);v.addColorStop(0,"rgba(255,220,170,.12)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(0,0,e,n);for(let x of r){let y=18+x.s*40,S=(x.y+m*y)%(n+20)-10;t.fillStyle=`rgba(255,255,255,${.35+x.r*.5})`,t.beginPath(),t.arc((x.x+Math.sin(m*.6+x.p)*24+e)%e,S,.8+x.r*2.6,0,7),t.fill()}}if(s==="hos"){let v=["rgba(236,184,190,.55)","rgba(169,195,222,.55)","rgba(232,207,166,.45)","rgba(200,220,210,.45)","rgba(236,184,190,.35)"];r.forEach((x,y)=>{let S=e*(.15+.7*((Math.sin(m*.07+x.p)+1)/2)),b=n*(.15+.7*((Math.cos(m*.05+x.p*2)+1)/2)),w=Math.max(e,n)*(.25+x.r*.2),I=t.createRadialGradient(S,b,0,S,b,w);I.addColorStop(0,v[y%5]),I.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=I,t.fillRect(0,0,e,n)})}if(s==="con"){t.strokeStyle="rgba(120,160,210,.10)",t.lineWidth=1;let v=24;for(let x=m*4%v;x<e;x+=v)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();for(let x=0;x<n;x+=v)t.beginPath(),t.moveTo(0,x),t.lineTo(e,x),t.stroke();t.strokeStyle="rgba(120,160,210,.2)";for(let x=m*4%(v*5);x<e;x+=v*5)t.beginPath(),t.moveTo(x,0),t.lineTo(x,n),t.stroke();t.strokeStyle="rgba(214,170,96,.5)",t.lineWidth=1.2,r.forEach((x,y)=>{let S=9+x.s*6,b=(m+x.p*3)%S/S,w=Math.min(1,b*1.6),I=Math.round((x.y/n*.8+.1)*n/v)*v,M=e*x.r*.6;if(t.globalAlpha=b>.8?(1-b)*5:1,t.beginPath(),y%2)t.moveTo(M,I),t.lineTo(M+e*.4*w,I);else{let A=Math.round(x.x/v)*v;t.moveTo(A,n*.1),t.lineTo(A,n*.1+n*.5*w)}t.stroke(),t.fillStyle="rgba(214,170,96,.8)",y%2&&t.fillRect(M+e*.4*w-2,I-6,1,12),t.globalAlpha=1})}if(s==="emp"){r.forEach((v,x)=>{let y=90+v.r*160,S=22+v.s*20,b=(v.x+m*(10+v.s*18))%(e+y*2)-y,w=v.y;t.save(),t.translate(b,w),t.fillStyle=`rgba(160,110,240,${.05+v.r*.08})`,t.beginPath(),x%2?(t.moveTo(0,S*.3),t.lineTo(y,0),t.lineTo(y,S*.62),t.lineTo(0,S)):(t.moveTo(0,0),t.lineTo(y,S*.3),t.lineTo(y,S),t.lineTo(0,S*.62)),t.fill(),t.restore()}),t.strokeStyle="rgba(180,139,232,.12)",t.lineWidth=1;for(let v=0;v<3;v++){t.save(),t.translate(e*(.2+v*.3),n*(.3+v*.2)),t.rotate(m*.05*(v%2?1:-1));let x=120+v*60;t.strokeRect(-x/2,-x/2,x,x),t.restore()}}if(s==="cal"){let v=e*.22,x=n*.55;t.strokeStyle="rgba(201,204,210,.12)",t.lineWidth=1;for(let S=0;S<3;S++){let b=Math.min(e,n)*(.28+S*.09);t.save(),t.translate(v,x),t.rotate(m*.04*(S%2?-1:1)),t.beginPath(),t.arc(0,0,b,0,6.29),t.stroke();let w=[7,12,31][S];for(let I=0;I<w;I++){let M=I/w*6.283;t.beginPath(),t.moveTo(Math.cos(M)*b,Math.sin(M)*b),t.lineTo(Math.cos(M)*(b-8),Math.sin(M)*(b-8)),t.stroke()}t.restore()}let y=t.createRadialGradient(v,x,0,v,x,e*.6);y.addColorStop(0,"rgba(138,85,214,.14)"),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.fillRect(0,0,e,n)}a&&(t.fillStyle=a,t.fillRect(0,0,e,n))}function _(p){g(p),c=Ce?0:requestAnimationFrame(_)}return addEventListener("resize",u),{set(p){p!==s&&(s=p,d(),Ce&&g(performance.now()))},start(){u(),cancelAnimationFrame(c),_(performance.now())},reduce(){cancelAnimationFrame(c),Ce?g(performance.now()):_(performance.now())}}})(),Cu={brand:"#9b5de0",intro:"#120a22",menu:"#120a22",her:"#1b120c",win:"#141a2c",hos:"#f4f0ea",con:"#10161e",emp:"#160c2a",cal:"#17121f"};function Xb(i,t){let e=parseInt(i.slice(1),16),n=s=>Math.round(s*t);return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`}var Hr={};function qb(){if(Hr.woodImg)return Hr.woodImg;let i=new Oo().load("assets/images/wood_tex.jpg");return i.wrapS=i.wrapT=xo,i.colorSpace=be,i.anisotropy=8,Hr.woodImg=i}function zl(i){if(Hr[i])return Hr[i];let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=7,r=()=>(s=s*16807%2147483647)/2147483647,o=i.endsWith("B");if(i.replace("B","")==="leather"){n.fillStyle=o?"#808080":"#f4f1ee",n.fillRect(0,0,t,t);for(let c=0;c<5200;c++){let h=r()*t,u=r()*t,f=2.5+r()*5.5,d=o?150+r()*70:225+r()*30;for(let[g,_]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]])n.fillStyle=`rgb(${d},${d},${d})`,n.beginPath(),n.ellipse(h+g,u+_,f,f*(.7+r()*.4),r()*3,0,6.29),n.fill()}if(o){n.strokeStyle="rgba(40,40,40,.35)",n.lineWidth=.8;for(let c=0;c<140;c++){n.beginPath();let h=r()*t,u=r()*t;n.moveTo(h,u);for(let f=0;f<6;f++)h+=(r()-.5)*26,u+=(r()-.5)*26,n.lineTo(h,u);n.stroke()}}}else{n.fillStyle=o?"#808080":"#f1ece6",n.fillRect(0,0,t,t);for(let c=0;c<t;c++){let h=Math.sin(c*.09)*6+Math.sin(c*.021)*18;for(let u=0;u<t;u+=2){let f=Math.sin((u+h)*.23)*.5+.5,d=o?110+f*60:220+f*30;n.fillStyle=`rgb(${d},${d*.97},${d*.93})`,n.fillRect(u,c,2,1)}}}let l=new Us(e);return l.wrapS=l.wrapT=_o,l.anisotropy=4,o||(l.colorSpace=be),Hr[i]=l}var ls=(()=>{let i=null,t,e,n,s,r=null,o=null,a=100,l=-.6,c=.4,h=1,u=!0,f=null,d=0,g=!1,_=[],p=null,m=[],v=0,x=null,y=new Map,S={};window.JZM=(O,et)=>{(S[O]||[]).forEach(B=>B(et)),S[O]=null,window.JZMD=window.JZMD||{},window.JZMD[O]=et};function b(O){return window.JZMD&&window.JZMD[O]?Promise.resolve(window.JZMD[O]):new Promise(et=>{if(S[O]){S[O].push(et);return}S[O]=[et];let B=document.createElement("script");B.src=`assets/models/${O}.js`,document.head.appendChild(B)})}async function w(O){if(y.has(O))return y.get(O);if(O.startsWith("p:")){let[,nt,Et]=O.split(":");Au[nt]=Au[nt]||Wm[nt]();let C=Au[nt][Et](),V=new Vt;V.add(C);let J=new Ke().setFromObject(V),ct=J.getCenter(new P);return C.position.x-=ct.x,C.position.z-=ct.z,C.position.y-=J.min.y,y.set(O,V),V}let et=je.man[O],B=await b(O),Z=Uint8Array.from(atob(B),nt=>nt.charCodeAt(0)),q=await new Response(new Blob([Z]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ht=new Vt;for(let nt of et.g){let Et=new Int16Array(q,nt.o,nt.v*3),C=new Float32Array(nt.v*3);for(let T=0;T<C.length;T++)C[T]=(Et[T]+32500)*et.s+et.lo[T%3];let V=new Ve;V.setAttribute("position",new Ge(C,3)),V.setIndex(new Ge(nt.w?new Uint32Array(q,nt.io,nt.i):new Uint16Array(q,nt.io,nt.i),1));let J=null;nt.k==="woodlight"?(nt.k="wood",J="#ffffff"):nt.k==="wood"&&nt.c.toLowerCase()==="#ffffff"&&(J="#6e4a33");let ct=["wood","leather"].includes(nt.k),tt=/^#(c9a2|c9a7|cfa8|d8b2|b9bc|c9cc|cfd0|c9cd|d4d7|b08d|c9a6)/.test(nt.c);if(V=nt.cr?tm(V,Math.PI/5):(V.computeVertexNormals(),V),ct){let T=V.attributes.position.array,E=V.attributes.normal.array,z=T.length/3,ot=new Float32Array(z*2),at=nt.k==="wood"?1/150:1/34;for(let it=0;it<z;it++){let Rt=T[it*3],mt=T[it*3+1],yt=T[it*3+2],Lt=Math.abs(E[it*3]),Xt=Math.abs(E[it*3+1]),lt=Math.abs(E[it*3+2]),re,qt;lt>=Lt&&lt>=Xt?(re=mt,qt=Rt):Xt>=Lt?(re=yt,qt=Rt):(re=yt,qt=mt),nt.k==="leather"&&(re=Rt,qt=mt+yt*.6),ot[it*2]=re*at,ot[it*2+1]=qt*at}V.setAttribute("uv",new Ge(ot,2))}if(nt.k==="photo"){V.computeBoundingBox();let T=V.boundingBox,E=V.attributes.position.array,z=E.length/3,ot=new Float32Array(z*2);for(let it=0;it<z;it++)ot[it*2]=(E[it*3]-T.min.x)/(T.max.x-T.min.x||1),ot[it*2+1]=(E[it*3+2]-T.min.z)/(T.max.z-T.min.z||1);V.setAttribute("uv",new Ge(ot,2));let at=new Oo().load("assets/images/tvking.jpg");at.colorSpace=be,at.anisotropy=4,ht.add(new Mt(V,new An({map:at,roughness:.55,metalness:0})));continue}let At=nt.k==="frost"?new Fs({color:new zt(nt.c),roughness:.5,metalness:0,transmission:.35,thickness:3,transparent:!0,opacity:.92,side:Fe}):nt.k==="acr"?new Fs({color:new zt(nt.c).offsetHSL(0,0,.03),roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:.9,envMapIntensity:1.4,side:Fe}):nt.k==="metal"?new An({color:new zt(nt.c),roughness:.22,metalness:.95,side:Fe}):nt.k==="clear"?new Fs({color:new zt(nt.c),roughness:.03,metalness:0,transparent:!0,opacity:.2,clearcoat:1,envMapIntensity:1.8,depthWrite:!1,side:Fe}):nt.k==="wood"?new Fs({color:J?new zt(J):new zt("#ffffff").lerp(new zt(nt.c),.22),roughness:.42,clearcoat:.35,clearcoatRoughness:.3,metalness:0,side:Fe,map:qb(),bumpMap:zl("woodB"),bumpScale:.6}):ct?new An({color:new zt(nt.c),roughness:nt.k==="wood"?.7:.62,metalness:0,side:Fe,map:zl(nt.k),bumpMap:zl(nt.k+"B"),bumpScale:nt.k==="wood"?1.2:2.2,roughnessMap:zl(nt.k+"B")}):new An({color:new zt(nt.c),roughness:tt?.3:.5,metalness:tt?.8:0,side:Fe}),gt=new Mt(V,At);if(nt.k==="clear"&&(gt.renderOrder=2),ht.add(gt),nt.k==="clear"&&nt.i<4e5){let T=new Ao(new xl(V,28),new Lr({color:15398143,transparent:!0,opacity:.55,depthWrite:!1}));T.renderOrder=3,ht.add(T)}}ht.rotation.x=-Math.PI/2;let ut=new Vt;ut.add(ht);let Tt=new Ke().setFromObject(ut),Ct=Tt.getCenter(new P);if(ht.position.x-=Ct.x,ht.position.z-=Ct.z,ht.position.y-=Tt.min.y,y.set(O,ut),y.size>24){let[nt,Et]=y.entries().next().value;Et!==o&&!(x&&x.children.includes(Et))&&(y.delete(nt),Et.traverse(C=>{C.geometry&&C.geometry.dispose(),C.material&&C.material.dispose()}))}return ut}function I(){i=new wo({antialias:!0,alpha:!0,powerPreference:"high-performance"}),i.outputColorSpace=be,i.toneMapping=cu,i.toneMappingExposure=1.05,t=new Ir;let O=new Pr(i);t.environment=O.fromScene(new Cl,.04).texture;let et=new Sl(16777215,1.5);et.position.set(.6,1,.8),t.add(et,new yl(16777215,13616864,.5)),e=new ln(30,1,1,6e4),n=new Vt,s=new Vt,s.add(n),t.add(s);let B=document.createElement("canvas");B.width=B.height=128;let Z=B.getContext("2d"),q=Z.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,"rgba(0,0,0,.42)"),q.addColorStop(1,"rgba(0,0,0,0)"),Z.fillStyle=q,Z.fillRect(0,0,128,128);let ht=new Mt(new wn(1,1),new Tn({map:new Us(B),transparent:!0,depthWrite:!1}));ht.rotation.x=-Math.PI/2,ht.name="shadow",n.add(ht)}function M(O,et){if(p&&(n.remove(p),p.geometry.dispose(),p=null),_=[],!et||window.__SHOOT)return;let B=O.getSize(new P),Z=Math.max(B.x,B.y,B.z)*.07,q=Z*.35,ht=[],ut=(V,J)=>ht.push(...V,...J),Tt=[[O.min.x,O.min.y,O.max.z+Z],[O.max.x,O.min.y,O.max.z+Z]],Ct=[[O.max.x+Z,O.min.y,O.min.z],[O.max.x+Z,O.min.y,O.max.z]],nt=[[O.min.x-Z,O.min.y,O.max.z],[O.min.x-Z,O.max.y,O.max.z]];ut(...Tt),ut(...Ct),ut(...nt);for(let V of Tt)ut([V[0],V[1],V[2]-q],[V[0],V[1],V[2]+q]);for(let V of Ct)ut([V[0]-q,V[1],V[2]],[V[0]+q,V[1],V[2]]);for(let V of nt)ut([V[0]-q,V[1],V[2]],[V[0]+q,V[1],V[2]]);let Et=new Ve;Et.setAttribute("position",new ce(ht,3)),p=new Ao(Et,new Lr({color:14266986,transparent:!0,depthTest:!1})),p.renderOrder=9,n.add(p);let C=V=>new P((V[0][0]+V[1][0])/2,(V[0][1]+V[1][1])/2,(V[0][2]+V[1][2])/2);_=[[C(Tt),B.x],[C(Ct),B.z],[C(nt),B.y]]}async function A(O,et,B={}){i||I();let Z=++v;N(O),O.classList.add("loading");let q;if(et.length===1)q=await w(et[0]);else{let Et=await Promise.all(et.map(w));q=new Vt;let C=0,V=40,J=[];Et.forEach((ct,tt)=>{let At=ct.clone(),gt=new Ke().setFromObject(At),T=gt.max.x-gt.min.x;At.position.x=-(C+T/2),C+=T+V,At.userData.i=tt,q.add(At),J.push(At)}),q.children.forEach(ct=>ct.position.x+=(C-V)/2),q.userData.items=J}if(Z!==v)return;O.classList.remove("loading");let ht=o;o=q,x=et.length>1?q:null,o.scale.setScalar(1);let ut=new Ke().setFromObject(o);n.add(o);let Tt=ut.getSize(new P);a=ut.getBoundingSphere(new ts).radius,s.position.y=-Tt.y/2,n.getObjectByName("shadow").scale.set(Math.max(Tt.x,Tt.z)*1.5,Math.max(Tt.x,Tt.z)*1.5,1),M(ut,et.length===1&&et[0]!=="mj_stand"),x?(l=0,c=.32):B.keepYaw||(l=-.55,c=.4),m=x?x.userData.items.map((Et,C)=>{let V=new Ke().setFromObject(Et);return new P((V.min.x+V.max.x)/2,V.max.y,(V.min.z+V.max.z)/2)}):[];let nt=O.querySelector(".pins");return nt.innerHTML=m.map((Et,C)=>`<button data-pin="${C}"><b>${Vr(C+1)}</b><span>${Jt(B.names?B.names[C]:"")}</span></button>`).join(""),ht&&ht!==o&&ue.to(ht.scale,{x:.001,y:.001,z:.001,duration:Ce?.01:.45,ease:"power2.in",onComplete:()=>n.remove(ht)}),o.scale.setScalar(.001),ue.to(o.scale,{x:1,y:1,z:1,duration:Ce?.01:.9,delay:ht?.25:0,ease:"expo.out"}),ue.fromTo(O.querySelectorAll(".dim"),{opacity:0},{opacity:1,delay:.9,duration:.4}),Tt}function N(O){r!==O&&(r=O,O.querySelector(".cv").appendChild(i.domElement),G(),Q(O),F())}function G(){if(!r)return;let O=r.querySelector(".cv"),et=O.clientWidth,B=O.clientHeight;et&&(i.setPixelRatio(Math.min(2,devicePixelRatio||1)),i.setSize(et,B,!1),i.domElement.style.cssText="width:100%;height:100%;display:block",e.aspect=et/B,e.updateProjectionMatrix())}addEventListener("resize",()=>G());let Y=new P;function D(O){if(!g)return;requestAnimationFrame(D);let et=Math.min(.05,(O-d)/1e3||0);if(d=O,!r||!o||!r.isConnected)return;u&&!f&&!x&&(l+=et*(Ce?0:.42)),x&&u&&!f&&(l=Math.sin(O/4e3)*.35),n.rotation.y=l;let B=a/Math.sin(Rn.degToRad(15))*(x?.78:.95)*h*(e.aspect<1.1?1.3:1);e.position.set(0,Math.sin(c)*B,Math.cos(c)*B),e.lookAt(0,0,0),i.render(t,e);let Z=i.domElement.clientWidth,q=i.domElement.clientHeight,ht=r.querySelectorAll(".dim");_.forEach(([Ct,nt],Et)=>{Y.copy(Ct).applyMatrix4(n.matrixWorld).project(e);let C=ht[Et];C&&(C.style.transform=`translate(${(Y.x*.5+.5)*Z}px,${(-Y.y*.5+.5)*q}px) translate(-50%,-50%)`,C.textContent=Gr(Math.round(nt))+" \u0645\u0645")});for(let Ct=_.length;Ct<ht.length;Ct++)ht[Ct].style.transform="translate(-999px,0)";let ut=r.querySelectorAll(".pins button");m.forEach((Ct,nt)=>{Y.copy(Ct).applyMatrix4(n.matrixWorld).project(e);let Et=ut[nt];Et&&(Et.style.transform=`translate(${(Y.x*.5+.5)*Z}px,${(-Y.y*.5+.5)*q}px) translate(-50%,-120%)`)});let Tt=r.querySelector(".deg");Tt&&(Tt.textContent=Gr(Math.round((l*180/Math.PI%360+360)%360))+"\xB0")}function F(){g||(g=!0,d=performance.now(),requestAnimationFrame(D))}let H=new Map,K=new WeakSet;function Q(O){if(K.has(O))return;K.add(O);let et=O.querySelector(".cv"),B=0;et.addEventListener("pointerdown",q=>{et.setPointerCapture(q.pointerId),H.set(q.pointerId,[q.clientX,q.clientY]),f={x:q.clientX,y:q.clientY},B=0}),et.addEventListener("pointermove",q=>{if(H.has(q.pointerId)){if(H.size===2){let[ht,ut]=[...H.values()],Tt=Math.hypot(ht[0]-ut[0],ht[1]-ut[1]);H.set(q.pointerId,[q.clientX,q.clientY]);let[Ct,nt]=[...H.values()],Et=Math.hypot(Ct[0]-nt[0],Ct[1]-nt[1]);h=Rn.clamp(h*Tt/Et,.35,2.4);return}H.set(q.pointerId,[q.clientX,q.clientY]),f&&(B+=Math.abs(q.clientX-f.x)+Math.abs(q.clientY-f.y),l+=(q.clientX-f.x)*.009,c=Rn.clamp(c+(q.clientY-f.y)*.006,-.3,1.45),f.x=q.clientX,f.y=q.clientY)}});let Z=q=>{H.delete(q.pointerId),H.size||(B<6&&x&&rt(q,et),f=null)};et.addEventListener("pointerup",Z),et.addEventListener("pointercancel",Z),et.addEventListener("wheel",q=>{q.preventDefault(),h=Rn.clamp(h*(1+Math.sign(q.deltaY)*.08),.35,2.4)},{passive:!1})}let j=new El;function rt(O,et){let B=et.getBoundingClientRect();j.setFromCamera({x:(O.clientX-B.left)/B.width*2-1,y:-(O.clientY-B.top)/B.height*2+1},e);let Z=j.intersectObjects(x.children,!0)[0];if(!Z)return;let q=Z.object;for(;q&&q.userData.i===void 0;)q=q.parent;q&&r.dispatchEvent(new CustomEvent("pick",{detail:q.userData.i}))}return{show:A,toggle:()=>u=!u,zoomBy:O=>h=Rn.clamp(h*O,.35,2.4),reset:()=>{h=1,c=x?.32:.4,l=x?0:-.55,u=!0},resize:G}})(),ri=(i,t="",e="")=>`<img src="${i}" class="${t}" alt="${Jt(e)}" loading="lazy" decoding="async">`,Di=(i,t="w")=>i.split(" ").map(e=>`<span class="${t}"><i>${Jt(e)}</i></span>`).join(" ");function Yb(i){return`${Vr(i.i+1)} / ${Vr(i.c.kits.length)}`}var zr='<div class="band" aria-hidden="true"></div>',Pu=()=>`<div class="blogo">${je.logoSvg}</div>`,Jm={bcover(){return`<section class="sc br bcover"><div class="bph" style="background-image:url(assets/brand/cover.jpg)"></div>
      <div class="bin">${Pu()}<p class="bsl">\u0647\u062F\u0627\u064A\u0627 \u0645\u0646 \u062C\u0648\u062F \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636</p><div class="brule"></div>
      <h1>${Di("\u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0624\u0633\u0633\u064A\u0629")}</h1><p class="ben">CORPORATE GIFTS \xB7 2027</p></div>${zr}</section>`},bquote(){return`<section class="sc br bquote"><div class="bph gray" style="background-image:url(assets/brand/arch.jpg)"></div>
      <div class="qbox"><span class="qm">\u275D</span><p>${Di("\u0625\u0646\u0651 \u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0644\u0647\u0627 \u062D\u0638\u064C\u0651 \u0625\u0630\u0627 \u0648\u0631\u062F\u062A")}</p><p>${Di("\u0623\u062D\u0638\u0649 \u0645\u0646 \u0627\u0644\u0627\u0628\u0646 \u0639\u0646\u062F \u0627\u0644\u0648\u0627\u0644\u062F \u0627\u0644\u062D\u062F\u0650\u0628\u0650")}</p><span class="qm r">\u275E</span></div>${zr}</section>`},babout(){return`<section class="sc br babout"><div class="bside" style="background-image:url(assets/brand/balcony.jpg)"></div>
      <div class="btx">${Pu()}<h2>${Di("\u0641\u064A \u062C\u0632\u0627\u064A\u0644\u060C \u0644\u0627 \u0646\u0635\u0646\u0639 \u0647\u062F\u064A\u0629 \u0641\u0642\u0637")}</h2>
      <p class="blead">\u0646\u062D\u0643\u064A \u0642\u0635\u0629\u060C \u0648\u0646\u0642\u062F\u0651\u0645 \u0642\u064A\u0645\u0629\u060C \u0648\u0646\u0639\u0628\u0651\u0631 \u0639\u0646 \u0627\u0646\u062A\u0645\u0627\u0621.</p>
      <p>\u0639\u0644\u0627\u0645\u0629 \u0645\u062A\u062E\u0635\u0635\u0629 \u0641\u064A \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0648\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629\u060C \u0648\u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0645\u0635\u0646\u0648\u0639\u0629 \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628\u060C \u0628\u0647\u0648\u064A\u0629 \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u0627\u062B \u0627\u0644\u0648\u0637\u0646\u064A\u061B \u0644\u062A\u0643\u0648\u0646 \u0643\u0644 \u0647\u062F\u064A\u0629 \u0627\u0645\u062A\u062F\u0627\u062F\u064B\u0627 \u0644\u0644\u0623\u0631\u0636 \u0627\u0644\u062A\u064A \u0646\u0646\u062A\u0645\u064A \u0644\u0647\u0627\u060C \u0648\u0644\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062A\u064A \u062A\u0645\u062B\u0651\u0644\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0647\u062F\u0627\u0629.</p>
      <p>\u0646\u0642\u062F\u0651\u0645 \u0628\u0627\u0642\u0627\u062A \u0645\u0635\u0645\u0645\u0629 \u0628\u0639\u0646\u0627\u064A\u0629 \u062A\u062D\u0645\u0644 \u0631\u0645\u0632\u064A\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0648\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0622\u062A\u060C \u0648\u062A\u0639\u0643\u0633 \u0631\u0648\u062D \u0627\u0644\u0643\u0631\u0645 \u0648\u0627\u0644\u0623\u0635\u0627\u0644\u0629 \u0648\u0627\u0644\u0627\u0639\u062A\u0632\u0627\u0632 \u0628\u0627\u0644\u0647\u0648\u064A\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629\u060C \u0645\u0639 \u0627\u0647\u062A\u0645\u0627\u0645 \u0639\u0627\u0644\u064D \u0628\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u062C\u0648\u062F\u0629 \u062A\u0644\u064A\u0642 \u0628\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u062A\u064A \u062A\u0642\u062F\u0651\u0645\u0647\u0627.</p></div>${zr}</section>`},bvm(){return`<section class="sc br bvm"><div class="vm"><div class="vmi" style="background-image:url(assets/brand/diriyah.jpg)"></div>
      <div class="vmt"><span class="kick">\u0627\u0644\u0631\u0624\u064A\u0629</span><p>\u0623\u0646 \u062A\u0643\u0648\u0646 \u062C\u0632\u0627\u064A\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0641\u064A \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0648\u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u062D\u0643\u0648\u0645\u064A\u0629.</p></div></div>
      <div class="vm"><div class="vmi" style="background-image:url(assets/brand/field.jpg)"></div>
      <div class="vmt"><span class="kick">\u0627\u0644\u0631\u0633\u0627\u0644\u0629</span><p>\u0647\u062F\u0627\u064A\u0627 \u062A\u062D\u0645\u0644 \u0645\u0639\u0646\u0649\u060C \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062A\u0631\u0627\u062B \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u060C \u0628\u062C\u0648\u062F\u0629 \u062A\u0644\u064A\u0642 \u0628\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0629.</p></div></div>${zr}</section>`},bvalues(){let i=[["\u0627\u0644\u0647\u0648\u064A\u0629 \u0623\u0648\u0644\u064B\u0627","\u0646\u0633\u062A\u0645\u062F \u0625\u0644\u0647\u0627\u0645\u0646\u0627 \u0645\u0646 \u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629\u060C \u0648\u0646\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0631\u0648\u062D \u0627\u0644\u0623\u0631\u0636 \u0641\u064A \u0643\u0644 \u062A\u0641\u0635\u064A\u0644\u0629."],["\u0627\u0644\u0643\u0631\u0645 \u0643\u0642\u064A\u0645\u0629","\u0627\u0644\u0643\u0631\u0645 \u0644\u064A\u0633 \u0643\u0645\u064A\u0629 \u0645\u0627 \u064A\u064F\u0642\u062F\u064E\u0651\u0645\u060C \u0628\u0644 \u0623\u062B\u0631\u0647."],["\u0627\u0644\u062C\u0648\u062F\u0629 \u0628\u0627\u062D\u062A\u0631\u0627\u0645","\u0623\u0639\u0644\u0649 \u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0627\u0644\u062A\u0646\u0641\u064A\u0630 \u0648\u0627\u0644\u062A\u063A\u0644\u064A\u0641."],["\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644","\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u062A\u0635\u0646\u0639 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u0643\u0628\u064A\u0631\u060C \u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0625\u0644\u0649 \u0627\u0644\u062A\u0633\u0644\u064A\u0645."],["\u0627\u0644\u0625\u0646\u0633\u0627\u0646 \u0641\u064A \u0627\u0644\u0642\u0644\u0628","\u0627\u0644\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0635\u0627\u062F\u0642 \u064A\u064F\u0628\u0646\u0649 \u0639\u0644\u0649 \u0641\u0647\u0645 \u0627\u0644\u0625\u0646\u0633\u0627\u0646 \u0623\u0648\u0644\u064B\u0627."],["\u0627\u0644\u0634\u0631\u0627\u0643\u0629 \u0637\u0648\u064A\u0644\u0629 \u0627\u0644\u0645\u062F\u0649","\u0639\u0644\u0627\u0642\u0627\u062A \u0645\u0633\u062A\u062F\u0627\u0645\u0629 \u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u062B\u0642\u0629 \u0648\u0627\u0644\u0627\u062D\u062A\u0631\u0627\u0641."]];return`<section class="sc br bvalues"><div class="bph gray soft" style="background-image:url(assets/brand/masmak.jpg)"></div>
      <div class="vh"><h2>${Di("\u0642\u064A\u0645 \u062C\u0632\u0627\u064A\u0644")}</h2></div><div class="vg">${i.map(([t,e])=>`<div class="vc"><i></i><b>${t}</b><p>${e}</p></div>`).join("")}</div>${zr}</section>`},intro(){return`<section class="sc intro"><div class="sils">${je.silhouettes.map((t,e)=>`<img class="sil s${e}" src="${t}" alt="">`).join("")}</div><div class="halo"></div>
      <div class="ic"><div class="logo">${je.logoSvg}</div><div class="rule"></div>
      <h1>${Di("\u0645\u0644\u0641 \u0647\u062F\u0627\u064A\u0627 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629")}</h1><p class="en">CORPORATE GIFTS COLLECTION \xB7 2027</p>
      <p class="lead">\u0645\u0644\u0641 \u0627\u0644\u0647\u062F\u0627\u064A\u0627 \u0644\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629: \u0628\u0627\u0642\u0627\u062A \u0648\u062A\u0642\u0627\u0648\u064A\u0645 \u0648\u0647\u062F\u0627\u064A\u0627 \u0645\u0635\u0645\u0645\u0629 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645\u060C \u0645\u0646 ${Gr(je.cols.length)} \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629.</p>
      <button class="btn pri mag" data-act="next">\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629<span class="arw">\u2190</span></button></div></section>`},menu(){let i=je.cols.map((t,e)=>`<button class="door d-${t.env}" data-go="${Ko[t.id]}"><div class="dimg">${ri(t.cover)}</div><div class="dsh"></div>
      <div class="dtx"><span class="dn">${t.n}</span><b>${Jt(t.ar)}</b><em>${Jt(t.en)}</em><small>${Jt(t.line)}</small></div></button>`).join("");return`<section class="sc menu"><header class="mh"><span class="kick">\u0627\u0644\u0645\u0639\u0631\u0636</span><h2>${Di("\u0647\u062F\u0627\u064A\u0627 \u0645\u0624\u0633\u0633\u064A\u0629\u060C \u0644\u0643\u0644 \u0645\u0646\u0627\u0633\u0628\u0629 \u062D\u0643\u0627\u064A\u0629")}</h2>
      <button class="btn ghost mag" data-act="tour">\u062C\u0648\u0644\u0629 \u0643\u0627\u0645\u0644\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0629</button></header><div class="doors">${i}</div></section>`},col(i){let t=i.c,e=t.kits.map((n,s)=>{let r=je.kits[n];return`<button class="kc" data-go="${Wr[n]}"><div class="kci${r.cut?" cut":""}">${ri(r.hero)}</div>
      <span class="kn">${Vr(s+1)}</span><b>${Jt(r.name)}</b><em>${Jt(r.en)}</em></button>`}).join("");return`<section class="sc col e-${t.env}"><div class="cbig">${t.n}</div><div class="ch"><span class="kick">${Jt(t.en)}</span><h2>${Di(t.ar)}</h2>
      <p class="cl">${Jt(t.line)}</p><p class="cd">${Jt(t.desc)}</p></div><div class="rail">${e}</div></section>`},hero(i){let t=i.k,e=t.pal.map(n=>`<i style="background:${n}"></i>`).join("");return`<section class="sc hero e-${i.c.env}"><div class="hv${t.cut?" cut":""}"><div class="hvi">${ri(t.hero,"",t.name)}</div></div>
      <div class="ht"><span class="kick">${Jt(i.c.ar)} \xB7 ${Yb(i)}</span><h2>${Di(t.name)}</h2><p class="en">${Jt(t.en)}</p>
      <p class="tag">${Jt(t.tag)}</p><div class="sw">${e}</div><button class="btn pri mag" data-act="next">\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0628\u0627\u0642\u0629<span class="arw">\u2190</span></button></div></section>`},story(i){let t=i.k,e;t.pair?e=`<div class="cmp" style="--p:50%"><div class="cb">${ri(t.pair[1])}</div><div class="ca">${ri(t.pair[0])}</div><div class="hand"><span>\u0627\u0633\u062D\u0628 \u0644\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C</span></div><input type="range" min="0" max="100" value="50" aria-label="\u0641\u062A\u062D \u0627\u0644\u0628\u0643\u062C"></div>`:e=`<div class="mos m${Math.min(4,t.photos.length)}">${t.photos.slice(0,4).map((s,r)=>`<button class="ph" data-lb="${r}">${ri(s.src)}<span>${Jt(s.cap)}</span></button>`).join("")}</div>`;let n=t.photos.length>1||t.pair?`<div class="gal">${t.photos.map((s,r)=>`<button data-lb="${r}">${ri(s.src)}</button>`).join("")}</div>`:"";return`<section class="sc story e-${i.c.env}"><div class="sv">${e}${n}</div><div class="st"><span class="kick">\u0627\u0644\u0641\u0643\u0631\u0629</span><h3>${Jt(t.name)}</h3>
      <p class="sp">${Jt(t.story)}</p><div class="tech"><span>\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A</span>${t.tech.map(s=>`<i>${Jt(s)}</i>`).join("")}</div>
      <div class="box"><span>\u0627\u0644\u062A\u063A\u0644\u064A\u0641</span>${Jt(t.box)}</div>${Kb(t)}</div></section>`},parts(i){let t=i.k,e=t.items.map((s,r)=>`<button class="pc${s.part?"":" np"}" ${t.model||t.proc?`data-item="${r}"`:""}>${s.part?`<div class="pi">${ri(s.part)}</div>`:""}
      <span class="pn">${Vr(r+1)}</span><b>${Jt(s.name)}</b><small>${Jt(s.mat||"")}</small>${s.dim?`<em>${s.dim}</em>`:""}</button>`).join(""),n=t.model?"":`<div class="pside">${ri((t.photos[1]||t.photos[0]).src)}</div>`;return`<section class="sc parts e-${i.c.env}${t.model?"":" noimg"}"><header><span class="kick">\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A</span><h3>${Gr(t.items.length)} \u0642\u0637\u0639 \u0641\u064A ${Jt(t.name)}</h3>
      ${t.model?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641\u0647\u0627 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0628\u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627.</p>":t.proc?"<p>\u0627\u0636\u063A\u0637 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0634\u0648\u0641 \u0645\u062C\u0633\u0651\u0645\u0647\u0627 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u064A.</p>":""}</header>${n}<div class="pg">${e}</div></section>`},"3d"(i){let t=i.k,e=t.modes?[...t.modes,["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]]:[["full","\u0645\u0641\u062A\u0648\u062D\u0629"],["box","\u0645\u0642\u0641\u0648\u0644\u0629"],["parts","\u0645\u0641\u0643\u0651\u0643\u0629"]],n=t.items.map((s,r)=>`<button class="chip" data-i="${r}">${Jt(s.name)}</button>`).join("");return`<section class="sc s3d e-${i.c.env}"><div class="vw"><div class="cv"></div><div class="pins"></div><div class="dim"></div><div class="dim"></div><div class="dim"></div>
      <div class="vt"><b class="deg">\u0660\xB0</b><span>${Jt(t.name)}</span></div><div class="ld"><i></i></div>
      <div class="vz"><button data-z="0.85" aria-label="\u062A\u0642\u0631\u064A\u0628">+</button><button data-z="1.18" aria-label="\u062A\u0628\u0639\u064A\u062F">\u2212</button><button data-act="spin" aria-label="\u0627\u0644\u062F\u0648\u0631\u0627\u0646">\u27F2</button><button data-act="reset">\u0636\u0628\u0637</button></div>
      <div class="hint">\u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u062F\u0648\u064A\u0631 \xB7 \u0642\u0631\u0651\u0628 \u0628\u0625\u0635\u0628\u0639\u064A\u0646 \u0623\u0648 \u0628\u0627\u0644\u0639\u062C\u0644\u0629</div></div>
      <aside class="vp"><span class="kick">\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \xB7 \u0663\u0666\u0660\xB0</span><h3>${Jt(t.name)}</h3>${t.proc?'<p class="est">\u0645\u062D\u0627\u0643\u0627\u0629 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0644\u0644\u0645\u0646\u062A\u062C</p>':""}
      <div class="modes">${e.map(([s,r],o)=>`<button class="md${o?"":" on"}" data-mode="${s}">${r}</button>`).join("")}</div>
      <div class="chips">${n}</div>
      <div class="info"><span class="in"></span><b class="iname"></b><p class="imat"></p><div class="dims"><div><b>\u2014</b><span>\u0627\u0644\u0639\u0631\u0636</span></div><div><b>\u2014</b><span>\u0627\u0644\u0639\u0645\u0642</span></div><div><b>\u2014</b><span>\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639</span></div></div></div></aside></section>`},spec(i){let t=i.k,e=[];e.push(["\u0627\u0644\u062A\u063A\u0644\u064A\u0641",Jt(t.box)]),t.boxDim&&e.push(["\u0645\u0642\u0627\u0633 \u0627\u0644\u062A\u063A\u0644\u064A\u0641",t.boxDim]),e.push(["\u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A",t.items.map(s=>Jt(s.name)).join("\u060C ")]),e.push(["\u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628",t.tech.map(Jt).join("\u060C ")]),(t.rows||[]).forEach(s=>e.push([Jt(s[0]),Jt(s[1])])),e.push(["\u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u062E\u0635\u064A\u0635",Jt(je.custom)]);let n=t.model?`<table class="dt"><thead><tr><th>\u0627\u0644\u0642\u0637\u0639\u0629</th><th>\u0627\u0644\u062E\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0634\u0637\u064A\u0628</th><th>\u0627\u0644\u0645\u0642\u0627\u0633 (\u0645\u0645)</th></tr></thead><tbody>${t.items.map(s=>`<tr><td>${Jt(s.name)}</td><td>${Jt(s.mat||"\u2014")}</td><td class="n">${s.dim||"\u2014"}</td></tr>`).join("")}</tbody></table>`:"";return`<section class="sc spec e-${i.c.env}"><div class="spv${t.cut?" cut":""}">${ri(t.hero)}</div><div class="spt"><span class="kick">\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A</span><h3>${Jt(t.name)}</h3>
      <dl>${e.map(([s,r])=>`<div><dt>${s}</dt><dd>${r}</dd></div>`).join("")}</dl>${n}
      <div class="nx">${$b(i)}</div></div></section>`},end(){return`<section class="sc br bend"><div class="bph" style="background-image:url(assets/brand/cover.jpg)"></div><div class="bin">${Pu()}<p class="bsl">\u0647\u062F\u0627\u064A\u0627 \u0645\u0646 \u062C\u0648\u062F \u0647\u0630\u0647 \u0627\u0644\u0623\u0631\u0636</p><div class="brule"></div>
      <p class="bct">\u0643\u0644 \u0628\u0627\u0642\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062E\u0635\u064A\u0635 \u0628\u0647\u0648\u064A\u0629 \u062C\u0647\u062A\u0643\u0645</p>
      <ul class="bcon"><li dir="ltr"><a href="https://jazayelsa.com" target="_blank" rel="noopener">JazayelSa.com</a></li><li dir="ltr"><a href="https://wa.me/966558803432" target="_blank" rel="noopener">055 880 3432</a></li><li dir="ltr"><a href="mailto:info@jazayelsa.com">info@jazayelsa.com</a></li><li dir="ltr">@JazayelSa</li></ul>
      <div class="eb"><button class="btn pri mag" data-go="${Lu}">\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A</button><button class="btn ghost mag" data-go="0">\u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629</button></div></div>${zr}</section>`}};function $b(i){let t=i.c.kits.indexOf(i.k.id),e=i.c.kits[t+1];if(e)return`<button class="btn pri mag" data-go="${Wr[e]}">\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Jt(je.kits[e].name)}<span class="arw">\u2190</span></button>`;let n=je.cols.indexOf(i.c),s=je.cols[n+1];return s?`<button class="btn pri mag" data-go="${Ko[s.id]}">\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: ${Jt(s.ar)}<span class="arw">\u2190</span></button>`:`<button class="btn pri mag" data-go="${Cn.length-1}">\u0627\u0644\u062E\u062A\u0627\u0645</button>`}function Zb(i,t,e){let n=Ce?.01:1,s=ue.timeline({defaults:{ease:"expo.out",duration:1.1*n}}),r=le(".w i",i);if(t.t[0]==="b"&&Jm[t.t]&&t.t!=="hero")s.from(le(".bph,.bside,.vmi",i),{opacity:0,scale:1.08,duration:1.8*n}).from(le(".blogo,.bsl,.brule,.ben,.kick,.blead,.btx p,.qm,.vmt p,.vc,.bct,.bcon li,.eb .btn",i),{opacity:0,y:22,stagger:.07*n},"<.2").from(r,{yPercent:110,stagger:.07*n},"<.1").from(le(".band",i),{opacity:0,y:30,duration:1.2*n},"<.3");else if(t.t==="intro"){let o=le(".logo path",i);o.forEach(a=>{let l=a.getTotalLength?a.getTotalLength():400;a.style.strokeDasharray=l,a.style.strokeDashoffset=l}),s.to(o,{strokeDashoffset:0,duration:2.2*n,ease:"power2.inOut",stagger:.02*n}).to(o,{fillOpacity:1,duration:1*n},"-=.6").fromTo(se(".rule",i),{scaleX:0},{scaleX:1,duration:1*n},"-=.6").from(r,{yPercent:110,stagger:.08*n},"-=.5").from(le(".en,.lead,.btn",i),{y:24,opacity:0,stagger:.1*n},"-=.8").from(le(".sil",i),{opacity:0,scale:.85,stagger:.08*n,duration:1.6*n},0)}else t.t==="menu"?s.from(le(".kick",i),{opacity:0,y:10}).from(r,{yPercent:110,stagger:.06*n},"<").from(le(".door",i),{yPercent:14,opacity:0,stagger:.09*n,duration:1.3*n},"-=.9").from(le(".mh .btn",i),{opacity:0},"-=.6"):t.t==="col"?s.from(se(".cbig",i),{opacity:0,x:80,duration:1.6*n}).from(r,{yPercent:110,stagger:.08*n},"<.1").from(le(".kick,.cl,.cd",i),{opacity:0,y:20,stagger:.08*n},"<.2").from(le(".kc",i),{opacity:0,y:60,rotateX:8,stagger:.07*n},"<.2"):t.t==="hero"?s.fromTo(se(".hvi",i),{clipPath:"inset(0 0 0 100%)",scale:1.15},{clipPath:"inset(0 0 0 0%)",scale:1,duration:1.6*n,ease:"expo.inOut"}).from(r,{yPercent:110,stagger:.07*n},"-=.8").from(le(".kick,.en,.tag,.sw i,.btn",i),{opacity:0,y:18,stagger:.06*n},"-=.8"):t.t==="story"?s.from(se(".sv",i),{opacity:0,x:-50,duration:1.3*n}).from(le(".st > *",i),{opacity:0,y:24,stagger:.08*n},"<.15").from(le(".tech i",i),{opacity:0,scale:.9,stagger:.05*n},"-=.6"):t.t==="parts"?s.from(le("header > *",i),{opacity:0,y:20,stagger:.08*n}).from(le(".pc",i),{opacity:0,y:40,scale:.96,stagger:.06*n},"<.2").from(le(".pside",i),{opacity:0,x:-40},"<"):t.t==="3d"?s.from(se(".vw",i),{opacity:0,scale:.97,duration:1.2*n}).from(le(".vp > *",i),{opacity:0,y:20,stagger:.06*n},"<.2"):t.t==="spec"?s.from(se(".spv",i),{opacity:0,y:40}).from(le(".spt > *, dl > div, .dt tr",i),{opacity:0,y:14,stagger:.035*n},"<.1"):t.t==="end"&&(le(".logo path",i).forEach(a=>a.style.fillOpacity=1),s.from(se(".logo",i),{opacity:0,scale:.9}).from(r,{yPercent:110,stagger:.08*n},"<.2").from(le("p,.btn",i),{opacity:0,y:20,stagger:.1*n},"<.3"));Jb(i,t)}function Jb(i,t){let e=le(".hvi img,.sil,.spv img,.kci img",i);e.length&&!Ce&&i.addEventListener("pointermove",s=>{let r=s.clientX/innerWidth-.5,o=s.clientY/innerHeight-.5;e.forEach((a,l)=>ue.to(a,{x:r*(a.classList.contains("sil")?40+l*6:18),y:o*(a.classList.contains("sil")?30:12),duration:1.2,ease:"power2.out"}))});let n=se(".cmp",i);if(n){let s=se("input",n),r=o=>n.style.setProperty("--p",o+"%");s.addEventListener("input",()=>r(s.value)),Ce||ue.fromTo(s,{value:92},{value:50,duration:2.2,delay:.8,ease:"power3.inOut",onUpdate:()=>r(s.value)})}t.t==="3d"&&jb(i,t)}function Kb(i){return""}function jb(i,t){let e=t.k,n=se(".vw",i),s=(l,c,h)=>{se(".iname",i).textContent=l,se(".imat",i).textContent=c||"",se(".in",i).textContent=h,ue.fromTo(le(".info > *",i),{opacity:0,y:10},{opacity:1,y:0,stagger:.05,duration:.5})},r=l=>le(".dims b",i).forEach((c,h)=>{let u=l?Math.round([l.x,l.z,l.y][h]):null;if(u==null){c.textContent="\u2014";return}let f={v:0};ue.to(f,{v:u,duration:.8,ease:"power2.out",onUpdate:()=>c.textContent=Gr(Math.round(f.v))})}),o=async l=>{le(".md",i).forEach(h=>h.classList.toggle("on",h.dataset.mode===l)),le(".chip",i).forEach(h=>h.classList.remove("on"));let c=e.modes&&Object.fromEntries(e.modes);if(c&&l!=="parts"){let h=e.items.find(u=>u.key===(l==="full"?e.full:e.closed));s(c[l],h?h.mat:"","\u0627\u0644\u0646\u0633\u062E\u0629"),r(await ls.show(n,[l==="full"?e.full:e.closed]));return}l==="full"&&(s("\u0627\u0644\u0628\u0627\u0642\u0629 \u0645\u0641\u062A\u0648\u062D\u0629","\u0643\u0644 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u0623\u0645\u0627\u0643\u0646\u0647\u0627 \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u063A\u0644\u064A\u0641","\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0643\u0627\u0645\u0644"),r(await ls.show(n,[e.full]))),l==="box"&&(s("\u0627\u0644\u062A\u063A\u0644\u064A\u0641 \u0645\u0642\u0641\u0648\u0644",e.box,"\u0627\u0644\u062A\u063A\u0644\u064A\u0641"),r(await ls.show(n,[e.closed]))),l==="parts"&&(s("\u0627\u0644\u0642\u0637\u0639 \u0645\u0641\u0643\u0651\u0643\u0629","\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0642\u0637\u0639\u0629 \u0623\u0648 \u0631\u0642\u0645\u0647\u0627 \u0644\u062A\u0639\u0632\u0644\u0647\u0627 \u0648\u062A\u0634\u0648\u0641 \u0645\u0642\u0627\u0633\u0627\u062A\u0647\u0627","\u0639\u0631\u0636 \u0645\u0641\u0643\u0651\u0643"),r(null),await ls.show(n,e.items.map(h=>h.key),{names:e.items.map(h=>h.name)}))},a=async l=>{let c=e.items[l];le(".md",i).forEach(f=>f.classList.remove("on")),le(".chip",i).forEach((f,d)=>f.classList.toggle("on",d===l)),s(c.name,c.mat,"\u0627\u0644\u0642\u0637\u0639\u0629 "+Vr(l+1));let h={mj_stand:{x:196,z:14,y:56}}[c.key],u=await ls.show(n,[c.key]);r(h||u)};if(i.addEventListener("click",l=>{let c=l.target.closest("[data-mode]");c&&o(c.dataset.mode);let h=l.target.closest(".chip");h&&a(+h.dataset.i);let u=l.target.closest("[data-pin]");u&&a(+u.dataset.pin);let f=l.target.closest("[data-z]");f&&ls.zoomBy(+f.dataset.z),l.target.closest('[data-act="spin"]')&&ls.toggle(),l.target.closest('[data-act="reset"]')&&ls.reset()}),n.addEventListener("pick",l=>a(l.detail)),kl!=null){let l=kl;kl=null,a(l)}else o("full")}var kl=null,Hl=se("#scenes"),vn=-1,Iu=!1,Xs=null;function Qb(i){let t=i.c?i.c.env:"intro";Du.set(t);let e=i.t==="col";document.body.classList.toggle("atm",e),document.body.dataset.atm=e?t:"";let n=["bcover","babout","end"].includes(i.t)?Cu.brand:e?Cu[t]||Cu.intro:"#f6f3fa";t==="win"&&i.k&&(n=Xb(i.k.pal[0],.32)),ue.to(document.body,{backgroundColor:n,duration:Ce?.01:1.2}),document.body.dataset.env=i.t==="menu"?"menu":t}var Xm=i=>`<svg viewBox="0 0 130 142"><g fill="currentColor">${i%2?'<path d="M0 0h130v28H0z"/><path d="M0 50l130-12v104H0z"/>':'<path d="M0 0h130v86L0 96z"/><path d="M0 108h130v34H0z"/>'}</g></svg>`,qm=je.iconSvg,Ym=(()=>{let i=document.createElement("div");i.id="jzband",i.innerHTML=Array.from({length:34},(o,a)=>`<i>${Xm(a)}</i>`).join(""),document.body.appendChild(i);let t=document.createElement("div");t.id="jzmarks",t.innerHTML=[0,1,2,3].map(o=>`<b class="m${o}">${qm}</b>`).join(""),document.body.appendChild(t);let e=document.createElement("div");e.id="jzglow",document.body.appendChild(e);let n=se("#wipe");n.innerHTML=`<div class="wt">${Array.from({length:12},(o,a)=>`<i>${Xm(a)}</i>`).join("")}</div><div class="wl">${qm}</div>`;let s=.5,r=.5;if(!Ce){let o=ue.quickTo(e,"x",{duration:.6,ease:"power3"}),a=ue.quickTo(e,"y",{duration:.6,ease:"power3"});addEventListener("pointermove",l=>{s=l.clientX/innerWidth,r=l.clientY/innerHeight,o(l.clientX),a(l.clientY),ue.to("#jzmarks b",{x:c=>(s-.5)*(30+c*18),y:c=>(r-.5)*(24+c*14),duration:1.2,ease:"power3",overwrite:"auto"}),ue.to(".sc .hvi img, .sc .sv img, .sc .bph, .sc .bside, .sc .vmi",{x:(s-.5)*-18,y:(r-.5)*-12,duration:1,ease:"power3",overwrite:"auto"})}),le("#jzmarks b").forEach((l,c)=>ue.to(l,{rotate:c%2?8:-8,yPercent:c%2?6:-6,duration:5+c,repeat:-1,yoyo:!0,ease:"sine.inOut"})),ue.to("#jzband i",{yPercent:12,duration:2.2,repeat:-1,yoyo:!0,ease:"sine.inOut",stagger:{each:.08,from:"start"}})}return{pulse(o){document.body.classList.toggle("jzdark",o),!Ce&&(ue.fromTo("#jzband i",{yPercent:110},{yPercent:0,duration:.9,ease:"expo.out",stagger:{each:.025,from:"random"},overwrite:!0,onComplete:()=>ue.to("#jzband i",{yPercent:12,duration:2.2,repeat:-1,yoyo:!0,ease:"sine.inOut",stagger:.08})}),ue.fromTo("#jzmarks b",{scale:.6,opacity:0},{scale:1,opacity:1,duration:1.4,ease:"expo.out",stagger:.1}))},tilt(o){Ce||(le(".door, .kc, .pc, .vc, .card, .part",o).forEach(a=>{a.addEventListener("pointermove",l=>{let c=a.getBoundingClientRect(),h=(l.clientX-c.left)/c.width-.5,u=(l.clientY-c.top)/c.height-.5;ue.to(a,{rotateY:h*10,rotateX:-u*10,transformPerspective:900,y:-6,duration:.5,ease:"power3"})}),a.addEventListener("pointerleave",()=>ue.to(a,{rotateY:0,rotateX:0,y:0,duration:.8,ease:"elastic.out(1,.5)"}))}),le(".btn",o).forEach(a=>{a.addEventListener("pointermove",l=>{let c=a.getBoundingClientRect();ue.to(a,{x:(l.clientX-c.left-c.width/2)*.25,y:(l.clientY-c.top-c.height/2)*.35,duration:.4})}),a.addEventListener("pointerleave",()=>ue.to(a,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))}),le("h1 .w, h2 .w",o).forEach(a=>a.addEventListener("pointerenter",()=>ue.fromTo(a,{color:"#9b5de0"},{color:"",duration:1.2}))))}}})();function tS(i){let t=se("#wipe");return t.className="w-brand w-"+i,Ce?Promise.resolve():new Promise(e=>{ue.timeline({onComplete:e}).set(t,{display:"block"}).fromTo(t,{clipPath:"inset(0 0 0 100%)"},{clipPath:"inset(0 0 0 0%)",duration:.55,ease:"power3.inOut"}).fromTo(le(".wt i",t),{yPercent:120},{yPercent:0,duration:.5,ease:"expo.out",stagger:.03},"<.2").fromTo(se(".wl",t),{scale:.3,rotate:-20,opacity:0},{scale:1,rotate:0,opacity:1,duration:.55,ease:"back.out(2)"},"<").add(()=>e()).to(t,{clipPath:"inset(0 100% 0 0)",duration:.6,ease:"power3.inOut"},"+=.15").set(t,{display:"none"})})}async function Yn(i,t={}){if(i=Math.max(0,Math.min(Cn.length-1,i)),i===vn||Iu)return;Iu=!0;let e=Cn[i],n=Cn[vn],s=Hl.firstElementChild,r=i>vn?1:-1,o=e.c?e.c.env:"intro",a=n?n.c?n.c.env:"intro":null;s&&await new Promise(c=>ue.to(s,{opacity:0,x:r*60,filter:"blur(6px)",duration:Ce?.01:.45,ease:"power2.in",onComplete:c})),s&&s.remove(),n&&o!==a&&e.t==="col"&&await tS(o),vn=i,Qb(e);let l=Wb(Jm[e.t](e));Hl.appendChild(l),ue.set(l,{opacity:1}),Zb(l,e,r),eS(e),Ym.pulse(["bcover","babout","end"].includes(e.t)||e.t==="col"&&e.c.env!=="hos"),Ym.tilt(l);try{history.replaceState(null,"","#"+i)}catch{}Iu=!1,Xs&&Km()}var $m=(()=>{let i=document.createElement("a");return i.id="ask",i.target="_blank",i.rel="noopener",i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.3z"/></svg><span>\u0627\u0637\u0644\u0628 \u0647\u0630\u0647 \u0627\u0644\u0628\u0627\u0642\u0629</span>',document.body.appendChild(i),i})();function eS(i){$m.classList.toggle("on",!!i.k),i.k&&($m.href="https://wa.me/966558803432?text="+encodeURIComponent("\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0623\u0628\u063A\u0649 \u0623\u0639\u0631\u0641 \u0623\u0643\u062B\u0631 \u0639\u0646 "+i.k.name+" \u0645\u0646 \u062C\u0632\u0627\u064A\u0644")),se("#prog i").style.width=vn/(Cn.length-1)*100+"%";let t=[i.c?i.c.ar:i.t==="menu"?"\u0627\u0644\u0645\u0639\u0631\u0636":"",i.k?i.k.name:"",i.k?Ru[i.t]:""].filter(Boolean);se("#crumb").innerHTML=t.map(Jt).join("<i>\xB7</i>");let e=se("#steps");e.innerHTML=i.k?i.steps.map(n=>`<button class="${n===i.t?"on":""}" data-go="${Wr[i.k.id]+i.steps.indexOf(n)}" title="${Ru[n]}"><span>${Ru[n]}</span></button>`).join(""):"",document.body.classList.toggle("light",!["bcover","babout","end"].includes(i.t)&&!(i.t==="col"&&i.c.env!=="hos")&&!(i.k&&i.c&&i.c.env==="win")),document.body.classList.toggle("wink",!!(i.k&&i.c&&i.c.env==="win"))}function Km(){clearTimeout(Xs);let i=Cn[vn];Xs=setTimeout(()=>{vn<Cn.length-1?Yn(vn+1):Ws()},i.t==="3d"?14e3:i.t==="intro"?6500:8e3)}function Zm(){Xs=1,se("#auto").classList.add("on"),se("#auto").setAttribute("aria-pressed","true"),Km()}function Ws(){clearTimeout(Xs),Xs=null,se("#auto").classList.remove("on"),se("#auto").setAttribute("aria-pressed","false")}function nS(i,t){let e=se("#lb"),n=t,s=()=>{se("img",e).src=i.photos[n].src,se("figcaption",e).textContent=i.photos[n].cap,e.classList.remove("zoom")};s(),e.classList.add("open"),ue.fromTo(se("figure",e),{scale:.94,opacity:0},{scale:1,opacity:1,duration:.5,ease:"expo.out"}),e.onclick=r=>{if(r.target.closest(".lbx")){e.classList.remove("open");return}if(r.target.closest(".lbn")){n=(n+1)%i.photos.length,s();return}if(r.target.closest(".lbp")){n=(n-1+i.photos.length)%i.photos.length,s();return}r.target.tagName==="IMG"?e.classList.toggle("zoom"):r.target===e&&e.classList.remove("open")},e.onpointermove=r=>{if(!e.classList.contains("zoom"))return;let o=se("img",e),a=e.getBoundingClientRect();o.style.transformOrigin=`${r.clientX/a.width*100}% ${r.clientY/a.height*100}%`}}document.addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t){Ws(),Yn(+t.dataset.go),se("#toc").classList.remove("open");return}let e=i.target.closest("[data-act]");if(e){let r=e.dataset.act;if(r==="next"&&Yn(vn+1),r==="prev"&&Yn(vn-1),r==="home"&&(Ws(),Yn(Lu)),r==="toc"&&se("#toc").classList.toggle("open"),r==="tour"&&(Yn(2),Zm()),r==="auto"&&(Xs?Ws():Zm()),r==="fs"){let o=document.documentElement;document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(o.requestFullscreen||o.webkitRequestFullscreen||(()=>{})).call(o)}if(r==="motion"){Ce=!Ce;try{localStorage.setItem("jz-rm",Ce?"1":"0")}catch{}e.classList.toggle("on",Ce),Du.reduce()}return}let n=i.target.closest("[data-item]");if(n){let r=Cn[vn];kl=+n.dataset.item,Yn(Wr[r.k.id]+r.steps.indexOf("3d"));return}let s=i.target.closest("[data-lb]");s&&nS(Cn[vn].k,+s.dataset.lb)});addEventListener("keydown",i=>{if(se("#lb").classList.contains("open")){i.key==="Escape"&&se("#lb").classList.remove("open");return}(i.key==="ArrowLeft"||i.key==="PageDown"||i.key===" ")&&(i.preventDefault(),Ws(),Yn(vn+1)),(i.key==="ArrowRight"||i.key==="PageUp")&&(Ws(),Yn(vn-1)),i.key==="Home"&&Yn(Lu),i.key==="Escape"&&se("#toc").classList.remove("open")});var kr=null;Hl.addEventListener("pointerdown",i=>{if(i.target.closest(".cv,.cmp,input,.rail,.pg")){kr=null;return}kr=[i.clientX,i.clientY]});Hl.addEventListener("pointerup",i=>{if(!kr)return;let t=i.clientX-kr[0],e=i.clientY-kr[1];kr=null,Math.abs(t)>60&&Math.abs(t)>Math.abs(e)*1.4&&(Ws(),Yn(vn+(t>0?1:-1)))});document.addEventListener("pointermove",i=>{if(Ce)return;let t=i.target.closest&&i.target.closest(".mag");if(!t)return;let e=t.getBoundingClientRect();ue.to(t,{x:(i.clientX-e.left-e.width/2)*.25,y:(i.clientY-e.top-e.height/2)*.35,duration:.4,ease:"power3.out"})});document.addEventListener("pointerout",i=>{let t=i.target.closest&&i.target.closest(".mag");t&&!t.contains(i.relatedTarget)&&ue.to(t,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"})});se("#toc .tl").innerHTML=je.cols.map(i=>`<div class="tc"><button class="tch" data-go="${Ko[i.id]}"><span>${i.n}</span>${Jt(i.ar)}<em>${Jt(i.en)}</em></button>
  ${i.kits.map(t=>`<button class="tk" data-go="${Wr[t]}">${ri(je.kits[t].thumb)}<span>${Jt(je.kits[t].name)}</span></button>`).join("")}</div>`).join("");document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||(se('[data-act="fs"]').style.display="none");se('[data-act="motion"]').classList.toggle("on",Ce);(async()=>{try{await document.fonts.load("40px AlDonya")}catch{}Du.start();let i=location.hash.slice(1),t=i.match(/^c=(\w+)/),e=t?Ko[t[1]]??0:parseInt(i);document.body.classList.add("ready"),Yn(isNaN(e)?0:e)})();})();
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
