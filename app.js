function Or(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function E0(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var pi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ba={duration:.5,overwrite:!1,delay:0},zf,An,Xe,zi=1e8,Le=1/zi,If=Math.PI*2,zx=If/4,kx=0,w0=Math.sqrt,Hx=Math.cos,Gx=Math.sin,xn=function(t){return typeof t=="string"},nn=function(t){return typeof t=="function"},Br=function(t){return typeof t=="number"},Ic=function(t){return typeof t>"u"},fr=function(t){return typeof t=="object"},di=function(t){return t!==!1},kf=function(){return typeof window<"u"},yc=function(t){return nn(t)||xn(t)},A0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},On=Array.isArray,Vx=/random\([^)]+\)/g,Wx=/,\s*/g,_0=/(?:-?\.?\d|\.)+/gi,Hf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gf=/[+-]=-?[.\d]+/,Xx=/[^,'"\[\]\s]+/gi,qx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ze,hr,Lf,Vf,Ti={},Tc={},R0,C0=function(t){return(Tc=To(t,Ti))&&Fn},Lc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},za=function(t,e){return!e&&console.warn(t)},P0=function(t,e){return t&&(Ti[t]=e)&&Tc&&(Tc[t]=e)||Ti},ka=function(){return 0},Yx={suppressEvents:!0,isStart:!0,kill:!1},Mc={suppressEvents:!0,kill:!1},Zx={suppressEvents:!0},Wf={},ls=[],Df={},I0,ui={},Ef={},x0=30,Sc=[],Xf="",qf=function(t){var e=t[0],n,i;if(fr(e)||nn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Sc.length;i--&&!Sc[i].targetTest(e););n=Sc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new $f(t[i],n)))||t.splice(i,1);return t},cs=function(t){return t._gsap||qf(ki(t))[0]._gsap},Yf=function(t,e,n){return(n=t[e])&&nn(n)?t[e]():Ic(n)&&t.getAttribute&&t.getAttribute(e)||n},$n=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},Ye=function(t){return Math.round(t*1e7)/1e7||0},Hs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Jx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ec=function(){var t=ls.length,e=ls.slice(0),n,i;for(Df={},ls.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Zf=function(t){return!!(t._initted||t._startAt||t.add)},L0=function(t,e,n,i){ls.length&&!An&&Ec(),t.render(e,n,i||!!(An&&e<0&&Zf(t))),ls.length&&!An&&Ec()},D0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Xx).length<2?e:xn(t)?t.trim():t},N0=function(t){return t},Ei=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},$x=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},To=function(t,e){for(var n in e)t[n]=e[n];return t},v0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=fr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},wc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ua=function(t){var e=t.parent||Ze,n=t.keyframes?$x(On(t.keyframes)):Ei;if(di(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Kx=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},U0=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Dc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},hs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Fs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Qx=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Nf=function(t,e,n,i){return t._startAt&&(An?t._startAt.revert(Mc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},jx=function r(t){return!t||t._ts&&r(t.parent)},y0=function(t){return t._repeat?Eo(t._tTime,t=t.duration()+t._rDelay)*t:0},Eo=function(t,e){var n=Math.floor(t=Ye(t/e));return t&&n===t?n-1:n},Ac=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Nc=function(t){return t._end=Ye(t._start+(t._tDur/Math.abs(t._ts||t._rts||Le)||0))},Uc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ye(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Nc(t),n._dirty||Fs(n,t)),t},O0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ac(t.rawTime(),e),(!e._dur||Wa(0,e.totalDuration(),n)-e._tTime>Le)&&e.render(n,!0)),Fs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Le}},ur=function(t,e,n,i){return e.parent&&hs(e),e._start=Ye((Br(n)?n:!n&&Rc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ze?Bi(t,n,e):t._time)+e._delay),e._end=Ye(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),U0(t,e,"_first","_last",t._sort?"_start":0),Rc(e)||(t._recent=e),i||O0(t,e),t._ts<0&&Uc(t,t._tTime),t},F0=function(t,e){return(Ti.ScrollTrigger||Lc("scrollTrigger",e))&&Ti.ScrollTrigger.create(e,t)},B0=function(t,e,n,i,s){if(jf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!An&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&I0!==fi.frame)return ls.push(t),t._lazy=[s,i],1},tv=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Rc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},ev=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&tv(t)&&!(!t._initted&&Rc(t))||(t._ts<0||t._dp._ts<0)&&!Rc(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=Wa(0,t._tDur,e),h=Eo(l,a),t._yoyo&&h&1&&(o=1-o),h!==Eo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||An||i||t._zTime===Le||!e&&t._zTime){if(!t._initted&&B0(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Le:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Nf(t,e,n,!0),t._onUpdate&&!n&&bi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&bi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&hs(t,1),!n&&!An&&(bi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},nv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},wo=function(t,e,n,i){var s=t._repeat,o=Ye(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Ye(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Uc(t,t._tTime=t._tDur*a),t.parent&&Nc(t),n||Fs(t.parent,t),t},M0=function(t){return t instanceof Un?Fs(t):wo(t,t._dur)},iv={_start:0,endTime:ka,totalDuration:ka},Bi=function r(t,e,n){var i=t.labels,s=t._recent||iv,o=t.duration()>=zi?s.endTime(!1):t._dur,a,l,c;return xn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(On(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Oa=function(t,e,n){var i=Br(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=di(l.vars.inherit)&&l.parent;o.immediateRender=di(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new an(e[0],o,e[s+1])},us=function(t,e){return t||t===0?e(t):e},Wa=function(t,e,n){return n<t?t:n>e?e:n},Rn=function(t,e){return!xn(t)||!(e=qx.exec(t))?"":e[1]},rv=function(t,e,n){return us(n,function(i){return Wa(t,e,i)})},Uf=[].slice,z0=function(t,e){return t&&fr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&fr(t[0]))&&!t.nodeType&&t!==hr},sv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return xn(i)&&!e||z0(i,1)?(s=n).push.apply(s,ki(i)):n.push(i)})||n},ki=function(t,e,n){return Xe&&!e&&Xe.selector?Xe.selector(t):xn(t)&&!n&&(Lf||!Ao())?Uf.call((e||Vf).querySelectorAll(t),0):On(t)?sv(t,n):z0(t)?Uf.call(t,0):t?[t]:[]},Of=function(t){return t=ki(t)[0]||za("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return ki(e,n.querySelectorAll?n:n===t?za("Invalid scope")||Vf.createElement("div"):t)}},k0=function(t){return t.sort(function(){return .5-Math.random()})},H0=function(t){if(nn(t))return t;var e=fr(t)?t:{each:t},n=Bs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return xn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,p){var g=(p||e).length,m=o[g],_,v,M,y,T,b,x,S,R;if(!m){if(R=e.grid==="auto"?0:(e.grid||[1,zi])[1],!R){for(x=-zi;x<(x=p[R++].getBoundingClientRect().left)&&R<g;);R<g&&R--}for(m=o[g]=[],_=l?Math.min(R,g)*h-.5:i%R,v=R===zi?0:l?g*f/R-.5:i/R|0,x=0,S=zi,b=0;b<g;b++)M=b%R-_,y=v-(b/R|0),m[b]=T=c?Math.abs(c==="y"?y:M):w0(M*M+y*y),T>x&&(x=T),T<S&&(S=T);i==="random"&&k0(m),m.max=x-S,m.min=S,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(R>g?g-1:c?c==="y"?g/R:R:Math.max(R,g/R))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Rn(e.amount||e.each)||0,n=n&&g<0?xv(n):n}return g=(m[d]-m.min)/m.max||0,Ye(m.b+(n?n(g):g)*m.v)+m.u}},Ff=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ye(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Br(n)?0:Rn(n))}},G0=function(t,e){var n=On(t),i,s;return!n&&fr(t)&&(i=n=t.radius||zi,t.values?(t=ki(t.values),(s=!Br(t[0]))&&(i*=i)):t=Ff(t.increment)),us(e,n?nn(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=zi,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,s||h===o||Br(o)?h:h+Rn(o)}:Ff(t))},V0=function(t,e,n,i){return us(On(t)?!e:n===!0?!!(n=0):!i,function(){return On(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},ov=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},av=function(t,e){return function(n){return t(parseFloat(n))+(e||Rn(n))}},lv=function(t,e,n){return X0(t,e,0,1,n)},W0=function(t,e,n){return us(n,function(i){return t[~~e(i)]})},cv=function r(t,e,n){var i=e-t;return On(t)?W0(t,r(0,t.length),e):us(n,function(s){return(i+(s-t)%i)%i+t})},hv=function r(t,e,n){var i=e-t,s=i*2;return On(t)?W0(t,r(0,t.length-1),e):us(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Ro=function(t){return t.replace(Vx,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Wx);return V0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},X0=function(t,e,n,i,s){var o=e-t,a=i-n;return us(s,function(l){return n+((l-t)/o*a||0)})},uv=function r(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var o=xn(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(On(t)&&!On(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(r(t[c-1],t[c]));f--,s=function(p){p*=f;var g=Math.min(d,~~p);return h[g](p-g)},n=e}else i||(t=To(On(t)?[]:{},t));if(!h){for(l in e)Kf.call(a,t,l,"get",e[l]);s=function(p){return nd(p,a)||(o?t.p:t)}}}return us(n,s)},S0=function(t,e,n){var i=t.labels,s=zi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},bi=function(t,e,n){var i=t.vars,s=i[e],o=Xe,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ls.length&&Ec(),a&&(Xe=a),h=l?s.apply(c,l):s.call(c),Xe=o,h},Da=function(t){return hs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!An),t.progress()<1&&bi(t,"onInterrupt"),t},bo,q0=[],Y0=function(t){if(t)if(t=!t.name&&t.default||t,kf()||t.headless){var e=t.name,n=nn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ka,render:nd,add:Kf,kill:Rv,modifier:Av,rawVars:0},o={targetTest:0,get:0,getSetter:Oc,aliases:{},register:0};if(Ao(),t!==i){if(ui[e])return;Ei(i,Ei(wc(t,s),o)),To(i.prototype,To(s,wc(t,o))),ui[i.prop=e]=i,t.targetTest&&(Sc.push(i),Wf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}P0(e,i),t.register&&t.register(Fn,i,Kn)}else q0.push(t)},Oe=255,Na={aqua:[0,Oe,Oe],lime:[0,Oe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Oe],navy:[0,0,128],white:[Oe,Oe,Oe],olive:[128,128,0],yellow:[Oe,Oe,0],orange:[Oe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Oe,0,0],pink:[Oe,192,203],cyan:[0,Oe,Oe],transparent:[Oe,Oe,Oe,0]},wf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Oe+.5|0},Z0=function(t,e,n){var i=t?Br(t)?[t>>16,t>>8&Oe,t&Oe]:0:Na.black,s,o,a,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Na[t])i=Na[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Oe,i&Oe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Oe,t&Oe]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(_0),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=wf(l+1/3,s,o),i[1]=wf(l,s,o),i[2]=wf(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Hf),n&&i.length<4&&(i[3]=1),i}else i=t.match(_0)||Na.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Oe,o=i[1]/Oe,a=i[2]/Oe,f=Math.max(s,o,a),d=Math.min(s,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(o-a)/u+(o<a?6:0):f===o?(a-s)/u+2:(s-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},J0=function(t){var e=[],n=[],i=-1;return t.split(Fr).forEach(function(s){var o=s.match(ks)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},b0=function(t,e,n){var i="",s=(t+i).match(Fr),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=Z0(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=J0(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Fr,"1").split(ks),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Fr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Fr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Na)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),fv=/hsl[a]?\(/,Jf=function(t){var e=t.join(" "),n;if(Fr.lastIndex=0,Fr.test(e))return n=fv.test(e),t[1]=b0(t[1],n),t[0]=b0(t[0],n,J0(t[1])),!0},Ha,fi=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,f,d,u,p=function g(m){var _=r()-i,v=m===!0,M,y,T,b;if((_>t||_<0)&&(n+=_-e),i+=_,T=i-n,M=T-o,(M>0||v)&&(b=++f.frame,d=T-f.time*1e3,f.time=T=T/1e3,o+=M+(M>=s?0:s-M),y=1),v||(l=c(g)),y)for(u=0;u<a.length;u++)a[u](T,d,b,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){R0&&(!Lf&&kf()&&(hr=Lf=window,Vf=hr.document||{},Ti.gsap=Fn,(hr.gsapVersions||(hr.gsapVersions=[])).push(Fn.version),C0(Tc||hr.GreenSockGlobals||!hr.gsap&&hr||{}),q0.forEach(Y0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Ha=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ha=0,c=ka},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,_,v){var M=_?function(y,T,b,x){m(y,T,b,x),f.remove(M)}:m;return f.remove(m),a[v?"unshift":"push"](M),Ao(),M},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&u>=_&&u--},_listeners:a},f})(),Ao=function(){return!Ha&&fi.wake()},Se={},dv=/^[\d.\-M][\d.\-,\s]/,pv=/["']/g,mv=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(pv,"").trim():+c,i=l.substr(a+1).trim();return e},gv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},_v=function(t){var e=(t+"").split("("),n=Se[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[mv(e[1])]:gv(t).split(",").map(D0)):Se._CE&&dv.test(t)?Se._CE("",t):n},xv=function(t){return function(e){return 1-t(1-e)}},Bs=function(t,e){return t&&(nn(t)?t:Se[t]||_v(t))||e},Gs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return $n(t,function(a){Se[a]=Ti[a]=s,Se[o=a.toLowerCase()]=n;for(var l in s)Se[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Se[a+"."+l]=s[l]}),s},$0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Af=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/If*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Gx((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:$0(a);return s=If/s,l.config=function(c,h){return r(t,c,h)},l},Rf=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:$0(n);return i.config=function(s){return r(t,s)},i};$n("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Gs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Se.Linear.easeNone=Se.none=Se.Linear.easeIn;Gs("Elastic",Af("in"),Af("out"),Af());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Gs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Gs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Gs("Circ",function(r){return-(w0(1-r*r)-1)});Gs("Sine",function(r){return r===1?1:-Hx(r*zx)+1});Gs("Back",Rf("in"),Rf("out"),Rf());Se.SteppedEase=Se.steps=Ti.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Le;return function(a){return((i*Wa(0,o,a)|0)+s)*n}}};Ba.ease=Se["quad.out"];$n("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Xf+=r+","+r+"Params,"});var $f=function(t,e){this.id=kx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Yf,this.set=e?e.getSetter:Oc},Ga=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,wo(this,+e.duration,1,1),this.data=e.data,Xe&&(this._ctx=Xe,Xe.data.push(this)),Ha||fi.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,wo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Ao(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Uc(this,n),!s._dp||s.parent||O0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ur(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Le||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),L0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+y0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+y0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Eo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Le?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ac(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Le?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Wa(-Math.abs(this._delay),a,s),i!==!1),Nc(this),Qx(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ao(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Le,o;if(s)for(this._tTime-=Le,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Le){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Ye(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ur(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(di(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ac(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Zx);var i=An;return An=n,Zf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,M0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,M0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Bi(this,n),di(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,di(i)),this._dur||(this._zTime=-Le),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Le:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Le,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Le)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=nn(n)?n:N0,l=function(){var h=i.then;i.then=null,s&&s(),nn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Da(this)},r})();Ei(Ga.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Le,_prom:0,_ps:!1,_rts:1});var Un=(function(r){E0(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=di(n.sortChildren),Ze&&ur(n.parent||Ze,Or(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&F0(Or(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Oa(0,arguments,this),this},e.from=function(i,s,o){return Oa(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Oa(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Ua(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(i,s,Bi(this,o),1),this},e.call=function(i,s,o){return ur(this,an.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new an(i,o,Bi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,Ua(o).immediateRender=di(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,f){return a.startAt=o,Ua(a).immediateRender=di(a.immediateRender),this.staggerTo(i,s,a,l,c,h,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Ye(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,g,m,_,v,M,y,T,b,x;if(this!==Ze&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,y=this._start,M=this._ts,_=!M,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=Ye(h%m),h===l?(g=this._repeat,d=c):(T=Ye(h/m),g=~~T,g&&g===T&&(d=c,g--),d>c&&(d=c)),T=Eo(this._tTime,m),!a&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),b&&g&1&&(d=c-d,x=1),g!==T&&!this._lock){var S=b&&T&1,R=S===(b&&g&1);if(g<T&&(S=!S),a=S?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Ye(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&bi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=nv(this,Ye(a),Ye(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!T&&(bi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,o),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-Le);break}}u=p}else{u=this._last;for(var A=i<0?i:d;u;){if(p=u._prev,(u._act||A<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(A-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(A-u._start)*u._ts,s,o||An&&Zf(u)),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=A?-Le:Le);break}}u=p}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-Le)._zTime=d>=a?1:-1,this._ts))return this._start=y,Nc(this),this.render(i,s,o);this._onUpdate&&!s&&bi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&hs(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(bi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Br(s)||(s=Bi(this,s,i)),!(i instanceof Ga)){if(On(i))return i.forEach(function(a){return o.add(a,s)}),this;if(xn(i))return this.addLabel(i,s);if(nn(i))i=an.delayedCall(0,i);else return this}return this!==i?ur(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-zi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return xn(i)?this.removeLabel(i):nn(i)?this.killTweensOf(i):(i.parent===this&&Dc(this,i),i===this._recent&&(this._recent=this._last),Fs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ye(fi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Bi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=an.delayedCall(0,s||ka,o);return a.data="isPause",this._hasPause=1,ur(this,a,Bi(this,i))},e.removePause=function(i){var s=this._first;for(i=Bi(this,i);s;)s._start===i&&s.data==="isPause"&&hs(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)as!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=ki(i),l=this._first,c=Br(s),h;l;)l instanceof an?Jx(l._targets,a)&&(c?(!as||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Bi(o,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=an.to(o,Ei({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Le,onStart:function(){if(o.pause(),!u){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&wo(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ei({startAt:{time:Bi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),S0(this,Bi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),S0(this,Bi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Le)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Ye(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Fs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Fs(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=zi,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ur(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Ye(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;wo(o,o===Ze&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ze._ts&&(L0(Ze,Ac(i,Ze)),I0=fi.frame),fi.frame>=x0){x0+=pi.autoSleep||120;var s=Ze._first;if((!s||!s._ts)&&pi.autoSleep&&fi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||fi.sleep()}}},t})(Ga);Ei(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var vv=function(t,e,n,i,s,o,a){var l=new Kn(this._pt,t,e,0,1,ed,null,s),c=0,h=0,f,d,u,p,g,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Ro(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(Tf)||[];f=Tf.exec(i);)p=f[0],g=i.substring(c,f.index),u?u=(u+1)%5:g.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Hs(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=Tf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gf.test(i)||_)&&(l.e=0),this._pt=l,l},Kf=function(t,e,n,i,s,o,a,l,c,h){nn(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:nn(f)?c?t[e.indexOf("set")||!nn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=nn(f)?c?Tv:Q0:td,p;if(xn(i)&&(~i.indexOf("random(")&&(i=Ro(i)),i.charAt(1)==="="&&(p=Hs(d,i)+(Rn(d)||0),(p||p===0)&&(i=p))),!h||d!==i||Bf)return!isNaN(d*i)&&i!==""?(p=new Kn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?wv:j0,0,u),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&Lc(e,i),vv.call(this,t,e,d,i,u,l||pi.stringFilter,c))},yv=function(t,e,n,i,s){if(nn(t)&&(t=Fa(t,s,e,n,i)),!fr(t)||t.style&&t.nodeType||On(t)||A0(t))return xn(t)?Fa(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Fa(t[a],s,e,n,i);return o},Qf=function(t,e,n,i,s,o){var a,l,c,h;if(ui[t]&&(a=new ui[t]).init(s,a.rawVars?e[t]:yv(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Kn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==bo))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},as,Bf,jf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:m,M=t._overwrite==="auto"&&!zf,y=t.timeline,T=i.easeReverse||f,b,x,S,R,A,D,L,N,B,H,q,z,K;if(y&&(!d||!s)&&(s="none"),t._ease=Bs(s,Ba.ease),t._rEase=T&&(Bs(T)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||d&&!i.stagger){if(N=m[0]?cs(m[0]).harness:0,z=N&&i[N.prop],b=wc(i,Wf),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!u?g.render(-1,!0):g.revert(h&&p?Mc:Yx),g._lazy=0),o){if(hs(t._startAt=an.set(m,Ei({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&di(l),startAt:null,delay:0,onUpdate:c&&function(){return bi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(An||!a&&!u)&&t._startAt.revert(Mc),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!g){if(e&&(a=!1),S=Ei({overwrite:!1,data:"isFromStart",lazy:a&&!g&&di(l),immediateRender:a,stagger:0,parent:_},b),z&&(S[N.prop]=z),hs(t._startAt=an.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(An?t._startAt.revert(Mc):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Le,Le);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&di(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||qf(m)[x]._gsap,t._ptLookup[x]=H={},Df[L.id]&&ls.length&&Ec(),q=v===m?x:v.indexOf(A),N&&(B=new N).init(A,z||b,t,q,v)!==!1&&(t._pt=R=new Kn(t._pt,A,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(X){H[X]=R}),B.priority&&(D=1)),!N||z)for(S in b)ui[S]&&(B=Qf(S,b,t,q,A,v))?B.priority&&(D=1):H[S]=R=Kf.call(t,A,S,"get",b[S],q,v,0,i.stringFilter);t._op&&t._op[x]&&t.kill(A,t._op[x]),M&&t._pt&&(as=t,Ze.killTweensOf(A,H,t.globalTime(e)),K=!t.parent,as=0),t._pt&&l&&(Df[L.id]=1)}D&&id(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,d&&e<=0&&y.render(zi,!0,!0)},Mv=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Bf=1,t.vars[e]="+=0",jf(t,a),Bf=0,l?za(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=rn(n)+Rn(f.e)),f.b&&(f.b=h.s+Rn(f.b))},Sv=function(t,e){var n=t[0]?cs(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=To({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},bv=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(On(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Fa=function(t,e,n,i,s){return nn(t)?t.call(e,n,i,s):xn(t)&&~t.indexOf("random(")?Ro(t):t},Cc=Xf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",K0={};$n(Cc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return K0[r]=1});Cc=Cc.split(",");var an=(function(r){E0(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ua(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||Ze,v=(On(n)||A0(n)?Br(n[0]):"length"in i)?[n]:ki(n),M,y,T,b,x,S,R,A;if(a._targets=v.length?qf(v):za("GSAP target "+n+" not found. https://gsap.com",!pi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||d||yc(c)||yc(h)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(M=a.timeline=new Un({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),M.kill(),M.parent=M._dp=Or(a),M._start=0,d||yc(c)||yc(h)){if(b=v.length,R=d&&H0(d),fr(d))for(x in d)~Cc.indexOf(x)&&(A||(A={}),A[x]=d[x]);for(y=0;y<b;y++)T=wc(i,K0),T.stagger=0,D&&(T.easeReverse=D),A&&To(T,A),S=v[y],T.duration=+Fa(c,Or(a),y,S,v),T.delay=(+Fa(h,Or(a),y,S,v)||0)-a._delay,!d&&b===1&&T.delay&&(a._delay=h=T.delay,a._start+=h,T.delay=0),M.to(S,T,R?R(y,S,v):0),M._ease=Se.none;M.duration()?c=h=0:a.timeline=0}else if(p){Ua(Ei(M.vars.defaults,{ease:"none"})),M._ease=Bs(p.ease||i.ease||"none");var L=0,N,B,H;if(On(p))p.forEach(function(q){return M.to(v,q,">")}),M.duration();else{T={};for(x in p)x==="ease"||x==="easeEach"||bv(x,p[x],T,p.easeEach);for(x in T)for(N=T[x].sort(function(q,z){return q.t-z.t}),L=0,y=0;y<N.length;y++)B=N[y],H={ease:B.e,duration:(B.t-(y?N[y-1].t:0))/100*c},H[x]=B.v,M.to(v,H,L),L+=H.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return u===!0&&!zf&&(as=Or(a),Ze.killTweensOf(v),as=0),ur(_,Or(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===Ye(_._time)&&di(f)&&jx(Or(a))&&_.data!=="nested")&&(a._tTime=-Le,a.render(Math.max(0,-h)||0)),m&&F0(Or(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Le&&!h?l:i<Le?0:i,d,u,p,g,m,_,v,M;if(!c)ev(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,M=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,o);if(d=Ye(f%g),f===l?(p=this._repeat,d=c):(m=Ye(f/g),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),m=Eo(this._tTime,g),d===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Ye(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(B0(this,h?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var T=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!m&&(bi(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Nf(this,i,s,o),bi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&bi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Nf(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&hs(this,1),!s&&!(h&&!a)&&(f||a||_)&&(bi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ha||fi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||jf(this,c),h=this._ease(c/this._dur),Mv(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Uc(this,0),this.parent||U0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Da(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,as&&as.vars.overwrite!==!0)._first||Da(this),this.parent&&o!==this.timeline.totalDuration()&&wo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?ki(i):a,c=this._ptLookup,h=this._pt,f,d,u,p,g,m,_;if((!s||s==="all")&&Kx(a,l))return s==="all"&&(this._pt=0),Da(this);for(f=this._op=this._op||[],s!=="all"&&(xn(s)&&(g={},$n(s,function(v){return g[v]=1}),s=g),s=Sv(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],s==="all"?(f[_]=s,p=d,u={}):(u=f[_]=f[_]||{},p=s);for(g in p)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Dc(this,m,"_pt"),delete d[g]),u!=="all"&&(u[g]=1)}return this._initted&&!this._pt&&h&&Da(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Oa(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Oa(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ze.killTweensOf(i,s,o)},t})(Ga);Ei(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});$n("staggerTo,staggerFrom,staggerFromTo",function(r){an[r]=function(){var t=new Un,e=Uf.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var td=function(t,e,n){return t[e]=n},Q0=function(t,e,n){return t[e](n)},Tv=function(t,e,n,i){return t[e](i.fp,n)},Ev=function(t,e,n){return t.setAttribute(e,n)},Oc=function(t,e){return nn(t[e])?Q0:Ic(t[e])&&t.setAttribute?Ev:td},j0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},wv=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ed=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},nd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Av=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},Rv=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Dc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Cv=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},id=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Kn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||j0,this.d=l||this,this.set=c||td,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Cv,this.m=n,this.mt=s,this.tween=i},r})();$n(Xf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Wf[r]=1});Ti.TweenMax=Ti.TweenLite=an;Ti.TimelineLite=Ti.TimelineMax=Un;Ze=new Un({sortChildren:!1,defaults:Ba,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});pi.stringFilter=Jf;var zs=[],bc={},Pv=[],T0=0,Iv=0,Cf=function(t){return(bc[t]||Pv).map(function(e){return e()})},Va=function(){var t=Date.now(),e=[];t-T0>2&&(Cf("matchMediaInit"),zs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=hr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Cf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),T0=t,Cf("matchMedia"))},tm=(function(){function r(e,n){this.selector=n&&Of(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Iv++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){nn(n)&&(s=i,i=n,n=nn);var o=this,a=function(){var c=Xe,h=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Of(s)),Xe=o,f=i.apply(o,arguments),nn(f)&&o._r.push(f),Xe=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===nn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Xe;Xe=null,n(this),Xe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=zs.length;o--;)zs[o].id===this.id&&zs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Va):a.removeEventListener("change",Va)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),Lv=(function(){function r(e){this.contexts=[],this.scope=e,Xe&&Xe.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){fr(n)||(n={matches:n});var o=new tm(0,s||this.scope),a=o.conditions={},l,c,h;Xe&&!o.selector&&(o.selector=Xe.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=hr.matchMedia(n[c]),l&&(zs.indexOf(o)<0&&zs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Va):l.addEventListener("change",Va),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Pc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Y0(i)})},timeline:function(t){return new Un(t)},getTweensOf:function(t,e){return Ze.getTweensOf(t,e)},getProperty:function(t,e,n,i){xn(t)&&(t=ki(t)[0]);var s=cs(t||{}).get,o=n?N0:D0;return n==="native"&&(n=""),t&&(e?o((ui[e]&&ui[e].get||s)(t,e,n,i)):function(a,l,c){return o((ui[a]&&ui[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=ki(t),t.length>1){var i=t.map(function(h){return Fn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var o=ui[e],a=cs(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;bo._pt=0,f.init(t,n?h+n:h,bo,0,[t]),f.render(1,f),bo._pt&&nd(1,bo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Fn.to(t,Ei((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Ze.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Bs(t.ease,Ba.ease)),v0(Ba,t||{})},config:function(t){return v0(pi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ui[a]&&!Ti[a]&&za(e+" effect requires "+a+" plugin.")}),Ef[e]=function(a,l,c){return n(ki(a),Ei(l||{},s),c)},o&&(Un.prototype[e]=function(a,l,c){return this.add(Ef[e](a,fr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Se[t]=Bs(e)},parseEase:function(t,e){return arguments.length?Bs(t,e):Se},getById:function(t){return Ze.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Un(t),i,s;for(n.smoothChildTiming=di(t.smoothChildTiming),Ze.remove(n),n._dp=0,n._time=n._tTime=Ze._time,i=Ze._first;i;)s=i._next,(e||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&ur(n,i,i._start-i._delay),i=s;return ur(Ze,n,0),n},context:function(t,e){return t?new tm(t,e):Xe},matchMedia:function(t){return new Lv(t)},matchMediaRefresh:function(){return zs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Va()},addEventListener:function(t,e){var n=bc[t]||(bc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=bc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:cv,wrapYoyo:hv,distribute:H0,random:V0,snap:G0,normalize:lv,getUnit:Rn,clamp:rv,splitColor:Z0,toArray:ki,selector:Of,mapRange:X0,pipe:ov,unitize:av,interpolate:uv,shuffle:k0},install:C0,effects:Ef,ticker:fi,updateRoot:Un.updateRoot,plugins:ui,globalTimeline:Ze,core:{PropTween:Kn,globals:P0,Tween:an,Timeline:Un,Animation:Ga,getCache:cs,_removeLinkedListItem:Dc,reverting:function(){return An},context:function(t){return t&&Xe&&(Xe.data.push(t),t._ctx=Xe),Xe},suppressOverwrites:function(t){return zf=t}}};$n("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Pc[r]=an[r]});fi.add(Un.updateRoot);bo=Pc.to({},{duration:0});var Dv=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Nv=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Dv(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Pf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(xn(s)&&(l={},$n(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Nv(a,s)}}}},Fn=Pc.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Pf("roundProps",Ff),Pf("modifiers"),Pf("snap",G0))||Pc;an.version=Un.version=Fn.version="3.15.1";R0=1;kf()&&Ao();var Uv=Se.Power0,Ov=Se.Power1,Fv=Se.Power2,Bv=Se.Power3,zv=Se.Power4,kv=Se.Linear,Hv=Se.Quad,Gv=Se.Cubic,Vv=Se.Quart,Wv=Se.Quint,Xv=Se.Strong,qv=Se.Elastic,Yv=Se.Back,Zv=Se.SteppedEase,Jv=Se.Bounce,$v=Se.Sine,Kv=Se.Expo,Qv=Se.Circ;var em,fs,Po,cd,qs,jv,nm,hd,ty=function(){return typeof window<"u"},kr={},Xs=180/Math.PI,Io=Math.PI/180,Co=Math.atan2,im=1e8,ud=/([A-Z])/g,ey=/(left|right|width|margin|padding|x)/i,ny=/[\s,\(]\S/,dr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},sd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},iy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ry=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},sy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},oy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},um=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},fm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},ay=function(t,e,n){return t.style[e]=n},ly=function(t,e,n){return t.style.setProperty(e,n)},cy=function(t,e,n){return t._gsap[e]=n},hy=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},uy=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},fy=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Je="transform",mi=Je+"Origin",dy=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in kr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=dr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=zr(i,a)}):this.tfm[t]=o.x?o[t]:zr(i,t),t===mi&&(this.tfm.zOrigin=o.zOrigin);else return dr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Je)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(mi,e,"")),t=Je}(s||e)&&this.props.push(t,e,s[t])},dm=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},py=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(ud,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=hd(),(!s||!s.isStart)&&!n[Je]&&(dm(n),i.zOrigin&&n[mi]&&(n[mi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},pm=function(t,e){var n={target:t,props:[],revert:py,save:dy};return t._gsap||Fn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},mm,od=function(t,e){var n=fs.createElementNS?fs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):fs.createElement(t);return n&&n.style?n:fs.createElement(t)},wi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ud,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Lo(e)||e,1)||""},rm="O,Moz,ms,Ms,Webkit".split(","),Lo=function(t,e,n){var i=e||qs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(rm[o]+t in s););return o<0?null:(o===3?"ms":o>=0?rm[o]:"")+t},ad=function(){ty()&&window.document&&(em=window,fs=em.document,Po=fs.documentElement,qs=od("div")||{style:{}},jv=od("div"),Je=Lo(Je),mi=Je+"Origin",qs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",mm=!!Lo("perspective"),hd=Fn.core.reverting,cd=1)},sm=function(t){var e=t.ownerSVGElement,n=od("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Po.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Po.removeChild(n),s},om=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},gm=function(t){var e,n;try{e=t.getBBox()}catch{e=sm(t),n=1}return e&&(e.width||e.height)||n||(e=sm(t)),e&&!e.width&&!e.x&&!e.y?{x:+om(t,["x","cx","x1"])||0,y:+om(t,["y","cy","y1"])||0,width:0,height:0}:e},_m=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&gm(t))},ps=function(t,e){if(e){var n=t.style,i;e in kr&&e!==mi&&(e=Je),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ud,"-$1").toLowerCase())):n.removeAttribute(e)}},ds=function(t,e,n,i,s,o){var a=new Kn(t._pt,e,n,0,1,o?fm:um);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},am={deg:1,rad:1,turn:1},my={grid:1,flex:1},ms=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=qs.style,l=ey.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,g,m,_;if(i===o||!s||am[i]||am[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),_=t.getCTM&&_m(t),(u||o==="%")&&(kr[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],rn(u?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(d?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===fs||!g.appendChild)&&(g=fs.body),m=g._gsap,m&&u&&m.width&&l&&m.time===fi.time&&!m.uncache)return rn(s/m.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,p=t[h],v?t.style[e]=v:ps(t,e)}else(u||o==="%")&&!my[wi(g,"display")]&&(a.position=wi(t,"position")),g===t&&(a.position="static"),g.appendChild(qs),p=qs[h],g.removeChild(qs),a.position="absolute";return l&&u&&(m=cs(g),m.time=fi.time,m.width=g[h]),rn(d?p*s/f:p&&s?f/p*s:0)},zr=function(t,e,n,i){var s;return cd||ad(),e in dr&&e!=="transform"&&(e=dr[e],~e.indexOf(",")&&(e=e.split(",")[0])),kr[e]&&e!=="transform"?(s=Ya(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Bc(wi(t,mi))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Fc[e]&&Fc[e](t,e,n)||wi(t,e)||Yf(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ms(t,e,s,n)+n:s},gy=function(t,e,n,i){if(!n||n==="none"){var s=Lo(e,t,1),o=s&&wi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=wi(t,"borderTopColor"))}var a=new Kn(this._pt,t.style,e,0,1,ed),l=0,c=0,h,f,d,u,p,g,m,_,v,M,y,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=wi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=wi(t,e)||i,g?t.style[e]=g:ps(t,e)),h=[n,i],Jf(h),n=h[0],i=h[1],d=n.match(ks)||[],T=i.match(ks)||[],T.length){for(;f=ks.exec(i);)m=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=d[c++]||"")&&(u=parseFloat(g)||0,y=g.substr((u+"").length),m.charAt(1)==="="&&(m=Hs(u,m)+y),_=parseFloat(m),M=m.substr((_+"").length),l=ks.lastIndex-M.length,M||(M=M||pi.units[e]||y,l===i.length&&(i+=M,a.e+=M)),y!==M&&(u=ms(t,e,g,M)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:u,c:_-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?fm:um;return Gf.test(i)&&(a.e=0),this._pt=a,a},lm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},_y=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=lm[n]||n,e[1]=lm[i]||i,e.join(" ")},xy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],kr[a]&&(l=1,a=a==="transformOrigin"?mi:Je),ps(n,a);l&&(ps(n,Je),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ya(n,1),o.uncache=1,dm(i)))}},Fc={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Kn(t._pt,e,n,0,0,xy);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},qa=[1,0,0,1,0,0],xm={},vm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},cm=function(t){var e=wi(t,Je);return vm(e)?qa:e.substr(7).match(Hf).map(rn)},fd=function(t,e){var n=t._gsap||cs(t),i=t.style,s=cm(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?qa:s):(s===qa&&!t.offsetParent&&t!==Po&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Po.appendChild(t)),s=cm(t),l?i.display=l:ps(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Po.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ld=function(t,e,n,i,s,o){var a=t._gsap,l=s||fd(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],M=e.split(" "),y=parseFloat(M[0])||0,T=parseFloat(M[1])||0,b,x,S,R;n?l!==qa&&(x=u*m-p*g)&&(S=y*(m/x)+T*(-g/x)+(g*v-m*_)/x,R=y*(-p/x)+T*(u/x)-(u*v-p*_)/x,y=S,T=R):(b=gm(t),y=b.x+(~M[0].indexOf("%")?y/100*b.width:y),T=b.y+(~(M[1]||M[0]).indexOf("%")?T/100*b.height:T)),i||i!==!1&&a.smooth?(_=y-c,v=T-h,a.xOffset=f+(_*u+v*g)-_,a.yOffset=d+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=T,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[mi]="0px 0px",o&&(ds(o,a,"xOrigin",c,y),ds(o,a,"yOrigin",h,T),ds(o,a,"xOffset",f,a.xOffset),ds(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+T)},Ya=function(t,e){var n=t._gsap||new $f(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=wi(t,mi)||"0",h,f,d,u,p,g,m,_,v,M,y,T,b,x,S,R,A,D,L,N,B,H,q,z,K,X,P,ht,bt,Vt,Z,_t;return h=f=d=g=m=_=v=M=y=0,u=p=1,n.svg=!!(t.getCTM&&_m(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Je]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Je]!=="none"?l[Je]:"")),i.scale=i.rotate=i.translate="none"),x=fd(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),ld(t,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,b=n.yOrigin||0,x!==qa&&(D=x[0],L=x[1],N=x[2],B=x[3],h=H=x[4],f=q=x[5],x.length===6?(u=Math.sqrt(D*D+L*L),p=Math.sqrt(B*B+N*N),g=D||L?Co(L,D)*Xs:0,v=N||B?Co(N,B)*Xs+g:0,v&&(p*=Math.abs(Math.cos(v*Io))),n.svg&&(h-=T-(T*D+b*N),f-=b-(T*L+b*B))):(_t=x[6],Vt=x[7],P=x[8],ht=x[9],bt=x[10],Z=x[11],h=x[12],f=x[13],d=x[14],S=Co(_t,bt),m=S*Xs,S&&(R=Math.cos(-S),A=Math.sin(-S),z=H*R+P*A,K=q*R+ht*A,X=_t*R+bt*A,P=H*-A+P*R,ht=q*-A+ht*R,bt=_t*-A+bt*R,Z=Vt*-A+Z*R,H=z,q=K,_t=X),S=Co(-N,bt),_=S*Xs,S&&(R=Math.cos(-S),A=Math.sin(-S),z=D*R-P*A,K=L*R-ht*A,X=N*R-bt*A,Z=B*A+Z*R,D=z,L=K,N=X),S=Co(L,D),g=S*Xs,S&&(R=Math.cos(S),A=Math.sin(S),z=D*R+L*A,K=H*R+q*A,L=L*R-D*A,q=q*R-H*A,D=z,H=K),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),u=rn(Math.sqrt(D*D+L*L+N*N)),p=rn(Math.sqrt(q*q+_t*_t)),S=Co(H,q),v=Math.abs(S)>2e-4?S*Xs:0,y=Z?1/(Z<0?-Z:Z):0),n.svg&&(z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!vm(wi(t,Je)),z&&t.setAttribute("transform",z))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(u*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=rn(u),n.scaleY=rn(p),n.rotation=rn(g)+a,n.rotationX=rn(m)+a,n.rotationY=rn(_)+a,n.skewX=v+a,n.skewY=M+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[mi]=Bc(c)),n.xOffset=n.yOffset=0,n.force3D=pi.force3D,n.renderTransform=n.svg?yy:mm?ym:vy,n.uncache=0,n},Bc=function(t){return(t=t.split(" "))[0]+" "+t[1]},rd=function(t,e,n){var i=Rn(e);return rn(parseFloat(e)+parseFloat(ms(t,"x",n+"px",i)))+i},vy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,ym(t,e)},Vs="0deg",Xa="0px",Ws=") ",ym=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,M=n.zOrigin,y="",T=_==="auto"&&t&&t!==1||_===!0;if(M&&(f!==Vs||h!==Vs)){var b=parseFloat(h)*Io,x=Math.sin(b),S=Math.cos(b),R;b=parseFloat(f)*Io,R=Math.cos(b),o=rd(v,o,x*R*-M),a=rd(v,a,-Math.sin(b)*-M),l=rd(v,l,S*R*-M+M)}m!==Xa&&(y+="perspective("+m+Ws),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(T||o!==Xa||a!==Xa||l!==Xa)&&(y+=l!==Xa||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ws),c!==Vs&&(y+="rotate("+c+Ws),h!==Vs&&(y+="rotateY("+h+Ws),f!==Vs&&(y+="rotateX("+f+Ws),(d!==Vs||u!==Vs)&&(y+="skew("+d+", "+u+Ws),(p!==1||g!==1)&&(y+="scale("+p+", "+g+Ws),v.style[Je]=y||"translate(0, 0)"},yy=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,M=parseFloat(o),y=parseFloat(a),T,b,x,S,R;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Io,c*=Io,T=Math.cos(l)*f,b=Math.sin(l)*f,x=Math.sin(l-c)*-d,S=Math.cos(l-c)*d,c&&(h*=Io,R=Math.tan(c-h),R=Math.sqrt(1+R*R),x*=R,S*=R,h&&(R=Math.tan(h),R=Math.sqrt(1+R*R),T*=R,b*=R)),T=rn(T),b=rn(b),x=rn(x),S=rn(S)):(T=f,S=d,b=x=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=ms(u,"x",o,"px"),y=ms(u,"y",a,"px")),(p||g||m||_)&&(M=rn(M+p-(p*T+g*x)+m),y=rn(y+g-(p*b+g*S)+_)),(i||s)&&(R=u.getBBox(),M=rn(M+i/100*R.width),y=rn(y+s/100*R.height)),R="matrix("+T+","+b+","+x+","+S+","+M+","+y+")",u.setAttribute("transform",R),v&&(u.style[Je]=R)},My=function(t,e,n,i,s){var o=360,a=xn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Xs:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*im)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*im)%o-~~(c/o)*o)),t._pt=d=new Kn(t._pt,e,n,i,c,iy),d.e=h,d.u="deg",t._props.push(n),d},hm=function(t,e){for(var n in e)t[n]=e[n];return t},Sy=function(t,e,n){var i=hm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Je]=e,a=Ya(n,1),ps(n,Je),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Je],o[Je]=e,a=Ya(n,1),o[Je]=c);for(l in kr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(u=Rn(c),p=Rn(h),f=u!==p?ms(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new Kn(t._pt,a,l,f,d-f,sd),t._pt.u=p||0,t._props.push(l));hm(a,i)};$n("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Fc[t>1?"border"+r:r]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(p){return zr(a,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(p,g){return u[p]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,u,f)}});var dd={name:"css",register:ad,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,p,g,m,_,v,M,y,T,b,x,S,R;cd||ad(),this.styles=this.styles||pm(t),S=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(ui[g]&&Qf(g,e,n,i,t,s)))){if(u=typeof h,p=Fc[g],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Ro(h)),p)p(this,t,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Fr.lastIndex=0,Fr.test(c)||(m=Rn(c),_=Rn(h),_?m!==_&&(c=ms(t,g,c,_)+_):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,g),o.push(g),S.push(g,0,a[g]);else if(u!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],xn(c)&&~c.indexOf("random(")&&(c=Ro(c)),Rn(c+"")||c==="auto"||(c+=pi.units[g]||Rn(zr(t,g))||""),(c+"").charAt(1)==="="&&(c=zr(t,g))):c=zr(t,g),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),g in dr&&(g==="autoAlpha"&&(d===1&&zr(t,"visibility")==="hidden"&&f&&(d=0),S.push("visibility",0,a.visibility),ds(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=dr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),M=g in kr,M){if(this.styles.save(g),R=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=wi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=wi(t,"perspective"),A?t.style.perspective=A:ps(t,"perspective")}f=parseFloat(h)}if(y||(T=t._gsap,T.renderTransform&&!e.parseTransform||Ya(t,e.parseTransform),b=e.smoothOrigin!==!1&&T.smooth,y=this._pt=new Kn(this._pt,a,Je,0,1,T.renderTransform,T,0,-1),y.dep=1),g==="scale")this._pt=new Kn(this._pt,T,"scaleY",T.scaleY,(v?Hs(T.scaleY,v+f):f)-T.scaleY||0,sd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(mi,0,a[mi]),h=_y(h),T.svg?ld(t,h,0,b,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&ds(this,T,"zOrigin",T.zOrigin,_),ds(this,a,g,Bc(c),Bc(h)));continue}else if(g==="svgOrigin"){ld(t,h,1,b,0,this);continue}else if(g in xm){My(this,T,g,d,v?Hs(d,v+h):h);continue}else if(g==="smoothOrigin"){ds(this,T,"smooth",T.smooth,h);continue}else if(g==="force3D"){T[g]=h;continue}else if(g==="transform"){Sy(this,h,t);continue}}else g in a||(g=Lo(g)||g);if(M||(f||f===0)&&(d||d===0)&&!ny.test(h)&&g in a)m=(c+"").substr((d+"").length),f||(f=0),_=Rn(h)||(g in pi.units?pi.units[g]:m),m!==_&&(d=ms(t,g,c,_)),this._pt=new Kn(this._pt,M?T:a,g,d,(v?Hs(d,v+f):f)-d,!M&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?oy:sd),this._pt.u=_||0,M&&R!==h?(this._pt.b=c,this._pt.e=R,this._pt.r=sy):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=ry);else if(g in a)gy.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,s);else if(g!=="parseTransform"){Lc(g,h);continue}M||(g in a?S.push(g,0,a[g]):typeof t[g]=="function"?S.push(g,2,t[g]()):S.push(g,1,c||t[g])),o.push(g)}}x&&id(this)},render:function(t,e){if(e.tween._time||!hd())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:zr,aliases:dr,getSetter:function(t,e,n){var i=dr[e];return i&&i.indexOf(",")<0&&(e=i),e in kr&&e!==mi&&(t._gsap.x||zr(t,"x"))?n&&nm===n?e==="scale"?hy:cy:(nm=n||{})&&(e==="scale"?uy:fy):t.style&&!Ic(t.style[e])?ay:~e.indexOf("-")?ly:Oc(t,e)},core:{_removeProperty:ps,_getMatrix:fd}};Fn.utils.checkPrefix=Lo;Fn.core.getStyleSaver=pm;(function(r,t,e,n){var i=$n(r+","+t+","+e,function(s){kr[s]=1});$n(t,function(s){pi.units[s]="deg",xm[s]=1}),dr[i[13]]=r+","+t,$n(n,function(s){var o=s.split(":");dr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");$n("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){pi.units[r]="px"});Fn.registerPlugin(dd);var Hr=Fn.registerPlugin(dd)||Fn,bw=Hr.core.Tween;function Mm(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function by(r,t,e){return t&&Mm(r.prototype,t),e&&Mm(r,e),r}var Cn,Hc,Ty,gi,gs,_s,No,bm,Ys,Uo,Tm,Gr,Ki,Em,wm=function(){return Cn||typeof window<"u"&&(Cn=window.gsap)&&Cn.registerPlugin&&Cn},Am=1,Do=[],le=[],Qi=[],Ja=Date.now,pd=function(t,e){return e},Ey=function(){var t=Uo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,le),i.push.apply(i,Qi),le=n,Qi=i,pd=function(o,a){return e[o](a)}},Wr=function(t,e){return~Qi.indexOf(t)&&Qi[Qi.indexOf(t)+1][e]},$a=function(t){return!!~Tm.indexOf(t)},jn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Qn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},zc="scrollLeft",kc="scrollTop",md=function(){return Gr&&Gr.isPressed||le.cache++},Gc=function(t,e){var n=function i(s){if(s||s===0){Am&&gi.history.scrollRestoration!=="manual"&&(gi.history.scrollRestoration="manual");var o=Gr&&Gr.isPressed;s=i.v=Math.round(s)||(Gr&&Gr.iOS?1:0),t(s),i.cacheID=le.cache,o&&pd("ss",s)}else(e||le.cache!==i.cacheID||pd("ref"))&&(i.cacheID=le.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Bn={s:zc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Gc(function(r){return arguments.length?gi.scrollTo(r,un.sc()):gi.pageXOffset||gs[zc]||_s[zc]||No[zc]||0})},un={s:kc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Bn,sc:Gc(function(r){return arguments.length?gi.scrollTo(Bn.sc(),r):gi.pageYOffset||gs[kc]||_s[kc]||No[kc]||0})},ti=function(t,e){return(e&&e._ctx&&e._ctx.selector||Cn.utils.toArray)(t)[0]||(typeof t=="string"&&Cn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},wy=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Vr=function(t,e){var n=e.s,i=e.sc;$a(t)&&(t=gs.scrollingElement||_s);var s=le.indexOf(t),o=i===un.sc?1:2;!~s&&(s=le.push(t)-1),le[s+o]||jn(t,"scroll",md);var a=le[s+o],l=a||(le[s+o]=Gc(Wr(t,n),!0)||($a(t)?i:Gc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Cn.getProperty(t,"scrollBehavior")==="smooth"),l},Vc=function(t,e,n){var i=t,s=t,o=Ja(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,g){var m=Ja();g||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(p){var g=a,m=s,_=Ja();return(p||p===0)&&p!==i&&h(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:h,reset:f,getVelocity:d}},Za=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Sm=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Rm=function(){Uo=Cn.core.globals().ScrollTrigger,Uo&&Uo.core&&Ey()},Cm=function(t){return Cn=t||wm(),!Hc&&Cn&&typeof document<"u"&&document.body&&(gi=window,gs=document,_s=gs.documentElement,No=gs.body,Tm=[gi,gs,_s,No],Ty=Cn.utils.clamp,Em=Cn.core.context||function(){},Ys="onpointerenter"in No?"pointer":"mouse",bm=sn.isTouch=gi.matchMedia&&gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ki=sn.eventTypes=("ontouchstart"in _s?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in _s?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Am=0},500),Hc=1),Uo||Rm(),Hc};Bn.op=un;le.cache=0;var sn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Hc||Cm(Cn)||console.warn("Please gsap.registerPlugin(Observer)"),Uo||Rm();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,M=n.onPress,y=n.onRelease,T=n.onRight,b=n.onLeft,x=n.onUp,S=n.onDown,R=n.onChangeX,A=n.onChangeY,D=n.onChange,L=n.onToggleX,N=n.onToggleY,B=n.onHover,H=n.onHoverEnd,q=n.onMove,z=n.ignoreCheck,K=n.isNormalizer,X=n.onGestureStart,P=n.onGestureEnd,ht=n.onWheel,bt=n.onEnable,Vt=n.onDisable,Z=n.onClick,_t=n.scrollSpeed,wt=n.capture,Ct=n.allowClicks,yt=n.lockAxis,Dt=n.onLockAxis;this.target=a=ti(a)||_s,this.vars=n,u&&(u=Cn.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,_t=_t||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(gi.getComputedStyle(No).lineHeight)||22);var be,Nt,Wt,Ut,tt,mt,ft,k=this,vt=0,Xt=0,Ot=n.passive||!h&&n.passive!==!1,kt=Vr(a,Bn),ie=Vr(a,un),ae=kt(),O=ie(),ue=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ki[0]==="pointerdown",ee=$a(a),Kt=a.ownerDocument||gs,gt=[0,0,0],Me=[0,0,0],Ht=0,Yt=function(){return Ht=Ja()},C=function(pt,nt){return(k.event=pt)&&u&&wy(pt.target,u)||nt&&ue&&pt.pointerType!=="touch"||z&&z(pt,nt)},E=function(){k._vx.reset(),k._vy.reset(),Nt.pause(),f&&f(k)},G=function(){var pt=k.deltaX=Sm(gt),nt=k.deltaY=Sm(Me),ot=Math.abs(pt)>=i,ut=Math.abs(nt)>=i;D&&(ot||ut)&&D(k,pt,nt,gt,Me),ot&&(T&&k.deltaX>0&&T(k),b&&k.deltaX<0&&b(k),R&&R(k),L&&k.deltaX<0!=vt<0&&L(k),vt=k.deltaX,gt[0]=gt[1]=gt[2]=0),ut&&(S&&k.deltaY>0&&S(k),x&&k.deltaY<0&&x(k),A&&A(k),N&&k.deltaY<0!=Xt<0&&N(k),Xt=k.deltaY,Me[0]=Me[1]=Me[2]=0),(Ut||Wt)&&(q&&q(k),Wt&&(m&&Wt===1&&m(k),v&&v(k),Wt=0),Ut=!1),mt&&!(mt=!1)&&Dt&&Dt(k),tt&&(ht(k),tt=!1),be=0},at=function(pt,nt,ot){gt[ot]+=pt,Me[ot]+=nt,k._vx.update(pt),k._vy.update(nt),c?be||(be=requestAnimationFrame(G)):G()},rt=function(pt,nt){yt&&!ft&&(k.axis=ft=Math.abs(pt)>Math.abs(nt)?"x":"y",mt=!0),ft!=="y"&&(gt[2]+=pt,k._vx.update(pt,!0)),ft!=="x"&&(Me[2]+=nt,k._vy.update(nt,!0)),c?be||(be=requestAnimationFrame(G)):G()},Mt=function(pt){if(!C(pt,1)){pt=Za(pt,h);var nt=pt.clientX,ot=pt.clientY,ut=nt-k.x,it=ot-k.y,Et=k.isDragging;k.x=nt,k.y=ot,(Et||(ut||it)&&(Math.abs(k.startX-nt)>=s||Math.abs(k.startY-ot)>=s))&&(Wt||(Wt=Et?2:1),Et||(k.isDragging=!0),rt(ut,it))}},St=k.onPress=function(st){C(st,1)||st&&st.button||(k.axis=ft=null,Nt.pause(),k.isPressed=!0,st=Za(st),vt=Xt=0,k.startX=k.x=st.clientX,k.startY=k.y=st.clientY,k._vx.reset(),k._vy.reset(),jn(K?a:Kt,Ki[1],Mt,Ot,!0),k.deltaX=k.deltaY=0,M&&M(k))},W=k.onRelease=function(st){if(!C(st,1)){Qn(K?a:Kt,Ki[1],Mt,!0);var pt=!isNaN(k.y-k.startY),nt=k.isDragging,ot=nt&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),ut=Za(st);!ot&&pt&&(k._vx.reset(),k._vy.reset(),h&&Ct&&Cn.delayedCall(.08,function(){if(Ja()-Ht>300&&!st.defaultPrevented){if(st.target.click)st.target.click();else if(Kt.createEvent){var it=Kt.createEvent("MouseEvents");it.initMouseEvent("click",!0,!0,gi,1,ut.screenX,ut.screenY,ut.clientX,ut.clientY,!1,!1,!1,!1,0,null),st.target.dispatchEvent(it)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,f&&nt&&!K&&Nt.restart(!0),Wt&&G(),_&&nt&&_(k),y&&y(k,ot)}},et=function(pt){return pt.touches&&pt.touches.length>1&&(k.isGesturing=!0)&&X(pt,k.isDragging)},xt=function(){return(k.isGesturing=!1)||P(k)},Pt=function(pt){if(!C(pt)){var nt=kt(),ot=ie();at((nt-ae)*_t,(ot-O)*_t,1),ae=nt,O=ot,f&&Nt.restart(!0)}},I=function(pt){if(!C(pt)){pt=Za(pt,h),ht&&(tt=!0);var nt=(pt.deltaMode===1?l:pt.deltaMode===2?gi.innerHeight:1)*p;at(pt.deltaX*nt,pt.deltaY*nt,0),f&&!K&&Nt.restart(!0)}},j=function(pt){if(!C(pt)){var nt=pt.clientX,ot=pt.clientY,ut=nt-k.x,it=ot-k.y;k.x=nt,k.y=ot,Ut=!0,f&&Nt.restart(!0),(ut||it)&&rt(ut,it)}},lt=function(pt){k.event=pt,B(k)},dt=function(pt){k.event=pt,H(k)},Tt=function(pt){return C(pt)||Za(pt,h)&&Z(k)};Nt=k._dc=Cn.delayedCall(d||.25,E).pause(),k.deltaX=k.deltaY=0,k._vx=Vc(0,50,!0),k._vy=Vc(0,50,!0),k.scrollX=kt,k.scrollY=ie,k.isDragging=k.isGesturing=k.isPressed=!1,Em(this),k.enable=function(st){return k.isEnabled||(jn(ee?Kt:a,"scroll",md),o.indexOf("scroll")>=0&&jn(ee?Kt:a,"scroll",Pt,Ot,wt),o.indexOf("wheel")>=0&&jn(a,"wheel",I,Ot,wt),(o.indexOf("touch")>=0&&bm||o.indexOf("pointer")>=0)&&(jn(a,Ki[0],St,Ot,wt),jn(Kt,Ki[2],W),jn(Kt,Ki[3],W),Ct&&jn(a,"click",Yt,!0,!0),Z&&jn(a,"click",Tt),X&&jn(Kt,"gesturestart",et),P&&jn(Kt,"gestureend",xt),B&&jn(a,Ys+"enter",lt),H&&jn(a,Ys+"leave",dt),q&&jn(a,Ys+"move",j)),k.isEnabled=!0,k.isDragging=k.isGesturing=k.isPressed=Ut=Wt=!1,k._vx.reset(),k._vy.reset(),ae=kt(),O=ie(),st&&st.type&&St(st),bt&&bt(k)),k},k.disable=function(){k.isEnabled&&(Do.filter(function(st){return st!==k&&$a(st.target)}).length||Qn(ee?Kt:a,"scroll",md),k.isPressed&&(k._vx.reset(),k._vy.reset(),Qn(K?a:Kt,Ki[1],Mt,!0)),Qn(ee?Kt:a,"scroll",Pt,wt),Qn(a,"wheel",I,wt),Qn(a,Ki[0],St,wt),Qn(Kt,Ki[2],W),Qn(Kt,Ki[3],W),Qn(a,"click",Yt,!0),Qn(a,"click",Tt),Qn(Kt,"gesturestart",et),Qn(Kt,"gestureend",xt),Qn(a,Ys+"enter",lt),Qn(a,Ys+"leave",dt),Qn(a,Ys+"move",j),k.isEnabled=k.isPressed=k.isDragging=!1,Vt&&Vt(k))},k.kill=k.revert=function(){k.disable();var st=Do.indexOf(k);st>=0&&Do.splice(st,1),Gr===k&&(Gr=0)},Do.push(k),K&&$a(a)&&(Gr=k),k.enable(g)},by(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();sn.version="3.15.1";sn.create=function(r){return new sn(r)};sn.register=Cm;sn.getAll=function(){return Do.slice()};sn.getById=function(r){return Do.filter(function(t){return t.vars.id===r})[0]};wm()&&Cn.registerPlugin(sn);var Ft,zo,pe,Pe,Ci,Re,Cd,sh,cl,il,Qa,Wc,zn,lh,Sd,ni,Pm,Im,ko,Ym,gd,Zm,ei,bd,Jm,$m,xs,Td,Pd,Ho,Id,vs,Ed,_d,Xc=1,kn=Date.now,xd=kn(),Vi=0,ja=0,Lm=function(t,e,n){var i=Ri(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Dm=function(t,e){return e&&(!Ri(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Ay=function r(){return ja&&requestAnimationFrame(r)},Nm=function(){return lh=1},Um=function(){return lh=0},pr=function(t){return t},tl=function(t){return Math.round(t*1e5)/1e5||0},Km=function(){return typeof window<"u"},Qm=function(){return Ft||Km()&&(Ft=window.gsap)&&Ft.registerPlugin&&Ft},js=function(t){return!!~Cd.indexOf(t)},jm=function(t){return(t==="Height"?Id:pe["inner"+t])||Ci["client"+t]||Re["client"+t]},tg=function(t){return Wr(t,"getBoundingClientRect")||(js(t)?function(){return rh.width=pe.innerWidth,rh.height=Id,rh}:function(){return Xr(t)})},Ry=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Wr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?jm(s):t["client"+s])||0}},Cy=function(t,e){return!e||~Qi.indexOf(t)?tg(t):function(){return rh}},mr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Wr(t,n))?o()-tg(t)()[s]:js(t)?(Ci[n]||Re[n])-jm(i):t[n]-t["offset"+i])},qc=function(t,e){for(var n=0;n<ko.length;n+=3)(!e||~e.indexOf(ko[n+1]))&&t(ko[n],ko[n+1],ko[n+2])},Ri=function(t){return typeof t=="string"},Hn=function(t){return typeof t=="function"},el=function(t){return typeof t=="number"},Zs=function(t){return typeof t=="object"},Ka=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Oo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Fo=Math.abs,eg="left",ng="top",Ld="right",Dd="bottom",$s="width",Ks="height",rl="Right",sl="Left",ol="Top",al="Bottom",fn="padding",Hi="margin",Vo="Width",Nd="Height",vn="px",Gi=function(t){return pe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Py=function(t){var e=Gi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Om=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Xr=function(t,e){var n=e&&Gi(t)[Sd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ft.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},oh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},ig=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Iy=function(t){return function(e){return Ft.utils.snap(ig(t),e)}},Ud=function(t){var e=Ft.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Ly=function(t){return function(e,n){return Ud(ig(t))(e,n.direction)}},Yc=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},En=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Tn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Zc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Fm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Jc={toggleActions:"play",anticipatePin:0},ah={top:0,left:0,center:.5,bottom:1,right:1},th=function(t,e){if(Ri(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in ah?ah[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},$c=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,p=Pe.createElement("div"),g=js(n)||Wr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,_=g?Re:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,M=v?c:h,y="border-color:"+M+";font-size:"+f+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(i===un?Ld:Dd)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=y,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],eh(p,0,i,v),p},eh=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Vo]=1,s["border"+a+Vo]=0,s[n.p]=e+"px",Ft.set(t,s)},de=[],wd={},hl,Bm=function(){return kn()-Vi>34&&(hl||(hl=requestAnimationFrame(qr)))},Bo=function(){(!ei||!ei.isPressed||ei.startX>Re.clientWidth)&&(le.cache++,ei?hl||(hl=requestAnimationFrame(qr)):qr(),Vi||eo("scrollStart"),Vi=kn())},vd=function(){$m=pe.innerWidth,Jm=pe.innerHeight},nl=function(t){le.cache++,(t===!0||!zn&&!Zm&&!Pe.fullscreenElement&&!Pe.webkitFullscreenElement&&(!bd||$m!==pe.innerWidth||Math.abs(pe.innerHeight-Jm)>pe.innerHeight*.25))&&sh.restart(!0)},to={},Dy=[],rg=function r(){return Tn(oe,"scrollEnd",r)||Js(!0)},eo=function(t){return to[t]&&to[t].map(function(e){return e()})||Dy},Ai=[],sg=function(t){for(var e=0;e<Ai.length;e+=5)(!t||Ai[e+4]&&Ai[e+4].query===t)&&(Ai[e].style.cssText=Ai[e+1],Ai[e].getBBox&&Ai[e].setAttribute("transform",Ai[e+2]||""),Ai[e+3].uncache=1)},og=function(){le.cache++,le.forEach(function(t){return Hn(t)&&(t.rec=t())})},Od=function(t,e){var n;for(ni=0;ni<de.length;ni++)n=de[ni],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));vs=!0,e&&sg(e),e||eo("revert")},ag=function(t,e){le.cache++,(e||!ii)&&le.forEach(function(n){return Hn(n)&&n.cacheID++&&(n.rec=0)}),Ri(t)&&(Pd=t,pe.history.scrollRestoration!==t&&(pe.history.scrollRestoration=t))},ii,Qs=0,zm,Ny=function(){if(zm!==Qs){var t=zm=Qs;requestAnimationFrame(function(){return t===Qs&&Js(!0)})}},lg=function(){Re.appendChild(Ho),Id=!ei&&Ho.offsetHeight||pe.innerHeight,Re.removeChild(Ho)},km=function(t){return cl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Js=function(t,e){if(Ci=Pe.documentElement,Re=Pe.body,Cd=[pe,Pe,Ci,Re],Vi&&!t&&!vs){En(oe,"scrollEnd",rg);return}lg(),ii=oe.isRefreshing=!0,vs||og();var n=eo("refreshInit");Ym&&oe.sort(),e||Od(),le.forEach(function(i){Hn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),de.slice(0).forEach(function(i){return i.refresh()}),vs=!1,de.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Ed=1,km(!0),de.forEach(function(i){var s=mr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),km(!1),Ed=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),le.forEach(function(i){Hn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ag(Pd,1),sh.pause(),Qs++,ii=2,qr(2),de.forEach(function(i){return Hn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ii=oe.isRefreshing=!1,eo("refresh")},Ad=0,nh=1,ll,qr=function(t){if(t===2||!ii&&!vs){oe.isUpdating=!0,ll&&ll.update(0);var e=de.length,n=kn(),i=n-xd>=50,s=e&&de[0].scroll();if(nh=Ad>s?-1:1,ii||(Ad=s),i&&(Vi&&!lh&&n-Vi>200&&(Vi=0,eo("scrollEnd")),Qa=xd,xd=n),nh<0){for(ni=e;ni-- >0;)de[ni]&&de[ni].update(0,i);nh=1}else for(ni=0;ni<e;ni++)de[ni]&&de[ni].update(0,i);oe.isUpdating=!1}hl=0},Rd=[eg,ng,Dd,Ld,Hi+al,Hi+rl,Hi+ol,Hi+sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ih=Rd.concat([$s,Ks,"boxSizing","max"+Vo,"max"+Nd,"position",Hi,fn,fn+ol,fn+rl,fn+al,fn+sl]),Uy=function(t,e,n){Go(n);var i=t._gsap;if(i.spacerIsNative)Go(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},yd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Rd.length,o=e.style,a=t.style,l;s--;)l=Rd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Dd]=a[Ld]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$s]=oh(t,Bn)+vn,o[Ks]=oh(t,un)+vn,o[fn]=a[Hi]=a[ng]=a[eg]="0",Go(i),a[$s]=a["max"+Vo]=n[$s],a[Ks]=a["max"+Nd]=n[Ks],a[fn]=n[fn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Oy=/([A-Z])/g,Go=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ft.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Oy,"-$1").toLowerCase())}},Kc=function(t){for(var e=ih.length,n=t.style,i=[],s=0;s<e;s++)i.push(ih[s],n[ih[s]]);return i.t=t,i},Fy=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},rh={left:0,top:0},Hm=function(t,e,n,i,s,o,a,l,c,h,f,d,u,p){Hn(t)&&(t=t(l)),Ri(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?th("0"+t.substr(3),n):0));var g=u?u.time():0,m,_,v;if(u&&u.seek(0),isNaN(t)||(t=+t),el(t))u&&(t=Ft.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&eh(a,n,i,!0);else{Hn(e)&&(e=e(l));var M=(t||"0").split(" "),y,T,b,x;v=ti(e,l)||Re,y=Xr(v)||{},(!y||!y.left&&!y.top)&&Gi(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Xr(v),x?v.style.display=x:v.style.removeProperty("display")),T=th(M[0],y[i.d]),b=th(M[1]||"0",n),t=y[i.p]-c[i.p]-h+T+s-b,a&&eh(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var S=t+n,R=o._isStart;m="scroll"+i.d2,eh(o,S,i,R&&S>20||!R&&(f?Math.max(Re[m],Ci[m]):o.parentNode[m])<=S+1),f&&(c=Xr(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+vn))}return u&&v&&(m=Xr(v),u.seek(d),_=Xr(v),u._caScrollDist=m[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(g),u?t:Math.round(t)},By=/(webkit|moz|length|cssText|inset)/i,Gm=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Re){t._stOrig=s.cssText,a=Gi(t);for(o in a)!+o&&!By.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ft.core.getCache(t).uncache=1,e.appendChild(t)}},cg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Qc=function(t,e,n){var i={};i[e.p]="+="+n,Ft.set(t,i)},Vm=function(t,e){var n=Vr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,p={};c=c||n();var g=cg(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){le.cache++,o.tween&&qr()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Ft.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},En(t,"wheel",n.wheelHandler),oe.isTouch&&En(t,"touchmove",n.wheelHandler),s},oe=(function(){function r(e,n){zo||r.register(Ft)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Td(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ja){this.update=this.refresh=this.kill=pr;return}n=Om(Ri(n)||el(n)||n.nodeType?{trigger:n}:n,Jc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,M=s.once,y=s.snap,T=s.pinReparent,b=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,R=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Bn:un,D=!f&&f!==0,L=ti(n.scroller||pe),N=Ft.core.getCache(L),B=js(L),H=("pinType"in n?n.pinType:Wr(L,"pinType")||B&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=D&&n.toggleActions.split(" "),K="markers"in n?n.markers:Jc.markers,X=B?0:parseFloat(Gi(L)["border"+A.p2+Vo])||0,P=this,ht=n.onRefreshInit&&function(){return n.onRefreshInit(P)},bt=Ry(L,B,A),Vt=Cy(L,B),Z=0,_t=0,wt=0,Ct=Vr(L,A),yt,Dt,be,Nt,Wt,Ut,tt,mt,ft,k,vt,Xt,Ot,kt,ie,ae,O,ue,ee,Kt,gt,Me,Ht,Yt,C,E,G,at,rt,Mt,St,W,et,xt,Pt,I,j,lt,dt;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=L,P.scroll=x?x.time.bind(x):Ct,Nt=Ct(),vs&&Ct.rec==null&&(Ct.rec=Nt),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(Ym=1,n.refreshPriority===-9999&&(ll=P)),N.tweenScroll=N.tweenScroll||{top:Vm(L,un),left:Vm(L,Bn)},P.tweenTo=yt=N.tweenScroll[A.p],P.scrubDuration=function(ot){et=el(ot)&&ot,et?W?W.duration(ot):W=Ft.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:et,paused:!0,onComplete:function(){return _&&_(P)}}):(W&&W.progress(1).kill(),W=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(f),Mt=0,l||(l=i.vars.id)),y&&((!Zs(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Re.style&&Ft.set(B?[Re,Ci]:L,{scrollBehavior:"auto"}),le.forEach(function(ot){return Hn(ot)&&ot.target===(B?Pe.scrollingElement||Ci:L)&&(ot.smooth=!1)}),be=Hn(y.snapTo)?y.snapTo:y.snapTo==="labels"?Iy(i):y.snapTo==="labelsDirectional"?Ly(i):y.directional!==!1?function(ot,ut){return Ud(y.snapTo)(ot,kn()-_t<500?0:ut.direction)}:Ft.utils.snap(y.snapTo),xt=y.duration||{min:.1,max:2},xt=Zs(xt)?il(xt.min,xt.max):il(xt,xt),Pt=Ft.delayedCall(y.delay||et/2||.1,function(){var ot=Ct(),ut=kn()-_t<500,it=yt.tween;if((ut||Math.abs(P.getVelocity())<10)&&!it&&!lh&&Z!==ot){var Et=(ot-Ut)/kt,fe=i&&!D?i.totalProgress():Et,ne=ut?0:(fe-St)/(kn()-Qa)*1e3||0,Ve=Ft.utils.clamp(-Et,1-Et,Fo(ne/2)*ne/.185),cn=Et+(y.inertia===!1?0:Ve),We,De,Ae=y,pn=Ae.onStart,Ne=Ae.onInterrupt,Ln=Ae.onComplete;if(We=be(cn,P),el(We)||(We=cn),De=Math.max(0,Math.round(Ut+We*kt)),ot<=tt&&ot>=Ut&&De!==ot){if(it&&!it._initted&&it.data<=Fo(De-ot))return;y.inertia===!1&&(Ve=We-Et),yt(De,{duration:xt(Fo(Math.max(Fo(cn-fe),Fo(We-fe))*.185/ne/.05||0)),ease:y.ease||"power3",data:Fo(De-ot),onInterrupt:function(){return Pt.restart(!0)&&Ne&&Oo(P,Ne)},onComplete:function(){P.update(),Z=Ct(),i&&!D&&(W?W.resetTo("totalProgress",We,i._tTime/i._tDur):i.progress(We)),Mt=St=i&&!D?i.totalProgress():P.progress,v&&v(P),Ln&&Oo(P,Ln)}},ot,Ve*kt,De-ot-Ve*kt),pn&&Oo(P,pn,yt.tween)}}else P.isActive&&Z!==ot&&Pt.restart(!0)}).pause()),l&&(wd[l]=P),d=P.trigger=ti(d||u!==!0&&u),dt=d&&d._gsap&&d._gsap.stRevert,dt&&(dt=dt(P)),u=u===!0?d:ti(u),Ri(a)&&(a={targets:d,className:a}),u&&(p===!1||p===Hi||(p=!p&&u.parentNode&&u.parentNode.style&&Gi(u.parentNode).display==="flex"?!1:fn),P.pin=u,Dt=Ft.core.getCache(u),Dt.spacer?ie=Dt.pinState:(b&&(b=ti(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Dt.spacerIsNative=!!b,b&&(Dt.spacerState=Kc(b))),Dt.spacer=ue=b||Pe.createElement("div"),ue.classList.add("pin-spacer"),l&&ue.classList.add("pin-spacer-"+l),Dt.pinState=ie=Kc(u)),n.force3D!==!1&&Ft.set(u,{force3D:!0}),P.spacer=ue=Dt.spacer,rt=Gi(u),Yt=rt[p+A.os2],Kt=Ft.getProperty(u),gt=Ft.quickSetter(u,A.a,vn),yd(u,ue,rt),O=Kc(u)),K){Xt=Zs(K)?Om(K,Fm):Fm,k=$c("scroller-start",l,L,A,Xt,0),vt=$c("scroller-end",l,L,A,Xt,0,k),ee=k["offset"+A.op.d2];var Tt=ti(Wr(L,"content")||L);mt=this.markerStart=$c("start",l,Tt,A,Xt,ee,0,x),ft=this.markerEnd=$c("end",l,Tt,A,Xt,ee,0,x),x&&(lt=Ft.quickSetter([mt,ft],A.a,vn)),!H&&!(Qi.length&&Wr(L,"fixedMarkers")===!0)&&(Py(B?Re:L),Ft.set([k,vt],{force3D:!0}),E=Ft.quickSetter(k,A.a,vn),at=Ft.quickSetter(vt,A.a,vn))}if(x){var st=x.vars.onUpdate,pt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),st&&st.apply(x,pt||[])})}if(P.previous=function(){return de[de.indexOf(P)-1]},P.next=function(){return de[de.indexOf(P)+1]},P.revert=function(ot,ut){if(!ut)return P.kill(!0);var it=ot!==!1||!P.enabled,Et=zn;it!==P.isReverted&&(it&&(I=Math.max(Ct(),P.scroll.rec||0),wt=P.progress,j=i&&i.progress()),mt&&[mt,ft,k,vt].forEach(function(fe){return fe.style.display=it?"none":"block"}),it&&(zn=P,P.update(it)),u&&(!T||!P.isActive)&&(it?Uy(u,ue,ie):yd(u,ue,Gi(u),C)),it||P.update(it),zn=Et,P.isReverted=it)},P.refresh=function(ot,ut,it,Et){if(!((zn||!P.enabled)&&!ut)){if(u&&ot&&Vi){En(r,"scrollEnd",rg);return}!ii&&ht&&ht(P),zn=P,yt.tween&&!it&&(yt.tween.kill(),yt.tween=0),W&&W.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var fe=bt(),ne=Vt(),Ve=x?x.duration():mr(L,A),cn=kt<=.01||!kt,We=0,De=Et||0,Ae=Zs(it)?it.end:n.end,pn=n.endTrigger||d,Ne=Zs(it)?it.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Ln=P.pinnedContainer=n.pinnedContainer&&ti(n.pinnedContainer,P),Mi=d&&Math.max(0,de.indexOf(P))||0,je=Mi,hn,mn,Si,So,gn,tn,Fi,La,xc,ss,w,F,J;for(K&&Zs(it)&&(F=Ft.getProperty(k,A.p),J=Ft.getProperty(vt,A.p));je-- >0;)tn=de[je],tn.end||tn.refresh(0,1)||(zn=P),Fi=tn.pin,Fi&&(Fi===d||Fi===u||Fi===Ln)&&!tn.isReverted&&(ss||(ss=[]),ss.unshift(tn),tn.revert(!0,!0)),tn!==de[je]&&(Mi--,je--);for(Hn(Ne)&&(Ne=Ne(P)),Ne=Lm(Ne,"start",P),Ut=Hm(Ne,d,fe,A,Ct(),mt,k,P,ne,X,H,Ve,x,P._startClamp&&"_startClamp")||(u?-.001:0),Hn(Ae)&&(Ae=Ae(P)),Ri(Ae)&&!Ae.indexOf("+=")&&(~Ae.indexOf(" ")?Ae=(Ri(Ne)?Ne.split(" ")[0]:"")+Ae:(We=th(Ae.substr(2),fe),Ae=Ri(Ne)?Ne:(x?Ft.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ut):Ut)+We,pn=d)),Ae=Lm(Ae,"end",P),tt=Math.max(Ut,Hm(Ae||(pn?"100% 0":Ve),pn,fe,A,Ct()+We,ft,vt,P,ne,X,H,Ve,x,P._endClamp&&"_endClamp"))||-.001,We=0,je=Mi;je--;)tn=de[je]||{},Fi=tn.pin,Fi&&tn.start-tn._pinPush<=Ut&&!x&&tn.end>0&&(hn=tn.end-(P._startClamp?Math.max(0,tn.start):tn.start),(Fi===d&&tn.start-tn._pinPush<Ut||Fi===Ln)&&isNaN(Ne)&&(We+=hn*(1-tn.progress)),Fi===u&&(De+=hn));if(Ut+=We,tt+=We,P._startClamp&&(P._startClamp+=We),P._endClamp&&!ii&&(P._endClamp=tt||-.001,tt=Math.min(tt,mr(L,A))),kt=tt-Ut||(Ut-=.01)&&.001,cn&&(wt=Ft.utils.clamp(0,1,Ft.utils.normalize(Ut,tt,I))),P._pinPush=De,mt&&We&&(hn={},hn[A.a]="+="+We,Ln&&(hn[A.p]="-="+Ct()),Ft.set([mt,ft],hn)),u&&!(Ed&&P.end>=mr(L,A)))hn=Gi(u),So=A===un,Si=Ct(),Me=parseFloat(Kt(A.a))+De,!Ve&&tt>1&&(w=(B?Pe.scrollingElement||Ci:L).style,w={style:w,value:w["overflow"+A.a.toUpperCase()]},B&&Gi(Re)["overflow"+A.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+A.a.toUpperCase()]="scroll")),yd(u,ue,hn),O=Kc(u),mn=Xr(u,!0),La=H&&Vr(L,So?Bn:un)(),p?(C=[p+A.os2,kt+De+vn],C.t=ue,je=p===fn?oh(u,A)+kt+De:0,je&&(C.push(A.d,je+vn),ue.style.flexBasis!=="auto"&&(ue.style.flexBasis=je+vn)),Go(C),Ln&&de.forEach(function(V){V.pin===Ln&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),H&&Ct(I)):(je=oh(u,A),je&&ue.style.flexBasis!=="auto"&&(ue.style.flexBasis=je+vn)),H&&(gn={top:mn.top+(So?Si-Ut:La)+vn,left:mn.left+(So?La:Si-Ut)+vn,boxSizing:"border-box",position:"fixed"},gn[$s]=gn["max"+Vo]=Math.ceil(mn.width)+vn,gn[Ks]=gn["max"+Nd]=Math.ceil(mn.height)+vn,gn[Hi]=gn[Hi+ol]=gn[Hi+rl]=gn[Hi+al]=gn[Hi+sl]="0",gn[fn]=hn[fn],gn[fn+ol]=hn[fn+ol],gn[fn+rl]=hn[fn+rl],gn[fn+al]=hn[fn+al],gn[fn+sl]=hn[fn+sl],ae=Fy(ie,gn,T),ii&&Ct(0)),i?(xc=i._initted,gd(1),i.render(i.duration(),!0,!0),Ht=Kt(A.a)-Me+kt+De,G=Math.abs(kt-Ht)>1,H&&G&&ae.splice(ae.length-2,2),i.render(0,!0,!0),xc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),gd(0)):Ht=kt,w&&(w.value?w.style["overflow"+A.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+A.a));else if(d&&Ct()&&!x)for(mn=d.parentNode;mn&&mn!==Re;)mn._pinOffset&&(Ut-=mn._pinOffset,tt-=mn._pinOffset),mn=mn.parentNode;ss&&ss.forEach(function(V){return V.revert(!1,!0)}),P.start=Ut,P.end=tt,Nt=Wt=ii?I:Ct(),!x&&!ii&&!vs&&(Nt<I&&Ct(I),P.scroll.rec=0),P.revert(!1,!0),_t=kn(),Pt&&(Z=-1,Pt.restart(!0)),zn=0,i&&D&&(i._initted||j)&&i.progress()!==j&&i.progress(j||0,!0).render(i.time(),!0,!0),(cn||wt!==P.progress||x||g||i&&!i._initted)&&(i&&!D&&(i._initted||wt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ut<-.001&&!wt?Ft.utils.normalize(Ut,tt,0):wt,!0),P.progress=cn||(Nt-Ut)/kt===wt?0:wt),u&&p&&(ue._pinOffset=Math.round(P.progress*Ht)),W&&W.invalidate(),isNaN(F)||(F-=Ft.getProperty(k,A.p),J-=Ft.getProperty(vt,A.p),Qc(k,A,F),Qc(mt,A,F-(Et||0)),Qc(vt,A,J),Qc(ft,A,J-(Et||0))),cn&&!ii&&P.update(),h&&!ii&&!Ot&&(Ot=!0,h(P),Ot=!1)}},P.getVelocity=function(){return(Ct()-Wt)/(kn()-Qa)*1e3||0},P.endAnimation=function(){Ka(P.callbackAnimation),i&&(W?W.progress(1):i.paused()?D||Ka(i,P.direction<0,1):Ka(i,i.reversed()))},P.labelToScroll=function(ot){return i&&i.labels&&(Ut||P.refresh()||Ut)+i.labels[ot]/i.duration()*kt||0},P.getTrailing=function(ot){var ut=de.indexOf(P),it=P.direction>0?de.slice(0,ut).reverse():de.slice(ut+1);return(Ri(ot)?it.filter(function(Et){return Et.vars.preventOverlaps===ot}):it).filter(function(Et){return P.direction>0?Et.end<=Ut:Et.start>=tt})},P.update=function(ot,ut,it){if(!(x&&!it&&!ot)){var Et=ii===!0?I:P.scroll(),fe=ot?0:(Et-Ut)/kt,ne=fe<0?0:fe>1?1:fe||0,Ve=P.progress,cn,We,De,Ae,pn,Ne,Ln,Mi;if(ut&&(Wt=Nt,Nt=x?Ct():Et,y&&(St=Mt,Mt=i&&!D?i.totalProgress():ne)),m&&u&&!zn&&!Xc&&Vi&&(!ne&&Ut<Et+(Et-Wt)/(kn()-Qa)*m?ne=1e-4:ne===1&&tt>Et+(Et-Wt)/(kn()-Qa)*m&&(ne=.9999)),ne!==Ve&&P.enabled){if(cn=P.isActive=!!ne&&ne<1,We=!!Ve&&Ve<1,Ne=cn!==We,pn=Ne||!!ne!=!!Ve,P.direction=ne>Ve?1:-1,P.progress=ne,pn&&!zn&&(De=ne&&!Ve?0:ne===1?1:Ve===1?2:3,D&&(Ae=!Ne&&z[De+1]!=="none"&&z[De+1]||z[De],Mi=i&&(Ae==="complete"||Ae==="reset"||Ae in i))),R&&(Ne||Mi)&&(Mi||f||!i)&&(Hn(R)?R(P):P.getTrailing(R).forEach(function(Si){return Si.endAnimation()})),D||(W&&!zn&&!Xc?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",ne,i._tTime/i._tDur):(W.vars.totalProgress=ne,W.invalidate().restart())):i&&i.totalProgress(ne,!!(zn&&(_t||ot)))),u){if(ot&&p&&(ue.style[p+A.os2]=Yt),!H)gt(tl(Me+Ht*ne));else if(pn){if(Ln=!ot&&ne>Ve&&tt+1>Et&&Et+1>=mr(L,A),T)if(!ot&&(cn||Ln)){var je=Xr(u,!0),hn=Et-Ut;Gm(u,Re,je.top+(A===un?hn:0)+vn,je.left+(A===un?0:hn)+vn)}else Gm(u,ue);Go(cn||Ln?ae:O),G&&ne<1&&cn||gt(Me+(ne===1&&!Ln?Ht:0))}}y&&!yt.tween&&!zn&&!Xc&&Pt.restart(!0),a&&(Ne||M&&ne&&(ne<1||!_d))&&cl(a.targets).forEach(function(Si){return Si.classList[cn||M?"add":"remove"](a.className)}),o&&!D&&!ot&&o(P),pn&&!zn?(D&&(Mi&&(Ae==="complete"?i.pause().totalProgress(1):Ae==="reset"?i.restart(!0).pause():Ae==="restart"?i.restart(!0):i[Ae]()),o&&o(P)),(Ne||!_d)&&(c&&Ne&&Oo(P,c),q[De]&&Oo(P,q[De]),M&&(ne===1?P.kill(!1,1):q[De]=0),Ne||(De=ne===1?1:3,q[De]&&Oo(P,q[De]))),S&&!cn&&Math.abs(P.getVelocity())>(el(S)?S:2500)&&(Ka(P.callbackAnimation),W?W.progress(1):Ka(i,Ae==="reverse"?1:!ne,1))):D&&o&&!zn&&o(P)}if(at){var mn=x?Et/x.duration()*(x._caScrollDist||0):Et;E(mn+(k._isFlipped?1:0)),at(mn)}lt&&lt(-Et/x.duration()*(x._caScrollDist||0))}},P.enable=function(ot,ut){P.enabled||(P.enabled=!0,En(L,"resize",nl),B||En(L,"scroll",Bo),ht&&En(r,"refreshInit",ht),ot!==!1&&(P.progress=wt=0,Nt=Wt=Z=Ct()),ut!==!1&&P.refresh())},P.getTween=function(ot){return ot&&yt?yt.tween:W},P.setPositions=function(ot,ut,it,Et){if(x){var fe=x.scrollTrigger,ne=x.duration(),Ve=fe.end-fe.start;ot=fe.start+Ve*ot/ne,ut=fe.start+Ve*ut/ne}P.refresh(!1,!1,{start:Dm(ot,it&&!!P._startClamp),end:Dm(ut,it&&!!P._endClamp)},Et),P.update()},P.adjustPinSpacing=function(ot){if(C&&ot){var ut=C.indexOf(A.d)+1;C[ut]=parseFloat(C[ut])+ot+vn,C[1]=parseFloat(C[1])+ot+vn,Go(C)}},P.disable=function(ot,ut){if(ot!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ut||W&&W.pause(),I=0,Dt&&(Dt.uncache=1),ht&&Tn(r,"refreshInit",ht),Pt&&(Pt.pause(),yt.tween&&yt.tween.kill()&&(yt.tween=0)),!B)){for(var it=de.length;it--;)if(de[it].scroller===L&&de[it]!==P)return;Tn(L,"resize",nl),B||Tn(L,"scroll",Bo)}},P.kill=function(ot,ut){P.disable(ot,ut),W&&!ut&&W.kill(),l&&delete wd[l];var it=de.indexOf(P);it>=0&&de.splice(it,1),it===ni&&nh>0&&ni--,it=0,de.forEach(function(Et){return Et.scroller===P.scroller&&(it=1)}),it||ii||vs||(P.scroll.rec=0),i&&(i.scrollTrigger=null,ot&&i.revert({kill:!1}),ut||i.kill()),mt&&[mt,ft,k,vt].forEach(function(Et){return Et.parentNode&&Et.parentNode.removeChild(Et)}),ll===P&&(ll=0),u&&(Dt&&(Dt.uncache=1),it=0,de.forEach(function(Et){return Et.pin===u&&it++}),it||(Dt.spacer=0)),n.onKill&&n.onKill(P)},de.push(P),P.enable(!1,!1),dt&&dt(P),i&&i.add&&!kt){var nt=P.update;P.update=function(){P.update=nt,le.cache++,Ut||tt||P.refresh()},Ft.delayedCall(.01,P.update),kt=.01,Ut=tt=0}else P.refresh();u&&Ny()},r.register=function(n){return zo||(Ft=n||Qm(),Km()&&window.document&&r.enable(),zo=ja),zo},r.defaults=function(n){if(n)for(var i in n)Jc[i]=n[i];return Jc},r.disable=function(n,i){ja=0,de.forEach(function(o){return o[i?"kill":"disable"](n)}),Tn(pe,"wheel",Bo),Tn(Pe,"scroll",Bo),clearInterval(Wc),Tn(Pe,"touchcancel",pr),Tn(Re,"touchstart",pr),Yc(Tn,Pe,"pointerdown,touchstart,mousedown",Nm),Yc(Tn,Pe,"pointerup,touchend,mouseup",Um),sh.kill(),qc(Tn);for(var s=0;s<le.length;s+=3)Zc(Tn,le[s],le[s+1]),Zc(Tn,le[s],le[s+2])},r.enable=function(){if(pe=window,Pe=document,Ci=Pe.documentElement,Re=Pe.body,Ft){if(cl=Ft.utils.toArray,il=Ft.utils.clamp,Td=Ft.core.context||pr,gd=Ft.core.suppressOverwrites||pr,Pd=pe.history.scrollRestoration||"auto",Ad=pe.pageYOffset||0,Ft.core.globals("ScrollTrigger",r),Re){ja=1,Ho=document.createElement("div"),Ho.style.height="100vh",Ho.style.position="absolute",lg(),Ay(),sn.register(Ft),r.isTouch=sn.isTouch,xs=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),bd=sn.isTouch===1,En(pe,"wheel",Bo),Cd=[pe,Pe,Ci,Re],Ft.matchMedia?(r.matchMedia=function(h){var f=Ft.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},Ft.addEventListener("matchMediaInit",function(){og(),Od()}),Ft.addEventListener("matchMediaRevert",function(){return sg()}),Ft.addEventListener("matchMedia",function(){Js(0,1),eo("matchMedia")}),Ft.matchMedia().add("(orientation: portrait)",function(){return vd(),vd})):console.warn("Requires GSAP 3.11.0 or later"),vd(),En(Pe,"scroll",Bo);var n=Re.hasAttribute("style"),i=Re.style,s=i.borderTopStyle,o=Ft.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Xr(Re),un.m=Math.round(a.top+un.sc())||0,Bn.m=Math.round(a.left+Bn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Re.setAttribute("style",""),Re.removeAttribute("style")),Wc=setInterval(Bm,250),Ft.delayedCall(.5,function(){return Xc=0}),En(Pe,"touchcancel",pr),En(Re,"touchstart",pr),Yc(En,Pe,"pointerdown,touchstart,mousedown",Nm),Yc(En,Pe,"pointerup,touchend,mouseup",Um),Sd=Ft.utils.checkPrefix("transform"),ih.push(Sd),zo=kn(),sh=Ft.delayedCall(.2,Js).pause(),ko=[Pe,"visibilitychange",function(){var h=pe.innerWidth,f=pe.innerHeight;Pe.hidden?(Pm=h,Im=f):(Pm!==h||Im!==f)&&nl()},Pe,"DOMContentLoaded",Js,pe,"load",Js,pe,"resize",nl],qc(En),de.forEach(function(h){return h.enable(0,1)}),l=0;l<le.length;l+=3)Zc(Tn,le[l],le[l+1]),Zc(Tn,le[l],le[l+2])}else if(Pe){var c=function h(){r.enable(),Pe.removeEventListener("DOMContentLoaded",h)};Pe.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(_d=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Wc)||(Wc=i)&&setInterval(Bm,i),"ignoreMobileResize"in n&&(bd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(qc(Tn)||qc(En,n.autoRefreshEvents||"none"),Zm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=ti(n),o=le.indexOf(s),a=js(s);~o&&le.splice(o,a?6:2),i&&(a?Qi.unshift(pe,i,Re,i,Ci,i):Qi.unshift(s,i))},r.clearMatchMedia=function(n){de.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Ri(n)?ti(n):n).getBoundingClientRect(),a=o[s?$s:Ks]*i||0;return s?o.right-a>0&&o.left+a<pe.innerWidth:o.bottom-a>0&&o.top+a<pe.innerHeight},r.positionInViewport=function(n,i,s){Ri(n)&&(n=ti(n));var o=n.getBoundingClientRect(),a=o[s?$s:Ks],l=i==null?a/2:i in ah?ah[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/pe.innerWidth:(o.top+l)/pe.innerHeight},r.killAll=function(n){if(de.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=to.killAll||[];to={},i.forEach(function(s){return s()})}},r})();oe.version="3.15.1";oe.saveStyles=function(r){return r?cl(r).forEach(function(t){if(t&&t.style){var e=Ai.indexOf(t);e>=0&&Ai.splice(e,5),Ai.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ft.core.getCache(t),Td())}}):Ai};oe.revert=function(r,t){return Od(!r,t)};oe.create=function(r,t){return new oe(r,t)};oe.refresh=function(r){return r?nl(!0):(zo||oe.register())&&Js(!0)};oe.update=function(r){return++le.cache&&qr(r===!0?2:0)};oe.clearScrollMemory=ag;oe.maxScroll=function(r,t){return mr(r,t?Bn:un)};oe.getScrollFunc=function(r,t){return Vr(ti(r),t?Bn:un)};oe.getById=function(r){return wd[r]};oe.getAll=function(){return de.filter(function(r){return r.vars.id!=="ScrollSmoother"})};oe.isScrolling=function(){return!!Vi};oe.snapDirectional=Ud;oe.addEventListener=function(r,t){var e=to[r]||(to[r]=[]);~e.indexOf(t)||e.push(t)};oe.removeEventListener=function(r,t){var e=to[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};oe.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Ft.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Hn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Hn(s)&&(s=s(),En(oe,"refresh",function(){return s=t.batchMax()})),cl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(oe.create(c))}),e};var Wm=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Md=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(sn.isTouch?" pinch-zoom":""):"none",t===Ci&&r(Re,e)},jc={auto:1,scroll:1},zy=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ft.core.getCache(s),a=kn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Re&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(jc[(l=Gi(s)).overflowY]||jc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!js(s)&&(jc[(l=Gi(s)).overflowY]||jc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},hg=function(t,e,n,i){return sn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&zy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&En(Pe,sn.eventTypes[0],qm,!1,!0)},onDisable:function(){return Tn(Pe,sn.eventTypes[0],qm,!0)}})},ky=/(input|label|select|textarea)/i,Xm,qm=function(t){var e=ky.test(t.target.tagName);(e||Xm)&&(t._gsapAllow=!0,Xm=e)},Hy=function(t){Zs(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=ti(t.target)||Ci,h=Ft.core.globals().ScrollSmoother,f=h&&h.get(),d=xs&&(t.content&&ti(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=Vr(c,un),p=Vr(c,Bn),g=1,m=(sn.isTouch&&pe.visualViewport?pe.visualViewport.scale*pe.visualViewport.width:pe.outerWidth)/pe.innerWidth,_=0,v=Hn(i)?function(){return i(a)}:function(){return i||2.8},M,y,T=hg(c,t.type,!0,s),b=function(){return y=!1},x=pr,S=pr,R=function(){l=mr(c,un),S=il(xs?1:0,l),n&&(x=il(0,mr(c,Bn))),M=Qs},A=function(){d._gsap.y=tl(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(y){requestAnimationFrame(b);var K=tl(a.deltaY/2),X=S(u.v-K);if(d&&X!==u.v+u.offset){u.offset=X-u.v;var P=tl((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",u.cacheID=le.cache,qr()}return!0}u.offset&&A(),y=!0},L,N,B,H,q=function(){R(),L.isActive()&&L.vars.scrollY>l&&(u()>l?L.progress(1)&&u(l):L.resetTo("scrollY",l))};return d&&Ft.set(d,{y:"+=0"}),t.ignoreCheck=function(z){return xs&&z.type==="touchmove"&&D(z)||g>1.05&&z.type!=="touchstart"||a.isGesturing||z.touches&&z.touches.length>1},t.onPress=function(){y=!1;var z=g;g=tl((pe.visualViewport&&pe.visualViewport.scale||1)/m),L.pause(),z!==g&&Md(c,g>1.01?!0:n?!1:"x"),N=p(),B=u(),R(),M=Qs},t.onRelease=t.onGestureStart=function(z,K){if(u.offset&&A(),!K)H.restart(!0);else{le.cache++;var X=v(),P,ht;n&&(P=p(),ht=P+X*.05*-z.velocityX/.227,X*=Wm(p,P,ht,mr(c,Bn)),L.vars.scrollX=x(ht)),P=u(),ht=P+X*.05*-z.velocityY/.227,X*=Wm(u,P,ht,mr(c,un)),L.vars.scrollY=S(ht),L.invalidate().duration(X).play(.01),(xs&&L.vars.scrollY>=l||P>=l-1)&&Ft.to({},{onUpdate:q,duration:X})}o&&o(z)},t.onWheel=function(){L._ts&&L.pause(),kn()-_>1e3&&(M=0,_=kn())},t.onChange=function(z,K,X,P,ht){if(Qs!==M&&R(),K&&n&&p(x(P[2]===K?N+(z.startX-z.x):p()+K-P[1])),X){u.offset&&A();var bt=ht[2]===X,Vt=bt?B+z.startY-z.y:u()+X-ht[1],Z=S(Vt);bt&&Vt!==Z&&(B+=Z-Vt),u(Z)}(X||K)&&qr()},t.onEnable=function(){Md(c,n?!1:"x"),oe.addEventListener("refresh",q),En(pe,"resize",q),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){Md(c,!0),Tn(pe,"resize",q),oe.removeEventListener("refresh",q),T.kill()},t.lockAxis=t.lockAxis!==!1,a=new sn(t),a.iOS=xs,xs&&!u()&&u(1),xs&&Ft.ticker.add(pr),H=a._dc,L=Ft.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:cg(u,u(),function(){return L.pause()})},onUpdate:qr,onComplete:H.vars.onComplete}),a};oe.sort=function(r){if(Hn(r))return de.sort(r);var t=pe.pageYOffset||0;return oe.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+pe.innerHeight}),de.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};oe.observe=function(r){return new sn(r)};oe.normalizeScroll=function(r){if(typeof r>"u")return ei;if(r===!0&&ei)return ei.enable();if(r===!1){ei&&ei.kill(),ei=r;return}var t=r instanceof sn?r:Hy(r);return ei&&ei.target===t.target&&ei.kill(),js(t.target)&&(ei=t),t};oe.core={_getVelocityProp:Vc,_inputObserver:hg,_scrollers:le,_proxies:Qi,bridge:{ss:function(){Vi||eo("scrollStart"),Vi=kn()},ref:function(){return zn}}};Qm()&&Ft.registerPlugin(oe);var Zg=0,yp=1,Jg=2;var uo=1,$g=2,Ma=3,Ls=0,Pn=1,Rr=2,fo=0,Sa=1,jl=2,Mp=3,Sp=4,Kg=5;var po=100,Qg=101,jg=102,t_=103,e_=104,n_=200,i_=201,r_=202,s_=203,bp=204,Tp=205,o_=206,a_=207,l_=208,c_=209,h_=210,u_=211,f_=212,d_=213,p_=214,zh=0,kh=1,Hh=2,sa=3,Gh=4,Vh=5,Wh=6,Xh=7,vu=0,m_=1,g_=2,Cr=0,Ep=1,wp=2,Ap=3,Rp=4,Cp=5,Pp=6,Ip=7;var Lp=300,ts=301,Ds=302,tc=303,ec=304,qh=1e3,xr=1001,Yh=1002,Ke=1003,yu=1004;var Dp=1005;var si=1006,__=1007;var mo=1008;var yi=1009,Np=1010,Up=1011,ba=1012,Mu=1013,sr=1014,ci=1015,or=1016,Su=1017,bu=1018,go=1020,Op=35902,Fp=35899,Bp=1021,zp=1022,ar=1023,Mr=1026,Pr=1027,Tu=1028,Eu=1029,Ns=1030,wu=1031;var Au=1033,nc=33776,ic=33777,rc=33778,sc=33779,Ru=35840,Cu=35841,Pu=35842,Iu=35843,Lu=36196,Du=37492,Nu=37496,Uu=37488,Ou=37489,oc=37490,Fu=37491,Bu=37808,zu=37809,ku=37810,Hu=37811,Gu=37812,Vu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,Zu=37818,Ju=37819,$u=37820,Ku=37821,Qu=36492,ju=36494,tf=36495,ef=36283,nf=36284,ac=36285,rf=36286;var Sl=2300,Zh=2301,Fh=2302,lp=2303,cp=2400,hp=2401,up=2402;var x_=3200;var lc=0,v_=1,es="",ri="srgb",bl="srgb-linear",Tl="linear",Ce="srgb";var Bh=7680;var y_=519,M_=512,S_=513,b_=514,kp=515,T_=516,E_=517,Hp=518,Gp=519,w_=35044;var Vp="300 es",Xi=2e3,oa=2001;function Gy(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Vy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vy.Float16Array=Float16Array);function Wy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function El(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function A_(){let r=El("canvas");return r.style.display="block",r}var ug={},aa=null;function Wp(...r){let t="THREE."+r.shift();aa?aa("log",t,...r):console.log(t,...r)}function R_(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Jt(...r){r=R_(r);let t="THREE."+r.shift();if(aa)aa("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=R_(r);let t="THREE."+r.shift();if(aa)aa("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function vr(...r){let t=r.join(" ");t in ug||(ug[t]=!0,Jt(...r))}function C_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var P_={[zh]:zh,[Hh]:Wh,[Gh]:Gh,[sa]:Vh,[kh]:kh,[Wh]:Hh,[Xh]:Xh,[Vh]:sa},Sr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fg=1234567,xl=Math.PI/180,la=180/Math.PI;function _o(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[r&255]+Gn[r>>8&255]+Gn[r>>16&255]+Gn[r>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function ce(r,t,e){return Math.max(t,Math.min(e,r))}function Xp(r,t){return(r%t+t)%t}function Xy(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function qy(r,t,e){return r!==t?(e-r)/(t-r):0}function vl(r,t,e){return(1-e)*r+e*t}function Yy(r,t,e,n){return vl(r,t,1-Math.exp(-e*n))}function Zy(r,t=1){return t-Math.abs(Xp(r,t*2)-t)}function Jy(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function $y(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Ky(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Qy(r,t){return r+Math.random()*(t-r)}function jy(r){return r*(.5-Math.random())}function t1(r){r!==void 0&&(fg=r);let t=fg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e1(r){return r*xl}function n1(r){return r*la}function i1(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function r1(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function cc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function s1(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),f=s((t-n)/2),d=o((t-n)/2),u=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*u,a*c);break;case"YXY":r.set(l*u,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*u,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qp(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I_(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=qp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function L_(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=qp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var xo={DEG2RAD:xl,RAD2DEG:la,generateUUID:_o,clamp:ce,euclideanModulo:Xp,mapLinear:Xy,inverseLerp:qy,lerp:vl,damp:Yy,pingpong:Zy,smoothstep:Jy,smootherstep:$y,randInt:Ky,randFloat:Qy,randFloatSpread:jy,seededRandom:t1,degToRad:e1,radToDeg:n1,isPowerOfTwo:i1,ceilPowerOfTwo:r1,floorPowerOfTwo:cc,setQuaternionFromProperEuler:s1,normalize:L_,denormalize:I_},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],p=s[o+2],g=s[o+3];if(f!==g||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*g;m<0&&(d=-d,u=-u,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);_=Math.sin(_*v)/M,a=Math.sin(a*v)/M,l=l*_+d*a,c=c*_+u*a,h=h*_+p*a,f=f*_+g*a}else{l=l*_+d*a,c=c*_+u*a,h=h*_+p*a,f=f*_+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),d=l(n/2),u=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fd.copy(this).projectOnVector(t),this.sub(Fd)}reflect(t){return this.sub(Fd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fd=new U,dg=new Xn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],g=i[0],m=i[3],_=i[6],v=i[1],M=i[4],y=i[7],T=i[2],b=i[5],x=i[8];return s[0]=o*g+a*v+l*T,s[3]=o*m+a*M+l*b,s[6]=o*_+a*y+l*x,s[1]=c*g+h*v+f*T,s[4]=c*m+h*M+f*b,s[7]=c*_+h*y+f*x,s[2]=d*g+u*v+p*T,s[5]=d*m+u*M+p*b,s[8]=d*_+u*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,u=c*s-o*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bd.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bd.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bd=new re,pg=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mg=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o1(){let r={enabled:!0,workingColorSpace:bl,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ce&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(i.r=ra(i.r),i.g=ra(i.g),i.b=ra(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Tl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[bl]:{primaries:t,whitePoint:n,transfer:Tl,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),r}var xe=o1();function Qr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ra(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Wo,Jh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wo===void 0&&(Wo=El("canvas")),Wo.width=t.width,Wo.height=t.height;let i=Wo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Wo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=El("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qr(e[n]/255)*255):e[n]=Qr(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a1=0,ca=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(zd(i[o].image)):s.push(zd(i[o]))}else s=zd(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function zd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var l1=0,kd=new U,oi=class r extends Sr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=xr,i=xr,s=si,o=mo,a=ar,l=yi,c=r.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=_o(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kd).x}get height(){return this.source.getSize(kd).y}get depth(){return this.source.getSize(kd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qh:t.x=t.x-Math.floor(t.x);break;case xr:t.x=t.x<0?0:1;break;case Yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qh:t.y=t.y-Math.floor(t.y);break;case xr:t.y=t.y<0?0:1;break;case Yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Lp;oi.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(u+1)/2,T=(_+1)/2,b=(h+d)/4,x=(f+g)/4,S=(p+m)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=b/n,s=x/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=S/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=x/s,i=S/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends Sr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new oi({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ca(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wl=class extends oi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends oi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,h,f,d,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,g,m)}set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Xo.setFromMatrixColumn(t,0).length(),s=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,g=c*f;e[0]=d+g*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+g,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c1,t,h1)}lookAt(t,e,n){let i=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ys.crossVectors(n,Pi),ys.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ys.crossVectors(n,Pi)),ys.normalize(),ch.crossVectors(Pi,ys),i[0]=ys.x,i[4]=ch.x,i[8]=Pi.x,i[1]=ys.y,i[5]=ch.y,i[9]=Pi.y,i[2]=ys.z,i[6]=ch.z,i[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],M=n[7],y=n[11],T=n[15],b=i[0],x=i[4],S=i[8],R=i[12],A=i[1],D=i[5],L=i[9],N=i[13],B=i[2],H=i[6],q=i[10],z=i[14],K=i[3],X=i[7],P=i[11],ht=i[15];return s[0]=o*b+a*A+l*B+c*K,s[4]=o*x+a*D+l*H+c*X,s[8]=o*S+a*L+l*q+c*P,s[12]=o*R+a*N+l*z+c*ht,s[1]=h*b+f*A+d*B+u*K,s[5]=h*x+f*D+d*H+u*X,s[9]=h*S+f*L+d*q+u*P,s[13]=h*R+f*N+d*z+u*ht,s[2]=p*b+g*A+m*B+_*K,s[6]=p*x+g*D+m*H+_*X,s[10]=p*S+g*L+m*q+_*P,s[14]=p*R+g*N+m*z+_*ht,s[3]=v*b+M*A+y*B+T*K,s[7]=v*x+M*D+y*H+T*X,s[11]=v*S+M*L+y*q+T*P,s[15]=v*R+M*N+y*z+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],g=t[7],m=t[11],_=t[15],v=l*u-c*d,M=a*u-c*f,y=a*d-l*f,T=o*u-c*h,b=o*d-l*h,x=o*f-a*h;return e*(g*v-m*M+_*y)-n*(p*v-m*T+_*b)+i*(p*M-g*T+_*x)-s*(p*y-g*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],g=t[13],m=t[14],_=t[15],v=e*a-n*o,M=e*l-i*o,y=e*c-s*o,T=n*l-i*a,b=n*c-s*a,x=i*c-s*l,S=h*g-f*p,R=h*m-d*p,A=h*_-u*p,D=f*m-d*g,L=f*_-u*g,N=d*_-u*m,B=v*N-M*L+y*D+T*A-b*R+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(a*N-l*L+c*D)*H,t[1]=(i*L-n*N-s*D)*H,t[2]=(g*x-m*b+_*T)*H,t[3]=(d*b-f*x-u*T)*H,t[4]=(l*A-o*N-c*R)*H,t[5]=(e*N-i*A+s*R)*H,t[6]=(m*y-p*x-_*M)*H,t[7]=(h*x-d*y+u*M)*H,t[8]=(o*L-a*A+c*S)*H,t[9]=(n*A-e*L-s*S)*H,t[10]=(p*b-g*y+_*v)*H,t[11]=(f*y-h*b-u*v)*H,t[12]=(a*R-o*D-l*S)*H,t[13]=(e*D-n*R+i*S)*H,t[14]=(g*M-p*T-m*v)*H,t[15]=(h*T-f*M+d*v)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,d=s*c,u=s*h,p=s*f,g=o*h,m=o*f,_=a*f,v=l*c,M=l*h,y=l*f,T=n.x,b=n.y,x=n.z;return i[0]=(1-(g+_))*T,i[1]=(u+y)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(u-y)*b,i[5]=(1-(d+_))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(m-v)*x,i[10]=(1-(d+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Xo.set(i[0],i[1],i[2]).length(),a=Xo.set(i[4],i[5],i[6]).length(),l=Xo.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,f=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=f,ji.elements[9]*=f,ji.elements[10]*=f,e.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Xi,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Xi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===oa)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Xi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Xi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===oa)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xo=new U,ji=new ve,c1=new U(0,0,0),h1=new U(1,1,1),ys=new U,ch=new U,Pi=new U,gg=new ve,_g=new Xn,_i=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _g.setFromEuler(this),this.setFromQuaternion(_g,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u1=0,xg=new U,qo=new Xn,Yr=new ve,hh=new U,ul=new U,f1=new U,d1=new Xn,vg=new U(1,0,0),yg=new U(0,1,0),Mg=new U(0,0,1),Sg={type:"added"},p1={type:"removed"},Yo={type:"childadded",child:null},Hd={type:"childremoved",child:null},Gd=!0,Vd=!0,qn=class r extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new _i,n=new Xn,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new re}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Gd,this.matrixWorldAutoUpdate=Vd,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(vg,t)}rotateY(t){return this.rotateOnAxis(yg,t)}rotateZ(t){return this.rotateOnAxis(Mg,t)}translateOnAxis(t,e){return xg.copy(t).applyQuaternion(this.quaternion),this.position.add(xg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vg,t)}translateY(t){return this.translateOnAxis(yg,t)}translateZ(t){return this.translateOnAxis(Mg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hh.copy(t):hh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(ul,hh,this.up):Yr.lookAt(hh,ul,this.up),this.quaternion.setFromRotationMatrix(Yr),i&&(Yr.extractRotation(i.matrixWorld),qo.setFromRotationMatrix(Yr),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sg),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p1),Hd.child=t,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sg),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,t,f1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,d1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vd=t}};qn.DEFAULT_UP=new U(0,1,0);var Qt=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m1={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},D_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},no={h:0,s:0,l:0};function Wd(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Xp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Wd(o,s,t+1/3),this.g=Wd(o,s,t),this.b=Wd(o,s,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=ri){function n(s){s!==void 0&&parseFloat(s)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let n=D_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return xe.workingToColorSpace(Vn.copy(this),t),Math.round(ce(Vn.r*255,0,255))*65536+Math.round(ce(Vn.g*255,0,255))*256+Math.round(ce(Vn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,i=Vn.g,s=Vn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=ri){xe.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,i=Vn.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+e,tr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tr),t.getHSL(no),tr.s===0&&(tr.h=no.h),no.s===0&&(no.h=tr.h);let n=vl(tr.h,no.h,e),i=vl(tr.s,no.s,e),s=vl(tr.l,no.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new $t;$t.NAMES=D_;var ao=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},er=new U,Zr=new U,Xd=new U,Jr=new U,Zo=new U,Jo=new U,bg=new U,qd=new U,Yd=new U,Zd=new U,Jd=new Fe,$d=new Fe,Kd=new Fe,Al=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),er.subVectors(t,e),i.cross(er);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){er.subVectors(i,e),Zr.subVectors(n,e),Xd.subVectors(t,e);let o=er.dot(er),a=er.dot(Zr),l=er.dot(Xd),c=Zr.dot(Zr),h=Zr.dot(Xd),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jr)===null?!1:Jr.x>=0&&Jr.y>=0&&Jr.x+Jr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Jr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jr.x),l.addScaledVector(o,Jr.y),l.addScaledVector(a,Jr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Jd.setScalar(0),$d.setScalar(0),Kd.setScalar(0),Jd.fromBufferAttribute(t,e),$d.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jd,s.x),o.addScaledVector($d,s.y),o.addScaledVector(Kd,s.z),o}static isFrontFacing(t,e,n,i){return er.subVectors(n,e),Zr.subVectors(t,e),er.cross(Zr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return er.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),er.cross(Zr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Zo.subVectors(i,n),Jo.subVectors(s,n),qd.subVectors(t,n);let l=Zo.dot(qd),c=Jo.dot(qd);if(l<=0&&c<=0)return e.copy(n);Yd.subVectors(t,i);let h=Zo.dot(Yd),f=Jo.dot(Yd);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Zo,o);Zd.subVectors(t,s);let u=Zo.dot(Zd),p=Jo.dot(Zd);if(p>=0&&u<=p)return e.copy(s);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Jo,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return bg.subVectors(s,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(bg,a);let _=1/(m+g+d);return o=g*_,a=d*_,e.copy(n).addScaledVector(Zo,o).addScaledVector(Jo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},br=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nr):nr.fromBufferAttribute(s,o),nr.applyMatrix4(t.matrixWorld),this.expandByPoint(nr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uh.copy(n.boundingBox)),uh.applyMatrix4(t.matrixWorld),this.union(uh)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,nr),nr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fl),fh.subVectors(this.max,fl),$o.subVectors(t.a,fl),Ko.subVectors(t.b,fl),Qo.subVectors(t.c,fl),!Qd(g1,$o,Ko,Qo,fh)))return!1;Ms.subVectors(Ko,$o),Ss.subVectors(Qo,Ko),io.subVectors($o,Qo);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-io.z,io.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,io.z,0,-io.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-io.y,io.x,0];return Qd(e,$o,Ko,Qo,fh)?(dh.crossVectors(Ms,Ss),e=[dh.x,dh.y,dh.z],Qd(e,$o,Ko,Qo,fh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($r),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$r=[new U,new U,new U,new U,new U,new U,new U,new U],nr=new U,uh=new br,$o=new U,Ko=new U,Qo=new U,Ms=new U,Ss=new U,io=new U,fl=new U,fh=new U,dh=new U,ro=new U,g1=[1,0,0,0,1,0,0,0,1];function Qd(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ro.fromArray(r,s);let a=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),l=t.dot(ro),c=e.dot(ro),h=n.dot(ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new U,ph=new ct,_1=0,Li=class extends Sr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=w_,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?qp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ph.fromBufferAttribute(this,e),ph.applyMatrix3(t),this.setXY(e,ph.x,ph.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):I_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):L_(t,this.array)}};var fa=class extends Li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends Li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Li{constructor(t,e,n){super(new Float32Array(t),e,n)}},x1=new br,dl=new U,jd=new U,Ts=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):x1.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dl.subVectors(t,this.center);let e=dl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(dl,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dl.copy(t.center).add(jd)),this.expandByPoint(dl.copy(t.center).sub(jd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},v1=0,Wi=new ve,tp=new qn,jo=new U,Ii=new br,pl=new br,gr=new U,mh=new U,gh=new U,on=class r extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gy(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,n){return Wi.makeTranslation(t,e,n),this.applyMatrix4(Wi),this}scale(t,e,n){return Wi.makeScale(t,e,n),this.applyMatrix4(Wi),this}lookAt(t){return tp.lookAt(t),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(mh.addVectors(this.boundingBox.min,Ii.min),gh.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(mh),this.boundingBox.expandByPoint(gh)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];pl.setFromBufferAttribute(a),this.morphTargetsRelative?(mh.addVectors(Ii.min,pl.min),gh.addVectors(Ii.max,pl.max),Ii.expandByPoint(mh),Ii.expandByPoint(gh)):(Ii.expandByPoint(pl.min),Ii.expandByPoint(pl.max))}Ii.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)gr.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(gr));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gr.fromBufferAttribute(a,c),l&&(jo.fromBufferAttribute(t,c),gr.add(jo)),i=Math.max(i,n.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Li(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let h=new U,f=new U,d=new U,u=new ct,p=new ct,g=new ct,m=new U,_=new U;function v(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,D),f.sub(h),d.sub(h),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),a[R].add(m),a[A].add(m),a[D].add(m),l[R].add(_),l[A].add(_),l[D].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let D=M[R],L=D.start,N=D.count;for(let B=L,H=Math.min(t.count,L+N);B<H;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new U,T=new U,b=new U,x=new U;function S(R){b.fromBufferAttribute(i,R),x.copy(b);let A=a[R];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,A);let L=T.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gr.fromBufferAttribute(t,e),gr.normalize(),t.setXYZ(e,gr.x,gr.y,gr.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let _=0;_<h;_++)d[p++]=c[u++]}return new Li(d,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ep=new U,y1=new U,M1=new re,ir=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ep.subVectors(n,e).cross(y1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ep),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M1.getNormalMatrix(t),i=this.coplanarPoint(ep).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S1=0,Tr=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=Sa,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bp,this.blendDst=Tp,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bh,this.stencilZFail=Bh,this.stencilZPass=Bh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ir().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kr=new U,np=new U,_h=new U,xh=new U,Rl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kr.copy(this.origin).addScaledVector(this.direction,e),Kr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){np.copy(t).add(e).multiplyScalar(.5),_h.copy(e).sub(t).normalize(),xh.copy(this.origin).sub(np);let s=t.distanceTo(e)*.5,o=-this.direction.dot(_h),a=xh.dot(this.direction),l=-xh.dot(_h),c=xh.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=s*h,f>=0)if(d>=-p)if(d<=p){let g=1/h;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(np).addScaledVector(_h,d),u}intersectSphere(t,e){if(t.radius<0)return null;Kr.subVectors(t.center,this.origin);let n=Kr.dot(this.direction),i=Kr.dot(Kr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kr)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,_=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(h),x,S,R,A,D,L,N,B,H,q,z,K;if(y>=T&&y>=b?(R=l,L=f,H=p,K=_,l>=0?(x=c,S=h,A=d,D=u,N=g,B=m,q=v,z=M):(x=h,S=c,A=u,D=d,N=m,B=g,q=M,z=v)):T>=b?(R=c,L=d,H=g,K=v,c>=0?(x=h,S=l,A=u,D=f,N=m,B=p,q=M,z=_):(x=l,S=h,A=f,D=u,N=p,B=m,q=_,z=M)):(R=h,L=u,H=m,K=M,h>=0?(x=l,S=c,A=f,D=d,N=p,B=g,q=_,z=v):(x=c,S=l,A=d,D=f,N=g,B=p,q=v,z=_)),R===0)return null;let X=x/R,P=S/R,ht=1/R,bt=A-X*L,Vt=D-P*L,Z=N-X*H,_t=B-P*H,wt=q-X*K,Ct=z-P*K,yt=wt*_t-Ct*Z,Dt=bt*Ct-Vt*wt,be=Z*Vt-_t*bt;if(i){if(yt<0||Dt<0||be<0)return null}else if((yt<0||Dt<0||be<0)&&(yt>0||Dt>0||be>0))return null;let Nt=yt+Dt+be;if(Nt===0)return null;let Wt=ht*(yt*L+Dt*H+be*K);return(Nt>0?Wt<0:Wt>0)?null:this.at(Wt/Nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tg=new ve,so=new Rl,vh=new Ts,Eg=new U,yh=new U,Mh=new U,Sh=new U,wg=new U,Ag=new U,Rg=new U,bh=new ct,Th=new ct,Eh=new ct,ip=new Fe,wh=new Fe,Cg=new U,Ah=new U,ge=class extends qn{constructor(t=new on,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){wh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(ip.fromBufferAttribute(o[c],e),a?wh.addScaledVector(ip,f):wh.addScaledVector(ip.sub(n),f))}n.add(wh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vh.copy(n.boundingSphere),vh.applyMatrix4(s),so.copy(t.ray).recast(t.near),!(vh.containsPoint(so.origin)===!1&&(so.intersectSphere(vh,Eg)===null||so.origin.distanceToSquared(Eg)>(t.far-t.near)**2))&&(Tg.copy(s).invert(),so.copy(t.ray).applyMatrix4(Tg),!(n.boundingBox!==null&&so.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=o[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,T=M;y<T;y+=3){let b=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=Rh(this,_,t,n,c,h,f,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Rh(this,o,t,n,c,h,f,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=o[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,T=M;y<T;y+=3){let b=y,x=y+1,S=y+2;i=Rh(this,_,t,n,c,h,f,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let v=m,M=m+1,y=m+2;i=Rh(this,o,t,n,c,h,f,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function b1(r,t,e,n,i,s,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ls,a),l===null)return null;Ah.copy(a),Ah.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ah);return c<e.near||c>e.far?null:{distance:c,point:Ah.clone(),object:r}}function Rh(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,yh),r.getVertexAttribute("position",l,Mh),r.getVertexAttribute("position",c,Sh);let h=b1(r,t,e,n,yh,Mh,Sh,Cg);if(h){let f=new U;Al.getBarycoord(Cg,yh,Mh,Sh,f),i&&(r.getVertexAttribute("uv",a,bh),r.getVertexAttribute("uv",l,Th),r.getVertexAttribute("uv",c,Eh),h.uv=new ct().addScaledVector(bh,f.x).addScaledVector(Th,f.y).addScaledVector(Eh,f.z)),s&&(r.getVertexAttribute("uv1",a,bh),r.getVertexAttribute("uv1",l,Th),r.getVertexAttribute("uv1",c,Eh),h.uv1=new ct().addScaledVector(bh,f.x).addScaledVector(Th,f.y).addScaledVector(Eh,f.z)),o&&(r.getVertexAttribute("normal",a,wg),r.getVertexAttribute("normal",l,Ag),r.getVertexAttribute("normal",c,Rg),h.normal=new U().addScaledVector(wg,f.x).addScaledVector(Ag,f.y).addScaledVector(Rg,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Al.getNormal(yh,Mh,Sh,d.normal),h.face=d,h.barycoord=f}return h}var Cl=class extends oi{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ke,h=Ke,f,d){super(null,o,a,l,c,h,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends Li{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new ve,Pg=new ve,Ch=[],Ig=new br,T1=new ve,ml=new ge,gl=new Ts,xi=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new br),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),Ig.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(Ig)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),gl.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(gl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(n),t.ray.intersectsSphere(gl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ta),Pg.multiplyMatrices(n,ta),ml.matrixWorld=Pg,ml.raycast(t,Ch);for(let o=0,a=Ch.length;o<a;o++){let l=Ch[o];l.instanceId=s,l.object=this,e.push(l)}Ch.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(i*this.count),i,this.count,Tu,ci));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oo=new Ts,E1=new ct(.5,.5),Ph=new U,Es=class{constructor(t=new ir,e=new ir,n=new ir,i=new ir,s=new ir,o=new ir){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],p=s[8],g=s[9],m=s[10],_=s[11],v=s[12],M=s[13],y=s[14],T=s[15];if(i[0].setComponents(c-o,u-h,_-p,T-v).normalize(),i[1].setComponents(c+o,u+h,_+p,T+v).normalize(),i[2].setComponents(c+a,u+f,_+g,T+M).normalize(),i[3].setComponents(c-a,u-f,_-g,T-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,u-d,_-m,T-y).normalize();else if(i[4].setComponents(c-l,u-d,_-m,T-y).normalize(),e===Xi)i[5].setComponents(c+l,u+d,_+m,T+y).normalize();else if(e===oa)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(t){oo.center.set(0,0,0);let e=E1.distanceTo(t.center);return oo.radius=.7071067811865476+e,oo.applyMatrix4(t.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ph.x=i.normal.x>0?t.max.x:t.min.x,Ph.y=i.normal.y>0?t.max.y:t.min.y,Ph.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ph)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lg=new ve,Qh=class r{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Lg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(Lg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Pl=class extends oi{constructor(t=[],e=ts,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Il=class extends oi{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jr=class extends oi{constructor(t,e,n=sr,i,s,o,a=Ke,l=Ke,c,h=Mr,f=1){if(h!==Mr&&h!==Pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ca(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ll=class extends jr{constructor(t,e=sr,n=ts,i,s,o=Ke,a=Ke,l,c=Mr){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dl=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class r extends on{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function p(g,m,_,v,M,y,T,b,x,S,R){let A=y/x,D=T/S,L=y/2,N=T/2,B=b/2,H=x+1,q=S+1,z=0,K=0,X=new U;for(let P=0;P<q;P++){let ht=P*D-N;for(let bt=0;bt<H;bt++){let Vt=bt*A-L;X[g]=Vt*v,X[m]=ht*M,X[_]=B,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[_]=b>0?1:-1,h.push(X.x,X.y,X.z),f.push(bt/x),f.push(1-P/S),z+=1}}for(let P=0;P<S;P++)for(let ht=0;ht<x;ht++){let bt=d+ht+H*P,Vt=d+ht+H*(P+1),Z=d+(ht+1)+H*(P+1),_t=d+(ht+1)+H*P;l.push(bt,Vt,_t),l.push(Vt,Z,_t),K+=6}a.addGroup(u,K,R),u+=K,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ws=class r extends on{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class r extends on{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,g=[],m=n/2,_=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function v(){let y=new U,T=new U,b=0,x=(e-t)/n;for(let S=0;S<=s;S++){let R=[],A=S/s,D=A*(e-t)+t;for(let L=0;L<=i;L++){let N=L/i,B=N*l+a,H=Math.sin(B),q=Math.cos(B);T.x=D*H,T.y=-A*n+m,T.z=D*q,f.push(T.x,T.y,T.z),y.set(H,x,q).normalize(),d.push(y.x,y.y,y.z),u.push(N,1-A),R.push(p++)}g.push(R)}for(let S=0;S<i;S++)for(let R=0;R<s;R++){let A=g[R][S],D=g[R+1][S],L=g[R+1][S+1],N=g[R][S+1];(t>0||R!==0)&&(h.push(A,D,N),b+=3),(e>0||R!==s-1)&&(h.push(D,L,N),b+=3)}c.addGroup(_,b,0),_+=b}function M(y){let T=p,b=new ct,x=new U,S=0,R=y===!0?t:e,A=y===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),p++;let D=p;for(let L=0;L<=i;L++){let B=L/i*l+a,H=Math.cos(B),q=Math.sin(B);x.x=R*q,x.y=m*A,x.z=R*H,f.push(x.x,x.y,x.z),d.push(0,A,0),b.x=H*.5+.5,b.y=q*.5*A+.5,u.push(b.x,b.y),p++}for(let L=0;L<i;L++){let N=T+L,B=D+L;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rr=class r extends yn{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jh=class r extends on{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(s.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new U,y=new U,T=new U;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],y),u(e[b+2],T),l(M,y,T,v)}function l(v,M,y,T){let b=T+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let R=v.clone().lerp(y,S/b),A=M.clone().lerp(y,S/b),D=b-S;for(let L=0;L<=D;L++)L===0&&S===b?x[S][L]=R:x[S][L]=R.clone().lerp(A,L/D)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[S][A+1]),d(x[S+1][A]),d(x[S][A])):(d(x[S][A+1]),d(x[S+1][A+1]),d(x[S+1][A]))}}function c(v){let M=new U;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let v=new U;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let y=m(v)/2/Math.PI+.5,T=_(v)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],T=o[v+4],b=Math.max(M,y,T),x=Math.min(M,y,T);b>.9&&x<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function u(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new U,M=new U,y=new U,T=new U,b=new ct,x=new ct,S=new ct;for(let R=0,A=0;R<s.length;R+=9,A+=6){v.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),b.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),T.copy(v).add(M).add(y).divideScalar(3);let D=m(T);g(b,A+0,v,D),g(x,A+2,M,D),g(S,A+4,y,D)}}function g(v,M,y,T){T<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],s=[],o=[],a=new U,l=new ve;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ce(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(ce(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Di{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tu=class extends ma{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Dg=new U,Ng=new U,rp=new Yp,sp=new Yp,op=new Yp,ga=class extends Di{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ng.subVectors(i[0],i[1]).add(i[0]),c=Ng);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Dg.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Dg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),rp.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,g,m),sp.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,g,m),op.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(rp.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),sp.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),op.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(rp.calc(l),sp.calc(l),op.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ug(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function w1(r,t){let e=1-r;return e*e*t}function A1(r,t){return 2*(1-r)*r*t}function R1(r,t){return r*r*t}function yl(r,t,e,n){return w1(r,t)+A1(r,e)+R1(r,n)}function C1(r,t){let e=1-r;return e*e*e*t}function P1(r,t){let e=1-r;return 3*e*e*r*t}function I1(r,t){return 3*(1-r)*r*r*t}function L1(r,t){return r*r*r*t}function Ml(r,t,e,n,i){return C1(r,t)+P1(r,e)+I1(r,n)+L1(r,i)}var Nl=class extends Di{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ml(t,i.x,s.x,o.x,a.x),Ml(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eu=class extends Di{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ml(t,i.x,s.x,o.x,a.x),Ml(t,i.y,s.y,o.y,a.y),Ml(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends Di{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nu=class extends Di{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Di{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(yl(t,i.x,s.x,o.x),yl(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Di{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(yl(t,i.x,s.x,o.x),yl(t,i.y,s.y,o.y),yl(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Ug(a,l.x,c.x,h.x,f.x),Ug(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:ga,CubicBezierCurve:Nl,CubicBezierCurve3:eu,EllipseCurve:ma,LineCurve:Ul,LineCurve3:nu,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:Fl,SplineCurve:Er}),ru=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new iu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},lo=class extends ru{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ul(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ol(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Nl(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new ma(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ni=class extends lo{constructor(t){super(t),this.uuid=_o(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new lo().fromJSON(i))}return this}};function D1(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=N_(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=B1(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let h=a,f=l;for(let d=e;d<i;d+=e){let u=r[d],p=r[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Bl(s,o,e,a,l,c,0),o}function N_(r,t,e,n,i){let s;if(i===J1(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Og(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Og(o/n|0,r[o],r[o+1],s);return s&&_a(s,s.next)&&(kl(s),s=s.next),s}function co(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||$e(e.prev,e,e.next)===0)){if(kl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bl(r,t,e,n,i,s,o){if(!r)return;!o&&s&&V1(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?U1(r,n,i,s):N1(r)){t.push(l.i,r.i,c.i),kl(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=O1(co(r),t),Bl(r,t,e,n,i,s,2)):o===2&&F1(r,t,e,n,i,s):Bl(co(r),t,e,n,i,s,1);break}}}function N1(r){let t=r.prev,e=r,n=r.next;if($e(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),f=Math.min(a,l,c),d=Math.max(i,s,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&_l(i,a,s,l,o,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U1(r,t,e,n){let i=r.prev,s=r,o=r.next;if($e(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,f=s.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),g=Math.max(a,l,c),m=Math.max(h,f,d),_=fp(u,p,t,e,n),v=fp(g,m,t,e,n),M=r.prevZ,y=r.nextZ;for(;M&&M.z>=_&&y&&y.z<=v;){if(M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&_l(a,h,l,f,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&_l(a,h,l,f,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&_l(a,h,l,f,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&_l(a,h,l,f,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function O1(r,t){let e=r;do{let n=e.prev,i=e.next.next;!_a(n,i)&&O_(n,e,e.next,i)&&zl(n,i)&&zl(i,n)&&(t.push(n.i,e.i,i.i),kl(e),kl(e.next),e=r=i),e=e.next}while(e!==r);return co(e)}function F1(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q1(o,a)){let l=F_(o,a);o=co(o,o.next),l=co(l,l.next),Bl(o,t,e,n,i,s,0),Bl(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function B1(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=N_(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(X1(c))}i.sort(z1);for(let s=0;s<i.length;s++)e=k1(i[s],e);return e}function z1(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function k1(r,t){let e=H1(r,t);if(!e)return t;let n=F_(e,r);return co(n,n.next),co(e,e.next)}function H1(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(_a(r,e))return e;do{if(_a(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&U_(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);zl(e,r)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&G1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function G1(r,t){return $e(r.prev,r,t.prev)<0&&$e(t.next,r,r.next)<0}function V1(r,t,e,n){let i=r;do i.z===0&&(i.z=fp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,W1(i)}function W1(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function fp(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function X1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function U_(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function _l(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&U_(r,t,e,n,i,s,o,a)}function q1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Y1(r,t)&&(zl(r,t)&&zl(t,r)&&Z1(r,t)&&($e(r.prev,r,t.prev)||$e(r,t.prev,t))||_a(r,t)&&$e(r.prev,r,r.next)>0&&$e(t.prev,t,t.next)>0)}function $e(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function _a(r,t){return r.x===t.x&&r.y===t.y}function O_(r,t,e,n){let i=Lh($e(r,t,e)),s=Lh($e(r,t,n)),o=Lh($e(e,n,r)),a=Lh($e(e,n,t));return!!(i!==s&&o!==a||i===0&&Ih(r,e,t)||s===0&&Ih(r,n,t)||o===0&&Ih(e,r,n)||a===0&&Ih(e,t,n))}function Ih(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Lh(r){return r>0?1:r<0?-1:0}function Y1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&O_(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function zl(r,t){return $e(r.prev,r,r.next)<0?$e(r,t,r.next)>=0&&$e(r,r.prev,t)>=0:$e(r,t,r.prev)<0||$e(r,r.next,t)<0}function Z1(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function F_(r,t){let e=dp(r.i,r.x,r.y),n=dp(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Og(r,t,e,n){let i=dp(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function kl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function dp(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var pp=class{static triangulate(t,e,n=2){return D1(t,e,n)}},yr=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Fg(t),Bg(n,t);let o=t.length;e.forEach(Fg);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Bg(n,e[l]);let a=pp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Fg(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Bg(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var wr=class r extends on{constructor(t=new Ni([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:$1,M,y=!1,T,b,x,S;if(_){M=_.getSpacedPoints(h),y=!0,d=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,tt),b=new U,x=new U,S=new U}d||(m=0,u=0,p=0,g=0);let R=a.extractPoints(c),A=R.shape,D=R.holes;!yr.isClockWise(A)&&(A=A.reverse());for(let tt=0,mt=D.length;tt<mt;tt++){let ft=D[tt];yr.isClockWise(ft)&&(D[tt]=ft.reverse())}function N(tt){let ft=10000000000000001e-36,k=tt[0];for(let vt=1;vt<=tt.length;vt++){let Xt=vt%tt.length,Ot=tt[Xt],kt=Ot.x-k.x,ie=Ot.y-k.y,ae=kt*kt+ie*ie,O=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(k.x),Math.abs(k.y)),ue=ft*O*O;if(ae<=ue){tt.splice(Xt,1),vt--;continue}k=Ot}}N(A),D.forEach(N);let B=D.length,H=A;for(let tt=0;tt<B;tt++){let mt=D[tt];A=A.concat(mt)}function q(tt,mt,ft){return mt||Zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,ft)}let z=A.length;function K(tt,mt,ft){let k,vt,Xt,Ot=tt.x-mt.x,kt=tt.y-mt.y,ie=ft.x-tt.x,ae=ft.y-tt.y,O=Ot*Ot+kt*kt,ue=Ot*ae-kt*ie;if(Math.abs(ue)>Number.EPSILON){let ee=Math.sqrt(O),Kt=Math.sqrt(ie*ie+ae*ae),gt=mt.x-kt/ee,Me=mt.y+Ot/ee,Ht=ft.x-ae/Kt,Yt=ft.y+ie/Kt,C=((Ht-gt)*ae-(Yt-Me)*ie)/(Ot*ae-kt*ie);k=gt+Ot*C-tt.x,vt=Me+kt*C-tt.y;let E=k*k+vt*vt;if(E<=2)return new ct(k,vt);Xt=Math.sqrt(E/2)}else{let ee=!1;Ot>Number.EPSILON?ie>Number.EPSILON&&(ee=!0):Ot<-Number.EPSILON?ie<-Number.EPSILON&&(ee=!0):Math.sign(kt)===Math.sign(ae)&&(ee=!0),ee?(k=-kt,vt=Ot,Xt=Math.sqrt(O)):(k=Ot,vt=kt,Xt=Math.sqrt(O/2))}return new ct(k/Xt,vt/Xt)}let X=[];for(let tt=0,mt=H.length,ft=mt-1,k=tt+1;tt<mt;tt++,ft++,k++)ft===mt&&(ft=0),k===mt&&(k=0),X[tt]=K(H[tt],H[ft],H[k]);let P=[],ht,bt=X.concat();for(let tt=0,mt=B;tt<mt;tt++){let ft=D[tt];ht=[];for(let k=0,vt=ft.length,Xt=vt-1,Ot=k+1;k<vt;k++,Xt++,Ot++)Xt===vt&&(Xt=0),Ot===vt&&(Ot=0),ht[k]=K(ft[k],ft[Xt],ft[Ot]);P.push(ht),bt=bt.concat(ht)}let Vt;if(m===0)Vt=yr.triangulateShape(H,D);else{let tt=[],mt=[];for(let ft=0;ft<m;ft++){let k=ft/m,vt=u*Math.cos(k*Math.PI/2),Xt=p*Math.sin(k*Math.PI/2)+g;for(let Ot=0,kt=H.length;Ot<kt;Ot++){let ie=q(H[Ot],X[Ot],Xt);Dt(ie.x,ie.y,-vt),k===0&&tt.push(ie)}for(let Ot=0,kt=B;Ot<kt;Ot++){let ie=D[Ot];ht=P[Ot];let ae=[];for(let O=0,ue=ie.length;O<ue;O++){let ee=q(ie[O],ht[O],Xt);Dt(ee.x,ee.y,-vt),k===0&&ae.push(ee)}k===0&&mt.push(ae)}}Vt=yr.triangulateShape(tt,mt)}let Z=Vt.length,_t=p+g;for(let tt=0;tt<z;tt++){let mt=d?q(A[tt],bt[tt],_t):A[tt];y?(x.copy(T.normals[0]).multiplyScalar(mt.x),b.copy(T.binormals[0]).multiplyScalar(mt.y),S.copy(M[0]).add(x).add(b),Dt(S.x,S.y,S.z)):Dt(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<z;mt++){let ft=d?q(A[mt],bt[mt],_t):A[mt];y?(x.copy(T.normals[tt]).multiplyScalar(ft.x),b.copy(T.binormals[tt]).multiplyScalar(ft.y),S.copy(M[tt]).add(x).add(b),Dt(S.x,S.y,S.z)):Dt(ft.x,ft.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let mt=tt/m,ft=u*Math.cos(mt*Math.PI/2),k=p*Math.sin(mt*Math.PI/2)+g;for(let vt=0,Xt=H.length;vt<Xt;vt++){let Ot=q(H[vt],X[vt],k);Dt(Ot.x,Ot.y,f+ft)}for(let vt=0,Xt=D.length;vt<Xt;vt++){let Ot=D[vt];ht=P[vt];for(let kt=0,ie=Ot.length;kt<ie;kt++){let ae=q(Ot[kt],ht[kt],k);y?Dt(ae.x,ae.y+M[h-1].y,M[h-1].x+ft):Dt(ae.x,ae.y,f+ft)}}}wt(),Ct();function wt(){let tt=i.length/3;if(d){let mt=0,ft=z*mt;for(let k=0;k<Z;k++){let vt=Vt[k];be(vt[2]+ft,vt[1]+ft,vt[0]+ft)}mt=h+m*2,ft=z*mt;for(let k=0;k<Z;k++){let vt=Vt[k];be(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let mt=0;mt<Z;mt++){let ft=Vt[mt];be(ft[2],ft[1],ft[0])}for(let mt=0;mt<Z;mt++){let ft=Vt[mt];be(ft[0]+z*h,ft[1]+z*h,ft[2]+z*h)}}n.addGroup(tt,i.length/3-tt,0)}function Ct(){let tt=i.length/3,mt=0;yt(H,mt),mt+=H.length;for(let ft=0,k=D.length;ft<k;ft++){let vt=D[ft];yt(vt,mt),mt+=vt.length}n.addGroup(tt,i.length/3-tt,1)}function yt(tt,mt){let ft=tt.length;for(;--ft>=0;){let k=ft,vt=ft-1;vt<0&&(vt=tt.length-1);for(let Xt=0,Ot=h+m*2;Xt<Ot;Xt++){let kt=z*Xt,ie=z*(Xt+1),ae=mt+k+kt,O=mt+vt+kt,ue=mt+vt+ie,ee=mt+k+ie;Nt(ae,O,ue,ee)}}}function Dt(tt,mt,ft){l.push(tt),l.push(mt),l.push(ft)}function be(tt,mt,ft){Wt(tt),Wt(mt),Wt(ft);let k=i.length/3,vt=v.generateTopUV(n,i,k-3,k-2,k-1);Ut(vt[0]),Ut(vt[1]),Ut(vt[2])}function Nt(tt,mt,ft,k){Wt(tt),Wt(mt),Wt(k),Wt(mt),Wt(ft),Wt(k);let vt=i.length/3,Xt=v.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Ut(Xt[0]),Ut(Xt[1]),Ut(Xt[3]),Ut(Xt[1]),Ut(Xt[2]),Ut(Xt[3])}function Wt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Ut(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return K1(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new iu[i.type]().fromJSON(i)),new r(n,t.options)}},$1={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(s,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],g=t[s*3],m=t[s*3+1],_=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(d,1-p),new ct(g,1-_)]:[new ct(a,1-l),new ct(h,1-f),new ct(u,1-p),new ct(m,1-_)]}};function K1(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ho=class r extends jh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},As=class r extends on{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ce(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,d=new ct,u=new U,p=new U,g=new U,m=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-m,u.z=_*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-m,u.z=_*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),T=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*T,o.push(f.x,f.y,f.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let x=l[3*b+0]*y,S=l[3*b+1],R=l[3*b+0]*T;c.push(x,S,R)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,T=y,b=y+t.length,x=y+t.length+1,S=y+1;s.push(T,b,S),s.push(x,S,b)}this.setIndex(s),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Yi=class r extends on{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let v=_*d-o;for(let M=0;M<c;M++){let y=M*f-s;p.push(y,-v,0),g.push(0,0,1),m.push(M/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let M=v+c*_,y=v+c*(_+1),T=v+1+c*(_+1),b=v+1+c*_;u.push(M,y,b),u.push(y,T,b)}this.setIndex(u),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},xa=class r extends on{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new U,p=new ct;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let _=s+m/n*o;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let _=0;_<n;_++){let v=_+m,M=v,y=v+n+1,T=v+n+2,b=v+1;a.push(M,y,b),a.push(y,T,b)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hl=class r extends on{constructor(t=new Ni([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(i,3)),this.setAttribute("normal",new se(s,3)),this.setAttribute("uv",new se(o,2));function c(h){let f=i.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;yr.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,_=p.length;m<_;m++){let v=p[m];yr.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=yr.triangulateShape(u,p);for(let m=0,_=p.length;m<_;m++){let v=p[m];u=u.concat(v)}for(let m=0,_=u.length;m<_;m++){let v=u[m];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,_=g.length;m<_;m++){let v=g[m],M=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(M,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Q1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function Q1(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Rs=class r extends on{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,d=new U,u=[],p=[],g=[],m=[];for(let _=0;_<=n;_++){let v=[],M=_/n,y=o+M*a,T=t*Math.cos(y),b=Math.sqrt(t*t-T*T),x=0;_===0&&o===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=i+R*s;f.x=-b*Math.cos(A),f.y=T,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(R+x,1-M),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let M=h[_][v+1],y=h[_][v],T=h[_+1][v],b=h[_+1][v+1];(_!==0||o>0)&&u.push(M,y,b),(_!==n-1||l<Math.PI)&&u.push(y,T,b)}this.setIndex(u),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vi=class r extends on{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new U,u=new U,p=new U;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let _=0;_<=i;_++){let v=_/i*s;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(_/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let _=(i+1)*g+m-1,v=(i+1)*(g-1)+m-1,M=(i+1)*(g-1)+m,y=(i+1)*g+m;l.push(_,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gl=class r extends on{constructor(t=new Fl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ct,h=new U,f=[],d=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function g(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),v(),_()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],T=o.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*T.x,l.y=R*y.y+S*T.y,l.z=R*y.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function _(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let T=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;p.push(T,b,S),p.push(b,x,S)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new iu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Vl=class extends Tr{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function vo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(zg(i))i.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(zg(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Yn(r){let t={};for(let e=0;e<r.length;e++){let n=vo(r[e]);for(let i in n)t[i]=n[i]}return t}function zg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function j1(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var B_={clone:vo,merge:Yn},tM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ar=class extends Tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tM,this.fragmentShader=eM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},su=class extends Ar{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends Tr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wl=class extends Tr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ou=class extends Tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},au=class extends Tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Dh(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Cs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lu=class extends Cs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cp,endingEnd:cp}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hp:s=t,a=2*e-n;break;case up:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hp:o=t,l=2*n-e;break;case up:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,_=-d*m+2*d*g-d*p,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,M=(-1-u)*m+(1.5+u)*g+.5*p,y=u*m-u*g;for(let T=0;T!==a;++T)s[T]=_*o[h+T]+v*o[c+T]+M*o[l+T]+y*o[f+T];return s}},cu=class extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},hu=class extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},uu=class extends Cs{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=u*d+p*2,v=f[_],M=f[_+1],y=t*d+p*2,T=h[y],b=h[y+1],x=iM(n,e,v,T,i);s[p]=z_(x,g,M,b,m)}return s}};function z_(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function nM(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function iM(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=z_(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=nM(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ui=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Dh(t.settings)&&(n.settings={inTangents:ea(t.settings.inTangents,Array),outTangents:ea(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sl:e=this.InterpolantFactoryMethodDiscrete;break;case Zh:e=this.InterpolantFactoryMethodLinear;break;case Fh:e=this.InterpolantFactoryMethodSmooth;break;case lp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sl;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return Fh;case this.InterpolantFactoryMethodBezier:return lp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Dh(this.settings)&&(kg(this.settings.inTangents,t),kg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Dh(this.settings)&&(Hg(this.settings.inTangents,t),Hg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Wy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fh,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let g=e[f+p];if(g!==e[d+p]||g!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Dh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function kg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Hg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Zh;var Ps=class extends Ui{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Sl;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}};fu.prototype.ValueTypeName="color";var du=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}};du.prototype.ValueTypeName="number";var pu=class extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Xl=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}};Xl.prototype.ValueTypeName="quaternion";Xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Ui{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Sl;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}};mu.prototype.ValueTypeName="vector";var gu=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k_=new gu,_u=class{constructor(t){this.manager=t!==void 0?t:k_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ql=class extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ap=new ve,Gg=new U,Vg=new U,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gg),Vg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ap.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ap,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===oa||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ap)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nh=new U,Uh=new Xn,_r=new U,Zl=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nh,Uh,_r),_r.x===1&&_r.y===1&&_r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Uh,_r.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Nh,Uh,_r),_r.x===1&&_r.y===1&&_r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Uh,_r.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},bs=new U,Wg=new ct,Xg=new ct,Wn=class extends Zl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Wg,Xg),e.subVectors(Xg,Wg)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mp=class extends Yl{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},Jl=class extends va{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$l=class extends Zl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gp=class extends Yl{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kl=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var na=-90,ia=1,ya=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wn(na,ia,t,e);i.layers=this.layers,this.add(i);let s=new Wn(na,ia,t,e);s.layers=this.layers,this.add(s);let o=new Wn(na,ia,t,e);o.layers=this.layers,this.add(o);let a=new Wn(na,ia,t,e);a.layers=this.layers,this.add(a);let l=new Wn(na,ia,t,e);l.layers=this.layers,this.add(l);let c=new Wn(na,ia,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xu=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jp="\\[\\]\\.:\\/",rM=new RegExp("["+Jp+"]","g"),$p="[^"+Jp+"]",sM="[^"+Jp.replace("\\.","")+"]",oM=/((?:WC+[\/:])*)/.source.replace("WC",$p),aM=/(WCOD+)?/.source.replace("WCOD",sM),lM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$p),cM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$p),hM=new RegExp("^"+oM+aM+lM+cM+"$"),uM=["material","materials","bones","map"],Oh=["__proto__","constructor","prototype"],_p=class{constructor(t,e,n){let i=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rM,"")}static parseTrackName(t){let e=hM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);uM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oh.includes(n)||Oh.includes(e.objectIndex)||Oh.includes(i)||Oh.includes(s)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=_p;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rw=new Float32Array(1);var qg=new ve,Ql=class{constructor(t,e,n=0,i=1/0){this.ray=new Rl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qg),this}intersectObject(t,e=!0,n=[]){return xp(t,this,n,e),n.sort(Yg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)xp(t[i],this,n,e);return n.sort(Yg),n}};function Yg(r,t){return r.distance-t.distance}function xp(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)xp(s[o],t,e,!0)}}var vp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Kp(r,t,e,n){let i=fM(n);switch(e){case Bp:return r*t;case Tu:return r*t/i.components*i.byteLength;case Eu:return r*t/i.components*i.byteLength;case Ns:return r*t*2/i.components*i.byteLength;case wu:return r*t*2/i.components*i.byteLength;case zp:return r*t*3/i.components*i.byteLength;case ar:return r*t*4/i.components*i.byteLength;case Au:return r*t*4/i.components*i.byteLength;case nc:case ic:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case rc:case sc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Cu:case Iu:return Math.max(r,16)*Math.max(t,8)/4;case Ru:case Pu:return Math.max(r,8)*Math.max(t,8)/2;case Lu:case Du:case Uu:case Ou:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Nu:case oc:case Fu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ku:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case qu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ju:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case $u:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Qu:case ju:case tf:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ef:case nf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ac:case rf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fM(r){switch(r){case yi:case Np:return{byteLength:1,components:1};case ba:case Up:case or:return{byteLength:2,components:1};case Su:case bu:return{byteLength:2,components:4};case sr:case Mu:case ci:return{byteLength:4,components:1};case Op:case Fp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lx(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function vM(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,f);else{d.sort(i);let u=0;for(let p=1;p<d.length;p++){let g=d[u],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];r.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var yM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MM=`#ifdef USE_ALPHAHASH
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
#endif`,SM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,AM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RM=`#ifdef USE_BATCHING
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
#endif`,CM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,DM=`#ifdef USE_IRIDESCENCE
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
#endif`,NM=`#ifdef USE_BUMPMAP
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
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,VM=`#define PI 3.141592653589793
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
} // validated`,WM=`vec3 transformedNormal = objectNormal;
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
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JM="gl_FragColor = linearToOutputTexel( gl_FragColor );",$M=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jM=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rS=`#ifdef USE_FOG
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
#endif`,oS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,aS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,uS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gS=`PhysicalMaterial material;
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
#endif`,_S=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xS=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,TS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ES=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DS=`#if defined( USE_MORPHCOLORS )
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
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,OS=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,BS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zS=`#ifndef FLAT_SHADED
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
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GS=`#ifdef USE_NORMALMAP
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
#endif`,WS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$S=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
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
#endif`,tb=`#ifdef USE_ROUGHNESSMAP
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rb=`float getShadowMask() {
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
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,db=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vb=`varying vec2 vUv;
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
}`,Mb=`varying vec3 vWorldDirection;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`,Tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`#include <common>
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
}`,Ab=`#define DISTANCE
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
}`,Rb=`#define DISTANCE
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
}`,Pb=`uniform sampler2D tEquirect;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,Bb=`#define MATCAP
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
}`,zb=`#define NORMAL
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
}`,Hb=`#define PHONG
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
}`,Gb=`#define PHONG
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
}`,Wb=`#define STANDARD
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
}`,Xb=`#define TOON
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
}`,qb=`#define TOON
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
}`,Yb=`uniform float size;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,$b=`uniform vec3 color;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:yM,alphahash_pars_fragment:MM,alphamap_fragment:SM,alphamap_pars_fragment:bM,alphatest_fragment:TM,alphatest_pars_fragment:EM,aomap_fragment:wM,aomap_pars_fragment:AM,batching_pars_vertex:RM,batching_vertex:CM,begin_vertex:PM,beginnormal_vertex:IM,bsdfs:LM,iridescence_fragment:DM,bumpmap_pars_fragment:NM,clipping_planes_fragment:UM,clipping_planes_pars_fragment:OM,clipping_planes_pars_vertex:FM,clipping_planes_vertex:BM,color_fragment:zM,color_pars_fragment:kM,color_pars_vertex:HM,color_vertex:GM,common:VM,defaultnormal_vertex:WM,displacementmap_pars_vertex:XM,displacementmap_vertex:qM,emissivemap_fragment:YM,emissivemap_pars_fragment:ZM,colorspace_fragment:JM,colorspace_pars_fragment:$M,envmap_fragment:KM,envmap_common_pars_fragment:QM,envmap_pars_fragment:jM,envmap_pars_vertex:tS,envmap_physical_pars_fragment:uS,envmap_vertex:eS,fog_vertex:nS,fog_pars_vertex:iS,fog_fragment:rS,fog_pars_fragment:sS,gradientmap_pars_fragment:oS,lightmap_pars_fragment:aS,lights_lambert_fragment:lS,lights_lambert_pars_fragment:cS,lights_pars_begin:hS,lights_toon_fragment:fS,lights_toon_pars_fragment:dS,lights_phong_fragment:pS,lights_phong_pars_fragment:mS,lights_physical_fragment:gS,lights_physical_pars_fragment:_S,lights_fragment_begin:xS,lights_fragment_maps:vS,lights_fragment_end:yS,lightprobes_pars_fragment:MS,logdepthbuf_fragment:SS,logdepthbuf_pars_fragment:bS,logdepthbuf_pars_vertex:TS,logdepthbuf_vertex:ES,map_fragment:wS,map_pars_fragment:AS,map_particle_fragment:RS,map_particle_pars_fragment:CS,metalnessmap_fragment:PS,metalnessmap_pars_fragment:IS,morphinstance_vertex:LS,morphcolor_vertex:DS,morphnormal_vertex:NS,morphtarget_pars_vertex:US,morphtarget_vertex:OS,normal_fragment_begin:FS,normal_fragment_maps:BS,normal_pars_fragment:zS,normal_pars_vertex:kS,normal_vertex:HS,normalmap_pars_fragment:GS,clearcoat_normal_fragment_begin:VS,clearcoat_normal_fragment_maps:WS,clearcoat_pars_fragment:XS,iridescence_pars_fragment:qS,opaque_fragment:YS,packing:ZS,premultiplied_alpha_fragment:JS,project_vertex:$S,dithering_fragment:KS,dithering_pars_fragment:QS,roughnessmap_fragment:jS,roughnessmap_pars_fragment:tb,shadowmap_pars_fragment:eb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:rb,skinbase_vertex:sb,skinning_pars_vertex:ob,skinning_vertex:ab,skinnormal_vertex:lb,specularmap_fragment:cb,specularmap_pars_fragment:hb,tonemapping_fragment:ub,tonemapping_pars_fragment:fb,transmission_fragment:db,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:_b,worldpos_vertex:xb,background_vert:vb,background_frag:yb,backgroundCube_vert:Mb,backgroundCube_frag:Sb,cube_vert:bb,cube_frag:Tb,depth_vert:Eb,depth_frag:wb,distance_vert:Ab,distance_frag:Rb,equirect_vert:Cb,equirect_frag:Pb,linedashed_vert:Ib,linedashed_frag:Lb,meshbasic_vert:Db,meshbasic_frag:Nb,meshlambert_vert:Ub,meshlambert_frag:Ob,meshmatcap_vert:Fb,meshmatcap_frag:Bb,meshnormal_vert:zb,meshnormal_frag:kb,meshphong_vert:Hb,meshphong_frag:Gb,meshphysical_vert:Vb,meshphysical_frag:Wb,meshtoon_vert:Xb,meshtoon_frag:qb,points_vert:Yb,points_frag:Zb,shadow_vert:Jb,shadow_frag:$b,sprite_vert:Kb,sprite_frag:Qb},fc=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Pl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new li(5,5,5),s=new Ar({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:fo});s.uniforms.tEquirect.value=e;let o=new ge(i,s),a=e.minFilter;return e.minFilter===mo&&(e.minFilter=si),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},af=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ya(1,10,null),this._boxMesh=new ge(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ts||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=G_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lf(r,t,e){return new fc(r,{minFilter:mo,generateMipmaps:t,type:or,colorSpace:bl,depthBuffer:e})}function wa(r,t,e){return new Ar({name:r,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Pn,blending:fo,depthTest:!1,depthWrite:!1})}function H_(r){return wa(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G_(r){return wa(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jb=256,V_=256,tT=512,t0=class{constructor(t){this._cubeMapGenerator=new af(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(cc(6/s),16),jb),a=Math.min(2*o,V_),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lf(o,!1,!1),n.texture.minFilter=si);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=eT());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ts||t.mapping===Ds?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(cc(i),V_),tT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lf(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function eT(){return wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Lr={basic:{uniforms:Yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Yn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Yn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new $t(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Yn([It.points,It.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Yn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Yn([It.common,It.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Yn([It.sprite,It.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Yn([It.common,It.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Yn([It.lights,It.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Lr.physical={uniforms:Yn([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var sf={r:0,b:0,g:0},nT=new ve,cx=new re;cx.set(-1,0,0,0,1,0,0,0,1);function iT(r,t,e,n,i,s){let o=new $t(0),a=i===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function g(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ts||x===Ds||x===tc||x===ec)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=t.get(b)}return b}function m(T){let b=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new t0(r)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(T){let b=!1,x=g(T);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(T,b){let x=g(b);x&&x.isCubeTexture?(c===void 0&&(c=new ge(new li(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:vo(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nT.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cx),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,(h!==x||f!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ge(new Yi(2,2),new Ar({name:"BackgroundMaterial",uniforms:vo(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,b){T.getRGB(sf,Zp(r)),e.buffers.color.setClear(sf.r,sf.g,sf.b,b,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:_,addToRenderList:v,dispose:y}}function rT(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(D,L,N,B,H){let q=!1,z=f(D,B,N,L);s!==z&&(s=z,c(s.object)),q=u(D,B,N,H),q&&p(D,B,N,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(D,L,N,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function f(D,L,N,B){let H=B.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let z=D.isInstancedMesh===!0?D.id:0,K=q[z];K===void 0&&(K={},q[z]=K);let X=K[N.id];X===void 0&&(X={},K[N.id]=X);let P=X[H];return P===void 0&&(P=d(l()),X[H]=P),P}function d(D){let L=[],N=[],B=[];for(let H=0;H<e;H++)L[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function u(D,L,N,B){let H=s.attributes,q=L.attributes,z=0,K=N.getAttributes();for(let X in K)if(K[X].location>=0){let ht=H[X],bt=q[X];if(bt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function p(D,L,N,B){let H={},q=L.attributes,z=0,K=N.getAttributes();for(let X in K)if(K[X].location>=0){let ht=q[X];ht===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),H[X]=bt,z++}s.attributes=H,s.attributesNum=z,s.index=B}function g(){let D=s.newAttributes;for(let L=0,N=D.length;L<N;L++)D[L]=0}function m(D){_(D,0)}function _(D,L){let N=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;N[D]=1,B[D]===0&&(r.enableVertexAttribArray(D),B[D]=1),H[D]!==L&&(r.vertexAttribDivisor(D,L),H[D]=L)}function v(){let D=s.newAttributes,L=s.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==D[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function M(D,L,N,B,H,q,z){z===!0?r.vertexAttribIPointer(D,L,N,H,q):r.vertexAttribPointer(D,L,N,B,H,q)}function y(D,L,N,B){g();let H=B.attributes,q=N.getAttributes(),z=L.defaultAttributeValues;for(let K in q){let X=q[K];if(X.location>=0){let P=H[K];if(P===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(P=D.instanceColor)),P!==void 0){let ht=P.normalized,bt=P.itemSize,Vt=t.get(P);if(Vt===void 0)continue;let Z=Vt.buffer,_t=Vt.type,wt=Vt.bytesPerElement,Ct=_t===r.INT||_t===r.UNSIGNED_INT||P.gpuType===Mu;if(P.isInterleavedBufferAttribute){let yt=P.data,Dt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,be=P.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Nt=0;Nt<X.locationSize;Nt++)_(X.location+Nt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Nt=0;Nt<X.locationSize;Nt++)M(X.location+Nt,bt/X.locationSize,_t,ht,Dt*wt,(be+bt/X.locationSize*Nt)*wt,Ct)}else{if(P.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)_(X.location+yt,P.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let yt=0;yt<X.locationSize;yt++)M(X.location+yt,bt/X.locationSize,_t,ht,bt*wt,bt/X.locationSize*yt*wt,Ct)}}else if(z!==void 0){let ht=z[K];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(X.location,ht);break;case 3:r.vertexAttrib3fv(X.location,ht);break;case 4:r.vertexAttrib4fv(X.location,ht);break;default:r.vertexAttrib1fv(X.location,ht)}}}}v()}function T(){R();for(let D in n){let L=n[D];for(let N in L){let B=L[N];for(let H in B){let q=B[H];for(let z in q)h(q[z].object),delete q[z];delete B[H]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let N in L){let B=L[N];for(let H in B){let q=B[H];for(let z in q)h(q[z].object),delete q[z];delete B[H]}}delete n[D.id]}function x(D){for(let L in n){let N=n[L];for(let B in N){let H=N[B];if(H[D.id]===void 0)continue;let q=H[D.id];for(let z in q)h(q[z].object),delete q[z];delete H[D.id]}}}function S(D){for(let L in n){let N=n[L],B=D.isInstancedMesh===!0?D.id:0,H=N[B];if(H!==void 0){for(let q in H){let z=H[q];for(let K in z)h(z[K].object),delete z[K];delete H[q]}delete N[B],Object.keys(N).length===0&&delete n[L]}}}function R(){A(),o=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function sT(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function oT(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ar&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==ci&&!S&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:b}}function aT(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ir,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,_=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,M=v*4,y=_.clippingState||null;l.value=y,y=h(p,d,M,u);for(let T=0;T!==M;++T)y[T]=e[T];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=u+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let M=0,y=u;M!==g;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var W_=256,lT=3,cT=20,hx=256,ux=16,hT=3,uT=new U,fT=new $t,Ea=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new af(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=uT}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(fT));let m=new ya(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(W_,cc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Ds?this._setSize(t.image.length===0?W_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lf(t,!1,!1),n=Math.log2(t)-lT;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dT(),this._integrationMaterial=pT());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ux);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-hT)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hx*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mT());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function dT(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hx}u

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
	`)}function pT(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ux}},`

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
	`)}function mT(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cT}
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
	`)}function gT(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?o(d):s(d)}function s(d){if(d&&d.isTexture){let u=d.mapping;if(u===tc||u===ec)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new fc(p.height);return g.fromEquirectangularTexture(r,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===tc||u===ec,g=u===ts||u===Ds;if(p||g){let m=e.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Ea(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Ea(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===tc?d.mapping=ts:u===ec&&(d.mapping=Ds),d}function l(d){let u=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function _T(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function xT(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=s.get(p);g&&(t.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],r.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,M=m.count>=65535?da:fa,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,R=0;S<v;S+=3){let A=x[S+0],D=x[S+1],L=x[S+2];T[R++]=A,T[R++]=D,T[R++]=D,T[R++]=L,T[R++]=L,T[R++]=A}}else{_=m.version;for(let x=0,S=0;x<v;x+=3){let R=x+0,A=x+1,D=x+2;T[S++]=R,T[S++]=A,T[S++]=A,T[S++]=D,T[S++]=D,T[S++]=R}}y.version=_;let b=s.get(p);b&&t.remove(b),s.set(p,y)}function d(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return s.get(p)}function u(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function vT(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(r.drawElementsInstanced(n,d,s,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,u);let g=0;for(let m=0;m<u;m++)g+=d[m];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yT(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function MT(r,t,e){let n=new WeakMap,i=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*T*4*f),x=new wl(b,y,T,f);x.type=ci,x.needsUpdate=!0;let S=M*4;for(let A=0;A<f;A++){let D=m[A],L=_[A],N=v[A],B=y*T*4*A;for(let H=0;H<D.count;H++){let q=H*S;u===!0&&(i.fromBufferAttribute(D,H),b[B+q+0]=i.x,b[B+q+1]=i.y,b[B+q+2]=i.z,b[B+q+3]=0),p===!0&&(i.fromBufferAttribute(L,H),b[B+q+4]=i.x,b[B+q+5]=i.y,b[B+q+6]=i.z,b[B+q+7]=0),g===!0&&(i.fromBufferAttribute(N,H),b[B+q+8]=i.x,b[B+q+9]=i.y,b[B+q+10]=i.z,b[B+q+11]=N.itemSize===4?i.w:1)}}d={count:f,texture:x,size:new ct(y,T)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function ST(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bT={[Ep]:"LINEAR_TONE_MAPPING",[wp]:"REINHARD_TONE_MAPPING",[Ap]:"CINEON_TONE_MAPPING",[Rp]:"ACES_FILMIC_TONE_MAPPING",[Pp]:"AGX_TONE_MAPPING",[Ip]:"NEUTRAL_TONE_MAPPING",[Cp]:"CUSTOM_TONE_MAPPING"};function TT(r,t,e,n,i,s){let o=new ai(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new on;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let f=new su({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ge(h,f),u=new $l(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,M=[],y=!1,T=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let R=M[S];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new ai(x,S,{type:or,depthBuffer:!1,stencilBuffer:!1}),l=new ai(x,S,{type:or,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new jr(x,S),s===!0&&(c.format=Pr,c.type=go)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(x,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Cr&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return y===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=Cr,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=_,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let R=o,A=a;for(let D=0;D<M.length;D++){let L=M[D];L.enabled!==!1&&(L.render(b,A,R,S),L.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,f.defines={},xe.getTransfer(p)===Ce&&(f.defines.SRGB_TRANSFER="");let D=bT[g];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(v),b.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var fx=new oi,dx=new jr(1,1),px=new Ll(1),mx=new wl,gx=new Kh,_x=new Pl,X_=[],q_=[],Y_=new Float32Array(16),Z_=new Float32Array(9),J_=new Float32Array(4);function Aa(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=X_[i];if(s===void 0&&(s=new Float32Array(i),X_[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Mn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Sn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function hf(r,t){let e=q_[t];e===void 0&&(e=new Int32Array(t),q_[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ET(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function wT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;r.uniform2fv(this.addr,t),Sn(e,t)}}function AT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;r.uniform3fv(this.addr,t),Sn(e,t)}}function RT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;r.uniform4fv(this.addr,t),Sn(e,t)}}function CT(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;J_.set(n),r.uniformMatrix2fv(this.addr,!1,J_),Sn(e,n)}}function PT(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Z_.set(n),r.uniformMatrix3fv(this.addr,!1,Z_),Sn(e,n)}}function IT(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Y_.set(n),r.uniformMatrix4fv(this.addr,!1,Y_),Sn(e,n)}}function LT(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function DT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;r.uniform2iv(this.addr,t),Sn(e,t)}}function NT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;r.uniform3iv(this.addr,t),Sn(e,t)}}function UT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;r.uniform4iv(this.addr,t),Sn(e,t)}}function OT(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function FT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;r.uniform2uiv(this.addr,t),Sn(e,t)}}function BT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;r.uniform3uiv(this.addr,t),Sn(e,t)}}function zT(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;r.uniform4uiv(this.addr,t),Sn(e,t)}}function uf(r){return r.version===0&&(r.compareFunction=Gp,r.needsUpdate=!0),r}function kT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=uf(dx):s=fx,e.setTexture2D(t||s,i)}function HT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gx,i)}function GT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=uf(px):s=_x,e.setTextureCube(t||s,i)}function VT(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mx,i)}function WT(r){switch(r){case 5126:return ET;case 35664:return wT;case 35665:return AT;case 35666:return RT;case 35674:return CT;case 35675:return PT;case 35676:return IT;case 5124:case 35670:return LT;case 35667:case 35671:return DT;case 35668:case 35672:return NT;case 35669:case 35673:return UT;case 5125:return OT;case 36294:return FT;case 36295:return BT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return HT;case 35680:case 36300:case 36308:case 36293:return GT;case 36289:case 36303:case 36311:case 36292:return VT}}function XT(r,t){r.uniform1fv(this.addr,t)}function qT(r,t){let e=Aa(t,this.size,2);r.uniform2fv(this.addr,e)}function YT(r,t){let e=Aa(t,this.size,3);r.uniform3fv(this.addr,e)}function ZT(r,t){let e=Aa(t,this.size,4);r.uniform4fv(this.addr,e)}function JT(r,t){let e=Aa(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function $T(r,t){let e=Aa(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function KT(r,t){let e=Aa(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function QT(r,t){r.uniform1iv(this.addr,t)}function jT(r,t){r.uniform2iv(this.addr,t)}function tE(r,t){r.uniform3iv(this.addr,t)}function eE(r,t){r.uniform4iv(this.addr,t)}function nE(r,t){r.uniform1uiv(this.addr,t)}function iE(r,t){r.uniform2uiv(this.addr,t)}function rE(r,t){r.uniform3uiv(this.addr,t)}function sE(r,t){r.uniform4uiv(this.addr,t)}function oE(r,t,e){let n=this.cache,i=t.length,s=hf(e,i);Mn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=uf(dx):o=fx;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function aE(r,t,e){let n=this.cache,i=t.length,s=hf(e,i);Mn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gx,s[o])}function lE(r,t,e){let n=this.cache,i=t.length,s=hf(e,i);Mn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=uf(px):o=_x;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function cE(r,t,e){let n=this.cache,i=t.length,s=hf(e,i);Mn(n,s)||(r.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mx,s[o])}function hE(r){switch(r){case 5126:return XT;case 35664:return qT;case 35665:return YT;case 35666:return ZT;case 35674:return JT;case 35675:return $T;case 35676:return KT;case 5124:case 35670:return QT;case 35667:case 35671:return jT;case 35668:case 35672:return tE;case 35669:case 35673:return eE;case 5125:return nE;case 36294:return iE;case 36295:return rE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}var e0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=WT(e.type)}},n0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hE(e.type)}},i0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Qp=/(\w+)(\])?(\[|\.)?/g;function $_(r,t){r.seq.push(t),r.map[t.id]=t}function uE(r,t,e){let n=r.name,i=n.length;for(Qp.lastIndex=0;;){let s=Qp.exec(n),o=Qp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){$_(e,c===void 0?new e0(a,r,t):new n0(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new i0(a),$_(e,f)),e=f}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);uE(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function K_(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var fE=37297,dE=0;function pE(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Q_=new re;function mE(r){xe._getMatrix(Q_,xe.workingColorSpace,r);let t=`mat3( ${Q_.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case Tl:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function j_(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+pE(r.getShaderSource(t),a)}else return s}function gE(r,t){let e=mE(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _E={[Ep]:"Linear",[wp]:"Reinhard",[Ap]:"Cineon",[Rp]:"ACESFilmic",[Pp]:"AgX",[Ip]:"Neutral",[Cp]:"Custom"};function xE(r,t){let e=_E[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var of=new U;function vE(){xe.getLuminanceCoefficients(of);let r=of.x.toFixed(4),t=of.y.toFixed(4),e=of.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function ME(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function SE(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function uc(r){return r!==""}function tx(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ex(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bE=/^[ \t]*#include +<([\w\d./]+)>/gm;function r0(r){return r.replace(bE,TE)}function TE(r,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return r0(e)}var EE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nx(r){return r.replace(EE,wE)}function wE(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ix(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var AE={[uo]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function RE(r){return AE[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var CE={[Ds]:"ENVMAP_MODE_REFRACTION"};function PE(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":CE[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IE={[vu]:"ENVMAP_BLENDING_MULTIPLY",[m_]:"ENVMAP_BLENDING_MIX",[g_]:"ENVMAP_BLENDING_ADD"};function LE(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":IE[r.combine]||"ENVMAP_BLENDING_NONE"}function DE(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=RE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PE(e),f=LE(e),d=yE(e),u=ME(s),p=i.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uc).join(`
`),m.length>0&&(m+=`
`)):(g=[ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),m=[ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cr?"#define TONE_MAPPING":"",e.toneMapping!==Cr?he.tonemapping_pars_fragment:"",e.toneMapping!==Cr?xE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,gE("linearToOutputTexel",e.outputColorSpace),vE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),o=r0(o),o=tx(o,e),o=ex(o,e),a=r0(a),a=tx(a,e),a=ex(a,e),o=nx(o),a=nx(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,M=_+m+a,y=K_(i,i.VERTEX_SHADER,v),T=K_(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(A){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(T)||"",B=D.trim(),H=L.trim(),q=N.trim(),z=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,T);else{let X=j_(i,y,"vertex"),P=j_(i,T,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+X+`
`+P)}else B!==""?Jt("WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(K=!1);K&&(A.diagnostics={runnable:z,programLog:B,vertexShader:{log:H,prefix:g},fragmentShader:{log:q,prefix:m}})}i.deleteShader(y),i.deleteShader(T),x=new Ta(i,p),S=SE(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,fE)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dE++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var NE=0,s0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new o0(t),e.set(t,n)),n}},o0=class{constructor(t){this.id=NE++,this.code=t,this.usedTimes=0}};function UE(r){return r===Ns||r===oc||r===ac}function OE(r,t,e,n,i,s){let o=new ha,a=new s0,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,A,D,L){let N=A.fog,B=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||H,q),K=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let P=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=P!==void 0?P.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Vt,Z,_t,wt;if(K){let it=Lr[K];Vt=it.vertexShader,Z=it.fragmentShader}else{Vt=x.vertexShader,Z=x.fragmentShader;let it=a.getVertexShaderStage(x),Et=a.getFragmentShaderStage(x);a.update(x,it,Et),_t=it.id,wt=Et.id}let Ct=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,Nt=!!x.map,Wt=!!x.matcap,Ut=!!z,tt=Ut&&z.isPMREMTexture===!0,mt=!!x.aoMap,ft=!!x.lightMap,k=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Xt=!!x.displacementMap,Ot=!!x.emissiveMap,kt=!!x.metalnessMap,ie=!!x.roughnessMap,ae=x.anisotropy>0,O=x.clearcoat>0,ue=x.diffuseRoughness>0,ee=x.dispersion>0,Kt=x.retroreflectivity>0,gt=x.iridescence>0,Me=x.sheen>0,Ht=x.transmission>0,Yt=ae&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,at=ue&&!!x.diffuseRoughnessMap,rt=gt&&!!x.iridescenceMap,Mt=gt&&!!x.iridescenceThicknessMap,St=Me&&!!x.sheenColorMap,W=Me&&!!x.sheenRoughnessMap,et=!!x.specularMap,xt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,I=Ht&&!!x.transmissionMap,j=Ht&&!!x.thicknessMap,lt=!!x.gradientMap,dt=!!x.alphaMap,Tt=x.alphaTest>0,st=!!x.alphaHash,pt=!!x.extensions,nt=Cr;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=r.toneMapping);let ot=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ut={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Vt,fragmentShader:Z,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,outputColorSpace:Ct===null?r.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:Wt,envMap:Ut,envMapMode:Ut&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?ot.length-1:null,envMapSize:tt?ot[0].width:null,aoMap:mt,lightMap:ft,bumpMap:k,normalMap:vt,displacementMap:Xt,emissiveMap:Ot,normalMapObjectSpace:vt&&x.normalMapType===v_,normalMapTangentSpace:vt&&x.normalMapType===lc,packedNormalMap:vt&&x.normalMapType===lc&&UE(x.normalMap.format),metalnessMap:kt,roughnessMap:ie,anisotropy:ae,anisotropyMap:Yt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:ue,diffuseRoughnessMap:at,dispersion:ee,retroreflection:Kt,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:Me,sheenColorMap:St,sheenRoughnessMap:W,specularMap:et,specularColorMap:xt,specularIntensityMap:Pt,transmission:Ht,transmissionMap:I,thicknessMap:j,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Sa&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:Tt,alphaHash:st,combine:x.combine,mapUv:Nt&&u(x.map.channel),aoMapUv:mt&&u(x.aoMap.channel),lightMapUv:ft&&u(x.lightMap.channel),bumpMapUv:k&&u(x.bumpMap.channel),normalMapUv:vt&&u(x.normalMap.channel),displacementMapUv:Xt&&u(x.displacementMap.channel),emissiveMapUv:Ot&&u(x.emissiveMap.channel),metalnessMapUv:kt&&u(x.metalnessMap.channel),roughnessMapUv:ie&&u(x.roughnessMap.channel),anisotropyMapUv:Yt&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:W&&u(x.sheenRoughnessMap.channel),specularMapUv:et&&u(x.specularMap.channel),specularColorMapUv:xt&&u(x.specularColorMap.channel),specularIntensityMapUv:Pt&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:j&&u(x.thicknessMap.channel),alphaMapUv:dt&&u(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||ae),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Nt||dt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(it=>it.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rr,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=d[x.type],R;if(S){let A=Lr[S];R=B_.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new DE(r,S,x,i),c.push(R),h.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function FE(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function BE(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function rx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function sx(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,g,m,_){let v=r[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},r[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=o(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=_),t++,v}function l(d,u,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let M=a(d,u,p,g,m,_);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,u,p,g,m,_){let v=a(d,u,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||BE),n.length>1&&n.sort(u||rx),i.length>1&&i.sort(u||rx)}function f(){for(let d=t,u=r.length;d<u;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function zE(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new sx,r.set(n,[o])):i>=s.length?(o=new sx,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function kE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function HE(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var GE=0;function VE(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function WE(r){let t=new kE,e=HE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,s=new ve,o=new ve;function a(c){let h=0,f=0,d=0,u=0,p=0,g=0,m=0,_=0,v=0,M=0,y=0,T=0,b=0,x=0,S=0,R=0;c.sort(VE);for(let D=0,L=c.length;D<L;D++){let N=c[D],B=N.color,H=N.intensity,q=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ns?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*H,f+=B.g*H,d+=B.b*H;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,P=e.get(N);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=P,n.sunShadowMap[p]=z;let ht=X.getViewportCount();for(let bt=0;bt<ht;bt++)n.sunShadowMatrix[g+bt]=X.getMatrix(bt),n.sunShadowCascade[g+bt]=X._cascadeData[bt];g+=ht,p++}n.sun[u]=K,u++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,P=e.get(N);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,n.directionalShadow[m]=P,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=K,m++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=q,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[v]=K;let X=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,X.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,N.castShadow){let P=e.get(N);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=z,x++}v++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=K,M++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let X=N.shadow,P=e.get(N);P.shadowIntensity=X.intensity,P.shadowBias=X.bias,P.shadowNormalBias=X.normalBias,P.shadowRadius=X.radius,P.shadowMapSize=X.mapSize,P.shadowCameraNear=X.camera.near,P.shadowCameraFar=X.camera.far,n.pointShadow[_]=P,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=N.shadow.matrix,b++}n.point[_]=K,_++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(H),K.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[y]=K,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==_||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=_,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=u,A.directionalLength=m,A.pointLength=_,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=S,n.version=GE++)}function l(c,h){let f=0,d=0,u=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),f++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),d++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),o.identity(),s.copy(y.matrixWorld),s.premultiply(_),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function ox(r){let t=new WE(r),e=[],n=[],i=[];function s(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function XE(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new ox(r),t.set(i,[a])):s>=o.length?(a=new ox(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ZE=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],JE=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ax=new ve,hc=new U,jp=new U;function $E(r,t,e){let n=new Es,i=new ct,s=new ct,o=new Fe,a=new ou,l=new au,c={},h=e.maxTextureSize,f={[Ls]:Pn,[Pn]:Ls,[Rr]:Rr},d=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:qE,fragmentShader:YE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ge(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let _=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===$g&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),L=r.state;L.setBlending(fo),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=_!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=b.length;B<H;B++){let q=b[B],z=q.shadow;if(z===void 0){Jt("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let K=z.getFrameExtents();i.multiply(K),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,z.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ma){if(q.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ai(i.x,i.y,{format:Ns,type:or,minFilter:si,magFilter:si,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new jr(i.x,i.y,ci),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Mr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ke,z.map.depthTexture.magFilter=Ke}else q.isPointLight?(z.map=new fc(i.x),z.map.depthTexture=new Ll(i.x,sr)):(z.map=new ai(i.x,i.y),z.map.depthTexture=new jr(i.x,i.y,sr)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Mr,this.type===uo?(z.map.depthTexture.compareFunction=X?Hp:kp,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ke,z.map.depthTexture.magFilter=Ke);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let P=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,S);let ht=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let bt=0;bt<P;bt++){let Vt=z.getCamera(bt);if(q.isPointLight){let Z=z.camera,_t=z.matrix,wt=q.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),hc.setFromMatrixPosition(q.matrixWorld),Z.position.copy(hc),jp.copy(Z.position),jp.add(ZE[bt]),Z.up.copy(JE[bt]),Z.lookAt(jp),Z.updateMatrixWorld(),_t.makeTranslation(-hc.x,-hc.y,-hc.z),ax.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ax,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,bt),r.clear();else{bt===0&&(r.setRenderTarget(z.map),r.clear());let Z=z.getViewport(bt);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(o)}n=z.getFrustum(bt),y(x,S,Vt,q,ht,this.type)}z.isPointLightShadow!==!0&&this.type===Ma&&v(z,S),z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(R,A,D)};function v(b,x){let S=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new ai(i.x,i.y,{format:Ns,type:or}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(x,null,S,d,g,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(x,null,S,u,g,null)}function M(b,x,S,R){let A=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,N=x.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let H=B[N];H===void 0&&(H=A.clone(),B[N]=H,x.addEventListener("dispose",T)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ma?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=r.properties.get(A);L.light=S}return A}function y(b,x,S,R,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Ma)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),H=b.material;if(Array.isArray(H)){let q=B.groups;for(let z=0,K=q.length;z<K;z++){let X=q[z],P=H[X.materialIndex];if(P&&P.visible){let ht=M(b,P,R,D);b.onBeforeShadow(r,b,x,S,B,ht,X),r.renderBufferDirect(S,null,B,ht,b,X),b.onAfterShadow(r,b,x,S,B,ht,X)}}}else if(H.visible){let q=M(b,H,R,D);b.onBeforeShadow(r,b,x,S,B,q,null),r.renderBufferDirect(S,null,B,q,b,null),b.onAfterShadow(r,b,x,S,B,q,null)}}let N=b.children;for(let B=0,H=N.length;B<H;B++)y(N[B],x,S,R,A,D)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let R=c[S],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function KE(r,t){function e(){let I=!1,j=new Fe,lt=null,dt=new Fe(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!I&&(r.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){I=Tt},setClear:function(Tt,st,pt,nt,ot){ot===!0&&(Tt*=nt,st*=nt,pt*=nt),j.set(Tt,st,pt,nt),dt.equals(j)===!1&&(r.clearColor(Tt,st,pt,nt),dt.copy(j))},reset:function(){I=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,lt=null,dt=null,Tt=null;return{setReversed:function(st){if(j!==st){let pt=t.get("EXT_clip_control");st?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),j=st;let nt=Tt;Tt=null,this.setClear(nt)}},getReversed:function(){return j},setTest:function(st){st?yt(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(st){lt!==st&&!I&&(r.depthMask(st),lt=st)},setFunc:function(st){if(j&&(st=P_[st]),dt!==st){switch(st){case zh:r.depthFunc(r.NEVER);break;case kh:r.depthFunc(r.ALWAYS);break;case Hh:r.depthFunc(r.LESS);break;case sa:r.depthFunc(r.LEQUAL);break;case Gh:r.depthFunc(r.EQUAL);break;case Vh:r.depthFunc(r.GEQUAL);break;case Wh:r.depthFunc(r.GREATER);break;case Xh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=st}},setLocked:function(st){I=st},setClear:function(st){Tt!==st&&(Tt=st,j&&(st=1-st),r.clearDepth(st))},reset:function(){I=!1,lt=null,dt=null,Tt=null,j=!1}}}function i(){let I=!1,j=null,lt=null,dt=null,Tt=null,st=null,pt=null,nt=null,ot=null;return{setTest:function(ut){I||(ut?yt(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(ut){j!==ut&&!I&&(r.stencilMask(ut),j=ut)},setFunc:function(ut,it,Et){(lt!==ut||dt!==it||Tt!==Et)&&(r.stencilFunc(ut,it,Et),lt=ut,dt=it,Tt=Et)},setOp:function(ut,it,Et){(st!==ut||pt!==it||nt!==Et)&&(r.stencilOp(ut,it,Et),st=ut,pt=it,nt=Et)},setLocked:function(ut){I=ut},setClear:function(ut){ot!==ut&&(r.clearStencil(ut),ot=ut)},reset:function(){I=!1,j=null,lt=null,dt=null,Tt=null,st=null,pt=null,nt=null,ot=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],g=null,m=!1,_=null,v=null,M=null,y=null,T=null,b=null,x=null,S=new $t(0,0,0),R=0,A=!1,D=null,L=null,N=null,B=null,H=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=K>=2);let P=null,ht={},bt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),Z=new Fe().fromArray(bt),_t=new Fe().fromArray(Vt);function wt(I,j,lt,dt){let Tt=new Uint8Array(4),st=r.createTexture();r.bindTexture(I,st),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pt=0;pt<lt;pt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,Tt):r.texImage2D(j+pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Tt);return st}let Ct={};Ct[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ct[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ct[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(r.DEPTH_TEST),o.setFunc(sa),vt(!1),Xt(yp),yt(r.CULL_FACE),ft(fo);function yt(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function be(I,j){return I===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===j&&d[r.READ_FRAMEBUFFER]===j?!1:(r.bindFramebuffer(r.FRAMEBUFFER,j),d[r.DRAW_FRAMEBUFFER]=j,d[r.READ_FRAMEBUFFER]=j,!0):d[I]===j?!1:(r.bindFramebuffer(I,j),d[I]=j,!0)}function Nt(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),d[I]||null}function Wt(I,j){let lt=p,dt=!1;if(I){lt=u.get(j),lt===void 0&&(lt=[],u.set(j,lt));let Tt=I.textures;if(lt.length!==Tt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let st=0,pt=Tt.length;st<pt;st++)lt[st]=r.COLOR_ATTACHMENT0+st;lt.length=Tt.length,dt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,dt=!0);dt&&r.drawBuffers(lt)}function Ut(I){return g!==I?(r.useProgram(I),g=I,!0):!1}let tt={[po]:r.FUNC_ADD,[Qg]:r.FUNC_SUBTRACT,[jg]:r.FUNC_REVERSE_SUBTRACT};tt[t_]=r.MIN,tt[e_]=r.MAX;let mt={[n_]:r.ZERO,[i_]:r.ONE,[r_]:r.SRC_COLOR,[bp]:r.SRC_ALPHA,[h_]:r.SRC_ALPHA_SATURATE,[l_]:r.DST_COLOR,[o_]:r.DST_ALPHA,[s_]:r.ONE_MINUS_SRC_COLOR,[Tp]:r.ONE_MINUS_SRC_ALPHA,[c_]:r.ONE_MINUS_DST_COLOR,[a_]:r.ONE_MINUS_DST_ALPHA,[u_]:r.CONSTANT_COLOR,[f_]:r.ONE_MINUS_CONSTANT_COLOR,[d_]:r.CONSTANT_ALPHA,[p_]:r.ONE_MINUS_CONSTANT_ALPHA};function ft(I,j,lt,dt,Tt,st,pt,nt,ot,ut){if(I===fo){m===!0&&(Dt(r.BLEND),m=!1);return}if(m===!1&&(yt(r.BLEND),m=!0),I!==Kg){if(I!==_||ut!==A){if((v!==po||T!==po)&&(r.blendEquation(r.FUNC_ADD),v=po,T=po),ut)switch(I){case Sa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case jl:r.blendFunc(r.ONE,r.ONE);break;case Mp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Sp:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",I);break}else switch(I){case Sa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case jl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Mp:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sp:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",I);break}M=null,y=null,b=null,x=null,S.set(0,0,0),R=0,_=I,A=ut}return}Tt=Tt||j,st=st||lt,pt=pt||dt,(j!==v||Tt!==T)&&(r.blendEquationSeparate(tt[j],tt[Tt]),v=j,T=Tt),(lt!==M||dt!==y||st!==b||pt!==x)&&(r.blendFuncSeparate(mt[lt],mt[dt],mt[st],mt[pt]),M=lt,y=dt,b=st,x=pt),(nt.equals(S)===!1||ot!==R)&&(r.blendColor(nt.r,nt.g,nt.b,ot),S.copy(nt),R=ot),_=I,A=!1}function k(I,j){I.side===Rr?Dt(r.CULL_FACE):yt(r.CULL_FACE);let lt=I.side===Pn;j&&(lt=!lt),vt(lt),I.blending===Sa&&I.transparent===!1?ft(fo):ft(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let dt=I.stencilWrite;a.setTest(dt),dt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function vt(I){D!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),D=I)}function Xt(I){I!==Zg?(yt(r.CULL_FACE),I!==L&&(I===yp?r.cullFace(r.BACK):I===Jg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),L=I}function Ot(I){I!==N&&(z&&r.lineWidth(I),N=I)}function kt(I,j,lt){I?(yt(r.POLYGON_OFFSET_FILL),(B!==j||H!==lt)&&(B=j,H=lt,o.getReversed()&&(j=-j,lt=-lt),r.polygonOffset(j,lt))):Dt(r.POLYGON_OFFSET_FILL)}function ie(I){I?yt(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function ae(I){I===void 0&&(I=r.TEXTURE0+q-1),P!==I&&(r.activeTexture(I),P=I)}function O(I,j,lt){lt===void 0&&(P===null?lt=r.TEXTURE0+q-1:lt=P);let dt=ht[lt];dt===void 0&&(dt={type:void 0,texture:void 0},ht[lt]=dt),(dt.type!==I||dt.texture!==j)&&(P!==lt&&(r.activeTexture(lt),P=lt),r.bindTexture(I,j||Ct[I]),dt.type=I,dt.texture=j)}function ue(){let I=ht[P];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ee(){try{r.compressedTexImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Kt(){try{r.compressedTexImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function gt(){try{r.texSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Me(){try{r.texSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Ht(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Yt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function C(){try{r.texStorage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function E(){try{r.texStorage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function G(){try{r.texImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function at(){try{r.texImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function rt(I){return f[I]!==void 0?f[I]:r.getParameter(I)}function Mt(I,j){f[I]!==j&&(r.pixelStorei(I,j),f[I]=j)}function St(I){Z.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function W(I){_t.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),_t.copy(I))}function et(I,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let dt=lt.get(I);dt===void 0&&(dt=r.getUniformBlockIndex(j,I.name),r.uniformBlockBinding(j,dt,dt),lt.set(I,dt))}function xt(I,j,lt){let Tt=c.get(j).get(I);l[Tt]!==lt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Tt,lt),l[Tt]=lt)}function Pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},P=null,ht={},d={},l={},u=new WeakMap,p=[],g=null,m=!1,_=null,v=null,M=null,y=null,T=null,b=null,x=null,S=new $t(0,0,0),R=0,A=!1,D=null,L=null,N=null,B=null,H=null,Z.set(0,0,r.canvas.width,r.canvas.height),_t.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:yt,disable:Dt,bindFramebuffer:be,getBoundFramebuffer:Nt,drawBuffers:Wt,useProgram:Ut,setBlending:ft,setMaterial:k,setFlipSided:vt,setCullFace:Xt,setLineWidth:Ot,setPolygonOffset:kt,setScissorTest:ie,activeTexture:ae,bindTexture:O,unbindTexture:ue,compressedTexImage2D:ee,compressedTexImage3D:Kt,texImage2D:G,texImage3D:at,pixelStorei:Mt,getParameter:rt,updateUBOMapping:et,uniformBlockBinding:xt,texStorage2D:C,texStorage3D:E,texSubImage2D:gt,texSubImage3D:Me,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Yt,scissor:St,viewport:W,reset:Pt}}function QE(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return m?new OffscreenCanvas(C,E):El("canvas")}function v(C,E,G){let at=1,rt=Yt(C);if((rt.width>G||rt.height>G)&&(at=G/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(at*rt.width),St=Math.floor(at*rt.height);d===void 0&&(d=_(Mt,St));let W=E?_(Mt,St):d;return W.width=Mt,W.height=St,W.getContext("2d").drawImage(C,0,0,Mt,St),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+St+")."),W}else return"data"in C&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function M(C){return C.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){r.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(C,E,G,at,rt,Mt=!1){if(C!==null){if(r[C]!==void 0)return r[C];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;at&&(St=t.get("EXT_texture_norm16"),St||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=E;if(E===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8),G===r.UNSIGNED_SHORT&&St&&(W=St.R16_EXT),G===r.SHORT&&St&&(W=St.R16_SNORM_EXT)),E===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),E===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8),G===r.UNSIGNED_SHORT&&St&&(W=St.RG16_EXT),G===r.SHORT&&St&&(W=St.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),E===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),E===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),E===r.RGB&&(G===r.UNSIGNED_SHORT&&St&&(W=St.RGB16_EXT),G===r.SHORT&&St&&(W=St.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),E===r.RGBA){let et=Mt?Tl:xe.getTransfer(rt);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=et===Ce?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&St&&(W=St.RGBA16_EXT),G===r.SHORT&&St&&(W=St.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(C,E){let G;return C?E===null||E===sr||E===go?G=r.DEPTH24_STENCIL8:E===ci?G=r.DEPTH32F_STENCIL8:E===ba&&(G=r.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sr||E===go?G=r.DEPTH_COMPONENT24:E===ci?G=r.DEPTH_COMPONENT32F:E===ba&&(G=r.DEPTH_COMPONENT16),G}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==si?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),g.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),g.unregister(E))}function D(C){N(C.target)}function L(C){B(C.target)}function N(C){C.removeEventListener("dispose",D),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",L),A(C),K(C)}function H(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):N(E))}p.clear(),f.clear()}function q(C){let E=n.get(C);if(E.__webglInit===void 0)return;let G=C.source,at=u.get(G);if(at){let rt=at[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&z(C),Object.keys(at).length===0&&u.delete(G)}n.remove(C)}function z(C){let E=n.get(C);r.deleteTexture(E.__webglTexture);let G=C.source,at=u.get(G);delete at[E.__cacheKey],o.memory.textures--}function K(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&N(G),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let Mt=0;Mt<E.__webglFramebuffer[rt].length;Mt++)r.deleteFramebuffer(E.__webglFramebuffer[rt][Mt]);else r.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)r.deleteFramebuffer(E.__webglFramebuffer[rt]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=C.textures;for(let rt=0,Mt=at.length;rt<Mt;rt++){let St=n.get(at[rt]);St.__webglTexture&&(r.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(at[rt])}n.remove(C)}let X=0;function P(){X=0}function ht(){return X}function bt(C){X=C}function Vt(){let C=X;return C>=i.maxTextures&&Jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function _t(C,E){let G=n.get(C);if(C.isVideoTexture&&Me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let at=C.image;if(at===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+E)}function wt(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ft(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+E)}function Ct(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ft(G,C,E);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+E)}function yt(C,E){let G=n.get(C);if(C.version>0&&G.__version!==C.version){k(G,C,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+E)}let Dt={[qh]:r.REPEAT,[xr]:r.CLAMP_TO_EDGE,[Yh]:r.MIRRORED_REPEAT},be={[Ke]:r.NEAREST,[yu]:r.NEAREST_MIPMAP_NEAREST,[Dp]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[__]:r.LINEAR_MIPMAP_NEAREST,[mo]:r.LINEAR_MIPMAP_LINEAR},Nt={[M_]:r.NEVER,[Gp]:r.ALWAYS,[S_]:r.LESS,[kp]:r.LEQUAL,[b_]:r.EQUAL,[Hp]:r.GEQUAL,[T_]:r.GREATER,[E_]:r.NOTEQUAL};function Wt(C,E){let G=E.magFilter,at=E.minFilter;if(E.type===ci&&E.format!==Mr&&E.format!==Pr&&t.has("OES_texture_float_linear")===!1&&((G!==Ke||at!==Ke&&at!==yu)&&vr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ke,at=at!==Ke&&at!==si&&E.mipmaps.length>0?yu:Ke),r.texParameteri(C,r.TEXTURE_WRAP_S,Dt[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Dt[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Dt[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,be[G]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,be[at]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==Dp&&E.minFilter!==mo||E.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ut(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",D),R(E));let at=E.source,rt=u.get(at);rt===void 0&&(rt={},u.set(at,rt));let Mt=Z(E);if(Mt!==C.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[Mt].usedTimes++;let St=rt[C.__cacheKey];St!==void 0&&(rt[C.__cacheKey].usedTimes--,St.usedTimes===0&&z(E)),C.__cacheKey=Mt,C.__webglTexture=rt[Mt].texture}return G}function tt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function mt(C,E,G,at){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,G,at,E.data);else{Mt.sort((Pt,I)=>Pt.start-I.start);let St=0;for(let Pt=1;Pt<Mt.length;Pt++){let I=Mt[St],j=Mt[Pt],lt=I.start+I.count,dt=tt(j.start,E.width,4),Tt=tt(I.start,E.width,4);j.start<=lt+1&&dt===Tt&&tt(j.start+j.count-1,E.width,4)===dt?I.count=Math.max(I.count,j.start+j.count-I.start):(++St,Mt[St]=j)}Mt.length=St+1;let W=e.getParameter(r.UNPACK_ROW_LENGTH),et=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Pt=0,I=Mt.length;Pt<I;Pt++){let j=Mt[Pt],lt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),Tt=lt%E.width,st=Math.floor(lt/E.width),pt=dt,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,st),e.texSubImage2D(r.TEXTURE_2D,0,Tt,st,pt,nt,G,at,E.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,W),e.pixelStorei(r.UNPACK_SKIP_PIXELS,et),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function ft(C,E,G){let at=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=r.TEXTURE_3D);let rt=Ut(C,E),Mt=E.source;e.bindTexture(at,C.__webglTexture,r.TEXTURE0+G);let St=n.get(Mt);if(Mt.version!==St.__version||rt===!0){if(e.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=xe.getPrimaries(xe.workingColorSpace),ot=E.colorSpace===es?null:xe.getPrimaries(E.colorSpace),ut=E.colorSpace===es||nt===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let et=v(E.image,!1,i.maxTextureSize);et=Ht(E,et);let xt=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type),I=b(E.internalFormat,xt,Pt,E.normalized,E.colorSpace,E.isVideoTexture);Wt(at,E);let j,lt=E.mipmaps,dt=E.isVideoTexture!==!0,Tt=St.__version===void 0||rt===!0,st=Mt.dataReady,pt=S(E,et);if(E.isDepthTexture)I=x(E.format===Pr,E.type),Tt&&(dt?e.texStorage2D(r.TEXTURE_2D,1,I,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,I,et.width,et.height,0,xt,Pt,null));else if(E.isDataTexture)if(lt.length>0){dt&&Tt&&e.texStorage2D(r.TEXTURE_2D,pt,I,lt[0].width,lt[0].height);for(let nt=0,ot=lt.length;nt<ot;nt++)j=lt[nt],dt?st&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,j.width,j.height,xt,Pt,j.data):e.texImage2D(r.TEXTURE_2D,nt,I,j.width,j.height,0,xt,Pt,j.data);E.generateMipmaps=!1}else dt?(Tt&&e.texStorage2D(r.TEXTURE_2D,pt,I,et.width,et.height),st&&mt(E,et,xt,Pt)):e.texImage2D(r.TEXTURE_2D,0,I,et.width,et.height,0,xt,Pt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,I,lt[0].width,lt[0].height,et.depth);for(let nt=0,ot=lt.length;nt<ot;nt++)if(j=lt[nt],E.format!==ar)if(xt!==null)if(dt){if(st)if(E.layerUpdates.size>0){let ut=Kp(j.width,j.height,E.format,E.type);for(let it of E.layerUpdates){let Et=j.data.subarray(it*ut/j.data.BYTES_PER_ELEMENT,(it+1)*ut/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,it,j.width,j.height,1,xt,Et)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,et.depth,xt,j.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,I,j.width,j.height,et.depth,0,j.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?st&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,et.depth,xt,Pt,j.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,I,j.width,j.height,et.depth,0,xt,Pt,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&Tt&&e.texStorage2D(r.TEXTURE_2D,pt,I,lt[0].width,lt[0].height);for(let nt=0,ot=lt.length;nt<ot;nt++)j=lt[nt],E.format!==ar?xt!==null?dt?st&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,j.width,j.height,xt,j.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,I,j.width,j.height,0,j.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?st&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,j.width,j.height,xt,Pt,j.data):e.texImage2D(r.TEXTURE_2D,nt,I,j.width,j.height,0,xt,Pt,j.data)}else if(E.isDataArrayTexture)if(dt){if(Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,I,et.width,et.height,et.depth),st)if(E.layerUpdates.size>0){let nt=Kp(et.width,et.height,E.format,E.type);for(let ot of E.layerUpdates){let ut=et.data.subarray(ot*nt/et.data.BYTES_PER_ELEMENT,(ot+1)*nt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ot,et.width,et.height,1,xt,Pt,ut)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(E.isData3DTexture)dt?(Tt&&e.texStorage3D(r.TEXTURE_3D,pt,I,et.width,et.height,et.depth),st&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)):e.texImage3D(r.TEXTURE_3D,0,I,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(E.isFramebufferTexture){if(Tt)if(dt)e.texStorage2D(r.TEXTURE_2D,pt,I,et.width,et.height);else{let nt=et.width,ot=et.height;for(let ut=0;ut<pt;ut++)e.texImage2D(r.TEXTURE_2D,ut,I,nt,ot,0,xt,Pt,null),nt>>=1,ot>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==nt){nt.appendChild(et),f.add(E),nt.onpaint=Et=>{let fe=Et.changedElements;for(let ne of f)fe.includes(ne.image)&&(ne.needsUpdate=!0)},nt.requestPaint();return}let ot;try{ot=nt.getElementImageDefaultSize(et)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;nt.requestPaint();return}let ut=Math.ceil(ot.width),it=Math.ceil(ot.height);if(ut===0||it===0)return;(Tt||C.__width!==ut||C.__height!==it)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,ut,it,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=ut,C.__height=it),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,et,{width:ut,height:it}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Tt){let nt=Yt(lt[0]);e.texStorage2D(r.TEXTURE_2D,pt,I,nt.width,nt.height)}for(let nt=0,ot=lt.length;nt<ot;nt++)j=lt[nt],dt?st&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,xt,Pt,j):e.texImage2D(r.TEXTURE_2D,nt,I,xt,Pt,j);E.generateMipmaps=!1}else if(dt){if(Tt){let nt=Yt(et);e.texStorage2D(r.TEXTURE_2D,pt,I,nt.width,nt.height)}st&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Pt,et)}else e.texImage2D(r.TEXTURE_2D,0,I,xt,Pt,et);M(E)&&E.mipmapsAutoUpdate===!0&&y(at),St.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function k(C,E,G){if(E.image.length!==6)return;let at=Ut(C,E),rt=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);let Mt=n.get(rt);if(rt.version!==Mt.__version||at===!0){e.activeTexture(r.TEXTURE0+G);let St=xe.getPrimaries(xe.workingColorSpace),W=E.colorSpace===es?null:xe.getPrimaries(E.colorSpace),et=E.colorSpace===es||St===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Pt=E.image[0]&&E.image[0].isDataTexture,I=[];for(let it=0;it<6;it++)!xt&&!Pt?I[it]=v(E.image[it],!0,i.maxCubemapSize):I[it]=Pt?E.image[it].image:E.image[it],I[it]=Ht(E,I[it]);let j=I[0],lt=s.convert(E.format,E.colorSpace),dt=s.convert(E.type),Tt=b(E.internalFormat,lt,dt,E.normalized,E.colorSpace),st=E.isVideoTexture!==!0,pt=Mt.__version===void 0||at===!0,nt=rt.dataReady,ot=S(E,j);Wt(r.TEXTURE_CUBE_MAP,E);let ut;if(E.isDepthTexture){if(Tt=x(E.format===Pr,E.type),pt)if(st)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Tt,j.width,j.height);else for(let it=0;it<6;it++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Tt,j.width,j.height,0,lt,dt,null)}else if(xt){st&&pt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Tt,j.width,j.height);for(let it=0;it<6;it++){ut=I[it].mipmaps;for(let Et=0;Et<ut.length;Et++){let fe=ut[Et];E.format!==ar?lt!==null?st?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,fe.width,fe.height,lt,fe.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,Tt,fe.width,fe.height,0,fe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,fe.width,fe.height,lt,dt,fe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,Tt,fe.width,fe.height,0,lt,dt,fe.data)}}}else{if(ut=E.mipmaps,st&&pt){ut.length>0&&ot++;let it=Yt(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Tt,it.width,it.height)}for(let it=0;it<6;it++)if(Pt){st?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,I[it].width,I[it].height,lt,dt,I[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Tt,I[it].width,I[it].height,0,lt,dt,I[it].data);for(let Et=0;Et<ut.length;Et++){let ne=ut[Et].image[it].image;st?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,ne.width,ne.height,lt,dt,ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,Tt,ne.width,ne.height,0,lt,dt,ne.data)}}else{st?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt,dt,I[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Tt,lt,dt,I[it]);for(let Et=0;Et<ut.length;Et++){let fe=ut[Et];st?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,lt,dt,fe.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,Tt,lt,dt,fe.image[it])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),Mt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function vt(C,E,G,at,rt,Mt){let St=s.convert(G.format,G.colorSpace),W=s.convert(G.type),et=b(G.internalFormat,St,W,G.normalized,G.colorSpace),xt=n.get(E),Pt=n.get(G);if(Pt.__renderTarget=E,!xt.__hasExternalTextures){let I=Math.max(1,E.width>>Mt),j=Math.max(1,E.height>>Mt);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,et,I,j,E.depth,0,St,W,null):e.texImage2D(rt,Mt,et,I,j,0,St,W,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),gt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,rt,Pt.__webglTexture,0,Kt(E)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,rt,Pt.__webglTexture,Mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(C,E,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){let at=E.depthTexture,rt=at&&at.isDepthTexture?at.type:null,Mt=x(E.stencilBuffer,rt),St=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Kt(E),Mt,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt(E),Mt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,C)}else{let at=E.textures;for(let rt=0;rt<at.length;rt++){let Mt=at[rt],St=s.convert(Mt.format,Mt.colorSpace),W=s.convert(Mt.type),et=b(Mt.internalFormat,St,W,Mt.normalized,Mt.colorSpace);gt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Kt(E),et,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt(E),et,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,et,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ot(C,E,G){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let Mt=at?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||Mt.width!==E.width||Mt.height!==E.height)&&(Mt.width=E.width,Mt.height=E.height,E.depthTexture.needsUpdate=!0),at?yt(E.depthTexture,0):_t(E.depthTexture,0);let St=rt.__webglTexture,W=Kt(E),et=at?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,xt=E.depthTexture.format===Pr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Mr)gt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,et,St,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,xt,et,St,0);else if(E.depthTexture.format===Pr)gt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,et,St,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,xt,et,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(C){let E=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=at}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)Ot(E.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],C,0):Ot(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=r.createRenderbuffer(),Xt(E.__webglDepthbuffer[at],C,!1);else{let rt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Xt(E.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,Mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(C,E,G){let at=n.get(C);E!==void 0&&vt(at.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&kt(C)}function ae(C){let E=C.texture,G=n.get(C),at=n.get(E);C.addEventListener("dispose",L),R(C);let rt=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=E.version,o.memory.textures++),Mt){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(E.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let et=0;et<E.mipmaps.length;et++)G.__webglFramebuffer[W][et]=r.createFramebuffer()}else G.__webglFramebuffer[W]=r.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<E.mipmaps.length;W++)G.__webglFramebuffer[W]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(St)for(let W=0,et=rt.length;W<et;W++){let xt=n.get(rt[W]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<rt.length;W++){let et=rt[W];G.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[W]);let xt=s.convert(et.format,et.colorSpace),Pt=s.convert(et.type),I=b(et.internalFormat,xt,Pt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),j=Kt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,I,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,G.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,E);for(let W=0;W<6;W++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)vt(G.__webglFramebuffer[W][et],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,et);else vt(G.__webglFramebuffer[W],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);M(E)?y(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let W=0,et=rt.length;W<et;W++){let xt=rt[W],Pt=n.get(xt),I=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,Pt.__webglTexture),Wt(I,xt),vt(G.__webglFramebuffer,C,xt,r.COLOR_ATTACHMENT0+W,I,0),M(xt)&&y(I)}e.unbindTexture()}else{let W=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(W,at.__webglTexture),Wt(W,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)vt(G.__webglFramebuffer[et],C,E,r.COLOR_ATTACHMENT0,W,et);else vt(G.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,W,0);M(E)?y(W):E.mipmaps.length>0&&r.texParameteri(W,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&kt(C)}function O(C){let E=C.textures;for(let G=0,at=E.length;G<at;G++){let rt=E[G];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=T(C),St=n.get(rt).__webglTexture;e.bindTexture(Mt,St),y(Mt),e.unbindTexture()}}}let ue=[];function ee(C){if(C.samples>0){if(gt(C)===!1){let E=C.textures,G=C.width,at=C.height,rt=r.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(C),W=E.length>1;if(W)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Pt=n.get(E[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Pt,0)}r.blitFramebuffer(0,0,G,at,0,0,G,at,rt,r.NEAREST),l===!0&&(ue.length=0,ue.push(r.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ue.push(Mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Pt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Pt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Kt(C){return Math.min(i.maxSamples,C.samples)}function gt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ht(C,E){let G=C.colorSpace,at=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==bl&&G!==es&&(xe.getTransfer(G)===Ce?(at!==ar||rt!==yi)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",G)),E}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=P,this.getTextureUnits=ht,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Ct,this.setTextureCube=yt,this.rebindTextures=ie,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt,this.dispose=H}function jE(r,t){function e(n,i=es){let s,o=xe.getTransfer(i);if(n===yi)return r.UNSIGNED_BYTE;if(n===Su)return r.UNSIGNED_SHORT_4_4_4_4;if(n===bu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Op)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Np)return r.BYTE;if(n===Up)return r.SHORT;if(n===ba)return r.UNSIGNED_SHORT;if(n===Mu)return r.INT;if(n===sr)return r.UNSIGNED_INT;if(n===ci)return r.FLOAT;if(n===or)return r.HALF_FLOAT;if(n===Bp)return r.ALPHA;if(n===zp)return r.RGB;if(n===ar)return r.RGBA;if(n===Mr)return r.DEPTH_COMPONENT;if(n===Pr)return r.DEPTH_STENCIL;if(n===Tu)return r.RED;if(n===Eu)return r.RED_INTEGER;if(n===Ns)return r.RG;if(n===wu)return r.RG_INTEGER;if(n===Au)return r.RGBA_INTEGER;if(n===nc||n===ic||n===rc||n===sc)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ru)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lu||n===Du||n===Nu||n===Uu||n===Ou||n===oc||n===Fu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Lu||n===Du)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uu)return s.COMPRESSED_R11_EAC;if(n===Ou)return s.COMPRESSED_SIGNED_R11_EAC;if(n===oc)return s.COMPRESSED_RG11_EAC;if(n===Fu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===Zu||n===Ju||n===$u||n===Ku)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ku)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zu)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ju)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$u)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ku)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qu||n===ju||n===tf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Qu)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ef||n===nf||n===ac||n===rf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ef)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===go?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ew=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ar({vertexShader:tw,fragmentShader:ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l0=class extends Sr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new a0,_={},v=e.getContextAttributes(),M=null,y=null,T=[],b=[],x=new ct,S=null,R=null,A=new Wn;A.viewport=new Fe;let D=new Wn;D.viewport=new Fe;let L=[A,D],N=new xu,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ua,T[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ua,T[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ua,T[Z]=_t),_t.getHandSpace()};function q(Z){let _t=b.indexOf(Z.inputSource);if(_t===-1)return;let wt=T[_t];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<T.length;Z++){let _t=b[Z];_t!==null&&(b[Z]=null,T[Z].disconnect(_t))}B=null,H=null,m.reset();for(let Z in _)delete _[Z];if(t.setRenderTarget(M),u=null,d=null,f=null,i=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ct=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Pr:Mr,Ct=v.stencil?go:sr);let Dt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:ar,type:yi,depthTexture:new jr(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ai(u.framebufferWidth,u.framebufferHeight,{format:ar,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let _t=0;_t<Z.removed.length;_t++){let wt=Z.removed[_t],Ct=b.indexOf(wt);Ct>=0&&(b[Ct]=null,T[Ct].disconnect(wt))}for(let _t=0;_t<Z.added.length;_t++){let wt=Z.added[_t],Ct=b.indexOf(wt);if(Ct===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=b.length){b.push(wt),Ct=Dt;break}else if(b[Dt]===null){b[Dt]=wt,Ct=Dt;break}if(Ct===-1)break}let yt=T[Ct];yt&&yt.connect(wt)}}function X(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let _t=Z.near,wt=Z.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=D.near=A.near=_t,N.far=D.far=A.far=wt,(B!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=Z.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ct=Z.parent,yt=N.cameras;X(N,Ct);for(let Dt=0;Dt<yt.length;Dt++)X(yt[Dt],Ct);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),P(Z,N,Ct)};function P(Z,_t,wt){wt===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=la*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return _[Z]};let ht=null;function bt(Z,_t){if(h=_t.getViewerPose(c||o),p=_t,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Ct=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let Nt=0;Nt<wt.length;Nt++){let Wt=wt[Nt],Ut=null;if(u!==null)Ut=u.getViewport(Wt);else{let mt=f.getViewSubImage(d,Wt);Ut=mt.viewport,Nt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let tt=L[Nt];tt===void 0&&(tt=new Wn,tt.layers.enable(Nt),tt.viewport=new Fe,L[Nt]=tt),tt.matrix.fromArray(Wt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Wt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Nt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push(tt)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Nt=f.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,i.renderState)}if(yt&&yt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let Wt=wt[Nt].camera;if(Wt){let Ut=_[Wt];Ut||(Ut=new Dl,_[Wt]=Ut);let tt=f.getCameraImage(Wt);Ut.sourceTexture=tt}}}}for(let wt=0;wt<T.length;wt++){let Ct=b[wt],yt=T[wt];Ct!==null&&yt!==void 0&&yt.update(Ct,_t,c||o)}ht&&ht(Z,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Vt=new lx;Vt.setAnimationLoop(bt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},nw=new ve,xx=new re;xx.set(-1,0,0,0,1,0,0,0,1);function iw(r,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Zp(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,M,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),f(m,_)):_.isMeshPhongMaterial?(s(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),d(m,_),_.isMeshPhysicalMaterial&&u(m,_,y)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,M):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Pn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Pn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xx),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,M){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=M*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function u(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Pn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rw(r,t,e,n){let i={},s={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(v,T);let b=t.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){let M=r.createBuffer(),y=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,y,T),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],b,R,T);else h(S,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,M,y,T){if(d(v,M,y,T)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let A=x[R],D=g(A,!0);f(A,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,T){let b=v.value,x=M+"_"+y;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let S=T[x],R=!1;for(let A=0;A<b.length;A++)u(b[A],S,A)===!0&&(R=!0);return R}return u(b,T,x)}function u(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,T=16;for(let x=0,S=M.length;x<S;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,D=R.length;A<D;A++){let L=R[A],N=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(M[x])||Array.isArray(L.value),H=y;for(let z=0,K=N.length;z<K;z++){let X=N[z],P=g(X,B),ht=y%T,bt=ht%P.boundary,Vt=ht+bt;y+=bt,Vt!==0&&T-Vt<P.storage&&(y+=T-Vt),z===0&&(H=y),y+=P.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((y-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let b=y%T;return b>0&&(y+=T-b),v.__size=y,v.__cache={},this}function g(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function _(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:_}}var sw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ir=null;function ow(){return Ir===null&&(Ir=new Cl(sw,16,16,Ns,or),Ir.name="DFG_LUT",Ir.minFilter=si,Ir.magFilter=si,Ir.wrapS=xr,Ir.wrapT=xr,Ir.generateMipmaps=!1,Ir.needsUpdate=!0),Ir}var cf=class{constructor(t={}){let{canvas:e=A_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=yi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=u,m=new Set([Au,wu,Eu]),_=new Set([yi,sr,ba,go,Su,bu]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,N=null,B=null,H=null;this._outputColorSpace=ri;let q=0,z=0,K=null,X=-1,P=null,ht=new Fe,bt=new Fe,Vt=null,Z=new $t(0),_t=0,wt=e.width,Ct=e.height,yt=1,Dt=null,be=null,Nt=new Fe(0,0,wt,Ct),Wt=new Fe(0,0,wt,Ct),Ut=!1,tt=new Es,mt=new Qh,ft=!1,k=!1,vt=new ve,Xt=new U,Ot=new Fe,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ae(){return K===null?yt:1}let O=n;function ue(w,F){return e.getContext(w,F)}let ee,Kt,gt,Me,Ht,Yt,C,E,G,at,rt,Mt,St,W,et,xt,Pt,I,j,lt,dt,Tt,st;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",it,!1),O===null){let F="webgl2";if(O=ue(F,w),O===null)throw ue(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(w){throw e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Zt("WebGLRenderer: "+w.message),w}function pt(){ee=new _T(O),ee.init(),dt=new jE(O,ee),Kt=new oT(O,ee,t,dt),gt=new KE(O,ee),Kt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),B=O.createFramebuffer(),H=O.createFramebuffer(),Me=new yT(O),Ht=new FE,Yt=new QE(O,ee,gt,Ht,Kt,dt,Me),C=new gT(A),E=new vM(O),Tt=new rT(O,E),G=new xT(O,E,Me,Tt),at=new ST(O,G,E,Tt,Me),I=new MT(O,Kt,Yt),et=new aT(Ht),rt=new OE(A,C,ee,Kt,Tt,et),Mt=new iw(A,Ht),St=new zE,W=new XE(ee),Pt=new iT(A,C,gt,at,p,l),xt=new $E(A,at,Kt),st=new rw(O,Me,Kt,gt),j=new sT(O,ee,Me),lt=new vT(O,ee,Me),Me.programs=rt.programs,A.capabilities=Kt,A.extensions=ee,A.properties=Ht,A.renderLists=St,A.shadowMap=xt,A.state=gt,A.info=Me}g!==yi&&(R=new TT(g,e.width,e.height,a,i,s));let nt=new l0(A,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(w){w===void 0||w===yt||(yt=w,this.setSize(wt,Ct,!1))},this.getSize=function(w){return w.set(wt,Ct)},this.setSize=function(w,F,J=!0){if(nt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Ct=F,e.width=Math.floor(w*yt),e.height=Math.floor(F*yt),J===!0&&(e.style.width=w+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(wt*yt,Ct*yt).floor()},this.setDrawingBufferSize=function(w,F,J){wt=w,Ct=F,yt=J,e.width=Math.floor(w*J),e.height=Math.floor(F*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(g===yi){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ht)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,F,J,V){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,F,J,V),gt.viewport(ht.copy(Nt).multiplyScalar(ae()).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,F,J,V){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,F,J,V),gt.scissor(bt.copy(Wt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){gt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){Dt=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let V=0;if(w){let Y=!1;if(K!==null){let At=K.texture.format;Y=m.has(At)}if(Y){let At=K.texture.type,Bt=_.has(At),Rt=Pt.getClearColor(),Lt=Pt.getClearAlpha(),qt=Rt.r,te=Rt.g,_e=Rt.b;Bt?(v[0]=qt,v[1]=te,v[2]=_e,v[3]=Lt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=qt,M[1]=te,M[2]=_e,M[3]=Lt,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),R!==null&&R.dispose(),Pt.dispose(),St.dispose(),W.dispose(),Yt.dispose(),Ht.dispose(),C.dispose(),at.dispose(),G.dispose(),Tt.dispose(),st.dispose(),rt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",De),nt.removeEventListener("sessionend",Ae),pn.stop()};function ot(w){w.preventDefault(),Wp("WebGLRenderer: Context Lost."),D=!0}function ut(){Wp("WebGLRenderer: Context Restored."),D=!1;let w=Me.autoReset,F=xt.enabled,J=xt.autoUpdate,V=xt.needsUpdate,Y=xt.type;pt(),Me.autoReset=w,xt.enabled=F,xt.autoUpdate=J,xt.needsUpdate=V,xt.type=Y}function it(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Et(w){let F=w.target;F.removeEventListener("dispose",Et),fe(F)}function fe(w){ne(w),Ht.remove(w)}function ne(w){let F=Ht.get(w).programs;F!==void 0&&(F.forEach(function(J){rt.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,V,Y,At){F===null&&(F=kt);let Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Rt=Fi(w,F,J,V,Y);gt.setMaterial(V,Bt);let Lt=J.index,qt=1;if(V.wireframe===!0){if(Lt=G.getWireframeAttribute(J),Lt===void 0)return;qt=2}let te=J.drawRange,_e=J.attributes.position,Gt=te.start*qt,me=(te.start+te.count)*qt;At!==null&&(Gt=Math.max(Gt,At.start*qt),me=Math.min(me,(At.start+At.count)*qt)),Lt!==null?(Gt=Math.max(Gt,0),me=Math.min(me,Lt.count)):_e!=null&&(Gt=Math.max(Gt,0),me=Math.min(me,_e.count));let en=me-Gt;if(en<0||en===1/0)return;Tt.setup(Y,V,Rt,J,Lt);let ze,Ue=j;if(Lt!==null&&(ze=E.get(Lt),Ue=lt,Ue.setIndex(ze)),Y.isMesh)V.wireframe===!0?(gt.setLineWidth(V.wireframeLinewidth*ae()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(Y.isLine){let Dn=V.linewidth;Dn===void 0&&(Dn=1),gt.setLineWidth(Dn*ae()),Y.isLineSegments?Ue.setMode(O.LINES):Y.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else Y.isPoints?Ue.setMode(O.POINTS):Y.isSprite&&Ue.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Dn=Y._multiDrawStarts,zt=Y._multiDrawCounts,Jn=Y._multiDrawCount,we=Lt?E.get(Lt).bytesPerElement:1,Us=Ht.get(V).currentProgram.getUniforms();for(let Nn=0;Nn<Jn;Nn++)Us.setValue(O,"_gl_DrawID",Nn),Ue.render(Dn[Nn]/we,zt[Nn])}else if(Y.isInstancedMesh)Ue.renderInstances(Gt,en,Y.count);else if(J.isInstancedBufferGeometry){let Dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,Dn);Ue.renderInstances(Gt,en,zt)}else Ue.render(Gt,en)};function Ve(w,F,J,V){L!==null&&w.isNodeMaterial&&L.setObject(V,w),ft===!0&&et.setState(w,J,!1),w.transparent===!0&&w.side===Rr&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,Si(w,F,V),w.side=Ls,w.needsUpdate=!0,Si(w,F,V),w.side=Rr):Si(w,F,V)}this.compile=function(w,F,J=null){J===null&&(J=w),L!==null&&L.renderStart(w,F,J),b=W.get(J),b.init(F),S.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),k=this.localClippingEnabled,ft=et.init(this.clippingPlanes,k),ft===!0&&et.setGlobalState(this.clippingPlanes,F),L!==null&&xt.render(b.state.shadowsArray,J,F);let V=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let Rt=At[Bt];Ve(Rt,J,F,Y),V.add(Rt)}else Ve(At,J,F,Y),V.add(At)}),b=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(w,F,J=null){let V=this.compile(w,F,J);return new Promise(Y=>{function At(){if(V.forEach(function(Bt){let Lt=Ht.get(Bt).currentProgram;(Lt===void 0||Lt.isReady())&&V.delete(Bt)}),V.size===0){Y(w);return}setTimeout(At,10)}ee.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let cn=null;function We(w){cn&&cn(w)}function De(){pn.stop()}function Ae(){pn.start()}let pn=new lx;pn.setAnimationLoop(We),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(w){cn=w,nt.setAnimationLoop(w),w===null?pn.stop():pn.start()},nt.addEventListener("sessionstart",De),nt.addEventListener("sessionend",Ae),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(w,F);let J=nt.enabled===!0&&nt.isPresenting===!0,V=R!==null&&(K===null||J)&&R.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,K),b=W.get(w,S.length),b.init(F),b.state.textureUnits=Yt.getTextureUnits(),S.push(b),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?mt.setFromArrayCamera(F):tt.setFromProjectionMatrix(vt,Xi,F.reversedDepth),k=this.localClippingEnabled,ft=et.init(this.clippingPlanes,k),T=St.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&Ne(Bt,F,-1/0,A.sortObjects)}Ne(w,F,0,A.sortObjects),T.finish(),L!==null&&L.updateLights(b.state.lightsArray),A.sortObjects===!0&&T.sort(Dt,be),ie=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ie&&Pt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let Y=b.state.shadowsArray;if(xt.render(Y,w,F),ft===!0&&et.endShadows(),(V&&R.hasRenderPass())===!1){let Bt=T.opaque,Rt=T.transmissive;if(b.setupLights(),F.isArrayCamera){let Lt=F.cameras;if(Rt.length>0)for(let qt=0,te=Lt.length;qt<te;qt++){let _e=Lt[qt];Mi(Bt,Rt,w,_e)}ie&&Pt.render(w);for(let qt=0,te=Lt.length;qt<te;qt++){let _e=Lt[qt];Ln(T,w,_e,_e.viewport)}}else Rt.length>0&&Mi(Bt,Rt,w,F),ie&&Pt.render(w),Ln(T,w,F)}K!==null&&z===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),V&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),Tt.resetDefaultState(),X=-1,P=null,S.pop(),S.length>0?(b=S[S.length-1],Yt.setTextureUnits(b.state.textureUnits),ft===!0&&et.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Ne(w,F,J,V){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Bt=F.isArrayCamera?mt:tt;if(!w.frustumCulled||w.intersectsFrustum(Bt)){V&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let Rt=at.update(w),Lt=w.material;Lt.visible&&T.push(w,Rt,Lt,J,Ot.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Bt=F.isArrayCamera?mt:tt;if(!w.frustumCulled||w.intersectsFrustum(Bt)){let Rt=at.update(w),Lt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ot.copy(Rt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(Lt)){let qt=Rt.groups;for(let te=0,_e=qt.length;te<_e;te++){let Gt=qt[te],me=Lt[Gt.materialIndex];me&&me.visible&&T.push(w,Rt,me,J,Ot.z,Gt,F)}}else Lt.visible&&T.push(w,Rt,Lt,J,Ot.z,null,F)}}}let At=w.children;for(let Bt=0,Rt=At.length;Bt<Rt;Bt++)Ne(At[Bt],F,J,V)}function Ln(w,F,J,V){let{opaque:Y,transmissive:At,transparent:Bt}=w;b.setupLightsView(J),ft===!0&&et.setGlobalState(A.clippingPlanes,J),V&&gt.viewport(ht.copy(V)),Y.length>0&&je(Y,F,J),At.length>0&&je(At,F,J),Bt.length>0&&je(Bt,F,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Mi(w,F,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Gt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Gt?or:yi,minFilter:mo,samples:Math.max(4,Kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let At=b.state.transmissionRenderTarget[V.id],Bt=V.viewport||ht;At.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(At),A.getClearColor(Z),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),ie&&Pt.render(J);let te=A.toneMapping;A.toneMapping=Cr;let _e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),ft===!0&&et.setGlobalState(A.clippingPlanes,V),je(w,J,V),Yt.updateMultisampleRenderTarget(At),Yt.updateRenderTargetMipmap(At),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let me=0,en=F.length;me<en;me++){let ze=F[me],{object:Ue,geometry:Dn,material:zt,group:Jn}=ze;if(zt.side===Rr&&Ue.layers.test(V.layers)){let we=zt.side;zt.side=Pn,zt.needsUpdate=!0,hn(Ue,J,V,Dn,zt,Jn),zt.side=we,zt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Yt.updateMultisampleRenderTarget(At),Yt.updateRenderTargetMipmap(At))}A.setRenderTarget(Rt,Lt,qt),A.setClearColor(Z,_t),_e!==void 0&&(V.viewport=_e),A.toneMapping=te}function je(w,F,J){let V=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,At=w.length;Y<At;Y++){let Bt=w[Y],{object:Rt,geometry:Lt,group:qt}=Bt,te=Bt.material;te.allowOverride===!0&&V!==null&&(te=V),Rt.layers.test(J.layers)&&hn(Rt,F,J,Lt,te,qt)}}function hn(w,F,J,V,Y,At){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(A,F,J,V,Y,At),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,F,J,V,w,At),Y.transparent===!0&&Y.side===Rr&&Y.forceSinglePass===!1?(Y.side=Pn,Y.needsUpdate=!0,A.renderBufferDirect(J,F,V,Y,w,At),Y.side=Ls,Y.needsUpdate=!0,A.renderBufferDirect(J,F,V,Y,w,At),Y.side=Rr):A.renderBufferDirect(J,F,V,Y,w,At),w.onAfterRender(A,F,J,V,Y,At)}function mn(w){let F=0;for(let J of w)J.texture!==null&&F++;return F}function Si(w,F,J){F.isScene!==!0&&(F=kt);let V=Ht.get(w),Y=b.state.lights,At=b.state.shadowsArray,Bt=Y.state.version,Rt=rt.getParameters(w,Y.state,At,F,J,b.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(Rt),qt=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=C.get(w.envMap||V.environment,te),V.envMapRotation=V.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Et),qt=new Map,V.programs=qt,V.programVariants=new Map);let _e=qt.get(Lt);if(_e!==void 0){if(V.currentProgram===_e&&V.lightsStateVersion===Bt)return tn(w,Rt),_e}else Rt.uniforms=rt.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,J,Rt),w.onBeforeCompile(Rt,A),_e=rt.acquireProgram(Rt,Lt),qt.set(Lt,_e),V.uniforms=Rt.uniforms;let Gt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=et.uniform),tn(w,Rt),V.needsLights=xc(w),V.lightsStateVersion=Bt,V.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.sunLights.value=Y.state.sun,Gt.sunLightShadows.value=Y.state.sunShadow,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Gt.sunShadowCascade.value=Y.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=mn(b.state.lightProbeGridArray),V.currentProgram=_e,V.uniformsList=null,_e}function So(w,F,J,V,Y){let At=Ht.get(w),Bt=At.currentProgram.id+","+V+","+Y,Rt=At.programVariants.get(Bt);return Rt===void 0?(Rt=Si(w,F,J),At.programVariants.set(Bt,Rt)):(At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=V,At.toneMapping=Y),Rt}function gn(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Ta.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function tn(w,F){let J=Ht.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Fi(w,F,J,V,Y){F.isScene!==!0&&(F=kt),Yt.resetTextureUnits();let At=F.fog,Bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Rt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:xe.workingColorSpace,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qt=C.get(V.envMap||Bt,Lt),te=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,_e=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Gt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,en=!!J.morphAttributes.color,ze=Cr;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ze=A.toneMapping);let Ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dn=Ue!==void 0?Ue.length:0,zt=Ht.get(V),Jn=b.state.lights;if(ft===!0&&(k===!0||w!==P)){let ke=w===P&&V.id===X;et.setState(V,w,ke)}let we=!1,Us=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Jn.state.version||Y.isBatchedMesh&&zt.batching===!1||!Y.isBatchedMesh&&zt.batching===!0||Y.isBatchedMesh&&zt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&zt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&zt.instancing===!1||!Y.isInstancedMesh&&zt.instancing===!0||Y.isSkinnedMesh&&zt.skinning===!1||!Y.isSkinnedMesh&&zt.skinning===!0||Y.isInstancedMesh&&zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&zt.instancingMorph===!1&&Y.morphTexture!==null||zt.envMap!==qt||V.fog===!0&&zt.fog!==At||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==et.numPlanes||zt.numIntersection!==et.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==_e||zt.morphTargets!==Gt||zt.morphNormals!==me||zt.morphColors!==en||zt.morphTargetsCount!==Dn||zt.numLightProbeGrids!==mn(b.state.lightProbeGridArray)?we=!0:(zt.outputColorSpace!==Rt||zt.toneMapping!==ze)&&(Us=!0):(we=!0,zt.__version=V.version);let Nn=zt.currentProgram;(we===!0||Us===!0)&&(Nn=Us===!0?So(V,F,Y,Rt,ze):Si(V,F,Y),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Nn,zt));let vc=!1,os=!1,Os=!1,Te=Nn.getUniforms(),bn=zt.uniforms;if(gt.useProgram(Nn.program)&&(vc=!0,os=!0,Os=!0),V.id!==X&&(X=V.id,os=!0),vc||P!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(O,"projectionMatrix",w.projectionMatrix),Te.setValue(O,"viewMatrix",w.matrixWorldInverse);let _n=Te.map.cameraPosition;_n!==void 0&&_n.setValue(O,Xt.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),P!==w&&(P=w,os=!0,Os=!0)}if(zt.needsLights&&(Jn.state.sunShadowMap.length>0&&Te.setValue(O,"sunShadowMap",Jn.state.sunShadowMap,Yt),Jn.state.directionalShadowMap.length>0&&Te.setValue(O,"directionalShadowMap",Jn.state.directionalShadowMap,Yt),Jn.state.spotShadowMap.length>0&&Te.setValue(O,"spotShadowMap",Jn.state.spotShadowMap,Yt),Jn.state.pointShadowMap.length>0&&Te.setValue(O,"pointShadowMap",Jn.state.pointShadowMap,Yt)),Y.isSkinnedMesh){Te.setOptional(O,Y,"bindMatrix"),Te.setOptional(O,Y,"bindMatrixInverse");let ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Te.setValue(O,"boneTexture",ke.boneTexture,Yt))}Y.isBatchedMesh&&(Te.setOptional(O,Y,"batchingTexture"),Te.setValue(O,"batchingTexture",Y._matricesTexture,Yt),Te.setOptional(O,Y,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",Y._indirectTexture,Yt),Te.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",Y._colorsTexture,Yt));let $i=J.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&I.update(Y,J,Nn),(os||zt.receiveShadow!==Y.receiveShadow)&&(zt.receiveShadow=Y.receiveShadow,Te.setValue(O,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(bn.envMapIntensity.value=F.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=ow()),os){if(Te.setValue(O,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&La(bn,Os),At&&V.fog===!0&&Mt.refreshFogUniforms(bn,At),Mt.refreshMaterialUniforms(bn,V,yt,Ct,b.state.transmissionRenderTarget[w.id]),zt.needsLights&&zt.numLightProbeGrids>0){let ke=y,_n=0;for(let cr of b.state.lightProbeGridArray)cr.texture!==null&&(ke.textures[_n]=cr.texture,ke.min[_n]=cr.boundingBox.min,ke.max[_n]=cr.boundingBox.max,ke.resolution[_n]=cr.resolution,ke.intensity[_n]=cr.intensity,_n++);for(let cr in ke)ke[cr].length=_n;bn.probesSH.value=ke.textures,bn.probesMin.value=ke.min,bn.probesMax.value=ke.max,bn.probesResolution.value=ke.resolution,bn.probesIntensity.value=ke.intensity}Ta.upload(O,gn(zt),bn,Yt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ta.upload(O,gn(zt),bn,Yt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(O,"center",Y.center),Te.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Te.setValue(O,"normalMatrix",Y.normalMatrix),Te.setValue(O,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let ke=V.uniformsGroups;for(let _n=0,cr=ke.length;_n<cr;_n++){let g0=ke[_n];st.update(g0,Nn),st.bind(g0,Nn)}}return Nn}function La(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function xc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,F,J){let V=Ht.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ht.get(w.texture).__webglTexture=F,Ht.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let J=Ht.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){K=w,q=F,z=J;let V=null,Y=!1,At=!1;if(w){let Rt=Ht.get(w);if(Rt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,Rt.__webglFramebuffer),ht.copy(w.viewport),bt.copy(w.scissor),Vt=w.scissorTest,gt.viewport(ht),gt.scissor(bt),gt.setScissorTest(Vt),X=-1;return}else if(Rt.__webglFramebuffer===void 0)Yt.setupRenderTarget(w);else if(Rt.__hasExternalTextures)Yt.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let te=w.depthTexture;if(Rt.__boundDepthTexture!==te){if(te!==null&&Ht.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(At=!0);let qt=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?V=qt[F][J]:V=qt[F],Y=!0):w.samples>0&&Yt.useMultisampledRTT(w)===!1?V=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[J]:V=qt,ht.copy(w.viewport),bt.copy(w.scissor),Vt=w.scissorTest}else ht.copy(Nt).multiplyScalar(yt).round(),bt.copy(Wt).multiplyScalar(yt).round(),Vt=Ut;if(J!==0&&(V=N),gt.bindFramebuffer(O.FRAMEBUFFER,V)&&gt.drawBuffers(w,V),gt.viewport(ht),gt.scissor(bt),gt.setScissorTest(Vt),Y){let Rt=Ht.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,J)}else if(At){let Rt=F;for(let Lt=0;Lt<w.textures.length;Lt++){let qt=Ht.get(w.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,J,Rt)}}else if(w!==null&&J!==0){let Rt=Ht.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,J)}X=-1};function ss(w){let F=Ht.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Kt.textureFormatReadable(w.format),F.__typeReadable=Kt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,V,Y,At,Bt,Rt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);try{let te=w.textures[Rt],_e=te.format,Gt=te.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let me=ss(te);if(me.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-V&&J>=0&&J<=w.height-Y&&O.readPixels(F,J,V,Y,dt.convert(_e),dt.convert(Gt),At)}finally{gt.bindFramebuffer(O.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,V,Y,At,Bt,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(F>=0&&F<=w.width-V&&J>=0&&J<=w.height-Y){let qt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let te=w.textures[Rt],_e=te.format,Gt=te.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let me=ss(te);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,en),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(F,J,V,Y,dt.convert(_e),dt.convert(Gt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(O.READ_FRAMEBUFFER,qt);let ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await C_(O,ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,en),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(en),O.deleteSync(ze),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){let V=Math.pow(2,-J),Y=Math.floor(w.image.width*V),At=Math.floor(w.image.height*V),Bt=F!==null?F.x:0,Rt=F!==null?F.y:0;Yt.setTexture2D(w,0),gt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Bt,Rt,Y,At),gt.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,V=null,Y=0,At=0){let Bt,Rt,Lt,qt,te,_e,Gt,me,en,ze=w.isCompressedTexture?w.mipmaps[At]:w.image;if(J!==null)Bt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,te=J.min.y,_e=J.isBox3?J.min.z:0;else{let Te=Math.pow(2,-Y);Bt=Math.floor(w.width*Te),Rt=Math.floor(w.height*Te),w.isDataArrayTexture?Lt=ze.depth:w.isData3DTexture?Lt=Math.floor(ze.depth*Te):Lt=1,qt=0,te=0,_e=0}V!==null?(Gt=V.x,me=V.y,en=V.z):(Gt=0,me=0,en=0);let Ue=dt.convert(F.format),Dn=dt.convert(F.type),zt;F.isData3DTexture?(Yt.setTexture3D(F,0),zt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),zt=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),zt=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Jn=gt.getParameter(O.UNPACK_ROW_LENGTH),we=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=gt.getParameter(O.UNPACK_SKIP_PIXELS),Nn=gt.getParameter(O.UNPACK_SKIP_ROWS),vc=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,ze.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ze.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,te),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,_e);let os=w.isDataArrayTexture||w.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Te=Ht.get(w),bn=Ht.get(F),$i=Ht.get(Te.__renderTarget),ke=Ht.get(bn.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,$i.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let _n=0;_n<Lt;_n++)os&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(w).__webglTexture,Y,_e+_n),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,At,en+_n)),O.blitFramebuffer(qt,te,qt+Bt,te+Rt,Gt,me,Gt+Bt,me+Rt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Ht.has(w)){let Te=Ht.get(w),bn=Ht.get(F);gt.bindFramebuffer(O.READ_FRAMEBUFFER,B),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let $i=0;$i<Lt;$i++)os?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.__webglTexture,Y,_e+$i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,Y),Os?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,At,en+$i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,At),Y!==0?O.blitFramebuffer(qt,te,qt+Bt,te+Rt,Gt,me,Gt+Bt,me+Rt,O.COLOR_BUFFER_BIT,O.NEAREST):Os?O.copyTexSubImage3D(zt,At,Gt,me,en+$i,qt,te,Bt,Rt):O.copyTexSubImage2D(zt,At,Gt,me,qt,te,Bt,Rt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Os?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(zt,At,Gt,me,en,Bt,Rt,Lt,Ue,Dn,ze.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,At,Gt,me,en,ze.width,ze.height,Lt,Ue,ze.data):O.texSubImage3D(zt,At,Gt,me,en,Bt,Rt,Lt,Ue,Dn,ze):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,Gt,me,Bt,Rt,Ue,Dn,ze.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,Gt,me,ze.width,ze.height,Ue,ze.data):O.texSubImage2D(O.TEXTURE_2D,At,Gt,me,Bt,Rt,Ue,Dn,ze);gt.pixelStorei(O.UNPACK_ROW_LENGTH,Jn),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,vc),At===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),gt.unbindTexture()},this.initRenderTarget=function(w){Ht.get(w).__webglFramebuffer===void 0&&Yt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Yt.setTextureCube(w,0):w.isData3DTexture?Yt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Yt.setTexture2DArray(w,0):Yt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){q=0,z=0,K=null,gt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var df=class extends ao{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new li;t.deleteAttribute("uv");let e=new Qe({side:Pn}),n=new Qe,i=new Jl(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ge(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new xi(t,n,6),a=new qn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ge(t,Ra(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ge(t,Ra(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ge(t,Ra(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ge(t,Ra(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ge(t,Ra(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new ge(t,Ra(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ra(r){return new Wl({color:0,emissive:16777215,emissiveIntensity:r})}function pf(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new on;l.morphTargetsRelative=a;let c=0;for(let h=0;h<r.length;++h){let f=r[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(f)}for(let h in s){let f=vx(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][d]);let p=vx(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function vx(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ci:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Li(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let g=h.getComponent(d,p);a.setComponent(d+f,p,g)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var aw=new Float64Array(1),P3=new Int32Array(aw.buffer);var dc=new U;function Zi(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;dc.copy(t),dc[n]=0,dc.normalize();let c=.5*o/(o+a),h=1-dc.angleTo(r)/l;return Math.sign(dc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var mf=class r extends li{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,g=new U,m=.5/o;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*s,f[_+1]=h.y*Math.sign(l.y)+c.y*s,f[_+2]=h.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),u[v+0]=Zi(g,c,"z","y",s,n),u[v+1]=1-Zi(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),u[v+0]=1-Zi(g,c,"z","y",s,n),u[v+1]=1-Zi(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),u[v+0]=1-Zi(g,c,"x","z",s,t),u[v+1]=Zi(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),u[v+0]=1-Zi(g,c,"x","z",s,t),u[v+1]=1-Zi(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),u[v+0]=1-Zi(g,c,"x","y",s,t),u[v+1]=1-Zi(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),u[v+0]=Zi(g,c,"x","y",s,t),u[v+1]=1-Zi(g,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var yx={R:[[[.238,.429],[.49,.429],[.5022,.4295],[.5134,.431],[.5238,.4335],[.5331,.437],[.5415,.4415],[.549,.447],[.5554,.4534],[.5607,.4608],[.5647,.469],[.5677,.4781],[.5694,.4881],[.57,.499],[.5694,.5099],[.5677,.5199],[.5647,.529],[.5607,.5372],[.5554,.5446],[.549,.551],[.5415,.5565],[.5331,.561],[.5238,.5645],[.5134,.567],[.5022,.5685],[.49,.569],[.202,.569],[.318,.685],[.318,0],[.06,0],[.06,.75],[.53,.75],[.5594,.7491],[.5875,.7465],[.6144,.7421],[.64,.736],[.6644,.7281],[.6875,.7185],[.7092,.7073],[.7292,.6948],[.7475,.6809],[.7642,.6656],[.7792,.649],[.7925,.631],[.804,.6118],[.8133,.5914],[.8206,.57],[.8258,.5474],[.829,.5238],[.83,.499],[.829,.4748],[.8258,.4516],[.8206,.4294],[.8133,.4081],[.804,.3878],[.7925,.3685],[.7792,.3504],[.7642,.3337],[.7475,.3184],[.7292,.3045],[.7092,.292],[.6875,.281],[.6644,.2715],[.64,.2638],[.6144,.2577],[.5875,.2534],[.5594,.2509],[.53,.25],[.238,.25]],[[.326,.351],[.611,.351],[.86,0],[.565,0]]],A:[[[.238,.126],[.238,.331],[.749,.331],[.749,.126]],[[.67,.75],[.999,0],[.724,0],[.465,.636],[.531,.636],[.272,0],[-.003,0],[.326,.75]]],G:[[[.84,.324],[.8381,.3021],[.8352,.2805],[.8311,.2591],[.826,.238],[.8198,.2171],[.8125,.1965],[.8041,.1764],[.7944,.1569],[.7835,.1383],[.7714,.1203],[.7581,.103],[.7435,.0865],[.7277,.0709],[.7104,.0564],[.6919,.0431],[.6719,.0309],[.6507,.0199],[.628,.01],[.6039,.0014],[.5784,-.0056],[.5515,-.011],[.5231,-.0149],[.4933,-.0172],[.462,-.018],[.4333,-.0173],[.4051,-.0152],[.3774,-.0118],[.3502,-.0069],[.3236,-6e-4],[.2975,.007],[.2722,.016],[.2478,.0264],[.2245,.0381],[.2022,.0512],[.1808,.0657],[.1605,.0815],[.1414,.0987],[.1237,.1172],[.1074,.137],[.0925,.1582],[.079,.1807],[.067,.2045],[.0566,.2297],[.0481,.2561],[.0415,.2839],[.0368,.3129],[.0339,.3433],[.033,.375],[.0339,.4067],[.0368,.4371],[.0415,.4661],[.0481,.4939],[.0566,.5203],[.067,.5455],[.0791,.5693],[.0927,.5918],[.1077,.613],[.1243,.6328],[.1424,.6513],[.162,.6685],[.1829,.6843],[.2048,.6988],[.2278,.7119],[.2518,.7236],[.2769,.734],[.303,.743],[.33,.7506],[.3578,.7569],[.3862,.7618],[.4154,.7652],[.4454,.7673],[.476,.768],[.5183,.7669],[.5585,.7637],[.5966,.7584],[.6327,.7509],[.6666,.7413],[.6985,.7295],[.7283,.7159],[.7562,.7007],[.782,.6839],[.8058,.6655],[.8277,.6455],[.8475,.624],[.8653,.6011],[.8809,.577],[.8944,.5517],[.9057,.5253],[.9149,.4978],[.922,.469],[.663,.469],[.6595,.4781],[.6551,.4867],[.6496,.4949],[.6432,.5026],[.6358,.5098],[.6275,.5165],[.6183,.5228],[.6086,.5285],[.5981,.5337],[.5871,.5385],[.5753,.5427],[.563,.5465],[.5501,.5497],[.5367,.5523],[.5228,.5544],[.5083,.5558],[.4934,.5567],[.478,.557],[.4591,.5565],[.4411,.5548],[.424,.5521],[.4078,.5483],[.3924,.5435],[.378,.5375],[.3645,.5304],[.3522,.5222],[.3409,.5129],[.3307,.5024],[.3215,.4908],[.3135,.478],[.3066,.464],[.301,.4488],[.2966,.4323],[.2935,.4144],[.2916,.3954],[.291,.375],[.2917,.3543],[.2938,.3348],[.2974,.3165],[.3023,.2994],[.3087,.2836],[.3165,.269],[.3256,.2556],[.3359,.2434],[.3475,.2325],[.3603,.2228],[.3743,.2143],[.3895,.207],[.4058,.2009],[.4231,.1959],[.4414,.192],[.4606,.1892],[.4808,.1876],[.502,.187],[.5226,.1874],[.5424,.1886],[.5615,.1906],[.5798,.1934],[.5973,.1971],[.614,.2015],[.6298,.2068],[.6446,.2129],[.6584,.22],[.6711,.2279],[.6828,.2368],[.6935,.2465],[.703,.2571],[.7112,.2687],[.7181,.2811],[.7237,.2945],[.728,.3088],[.731,.324]],[[.518,.224],[.518,.401],[.928,.401],[.928,0],[.749,0],[.711,.287],[.756,.224]]],H:[[[.06,.75],[.318,.75],[.318,0],[.06,0]],[[.638,.75],[.896,.75],[.896,0],[.638,0]],[[.206,.497],[.739,.497],[.739,.269],[.206,.269]]],V:[[[.54,.118],[.434,.118],[.701,.75],[.971,.75],[.631,0],[.337,0],[-.003,.75],[.273,.75]]],"@":[[[.6465,.3284],[.6417,.297],[.6348,.2678],[.6257,.2407],[.6146,.2159],[.6014,.1932],[.586,.1728],[.5686,.1551],[.5492,.1405],[.5278,.1293],[.5044,.1212],[.479,.1164],[.4516,.1147],[.4325,.1155],[.4142,.1177],[.3966,.1214],[.3798,.1266],[.3638,.1333],[.3486,.1415],[.3343,.151],[.3211,.1617],[.309,.1737],[.298,.1868],[.288,.2011],[.2791,.2166],[.2715,.2331],[.2653,.2505],[.2604,.2687],[.2569,.2877],[.2549,.3077],[.2542,.3284],[.2549,.3493],[.2569,.3694],[.2604,.3885],[.2652,.4067],[.2714,.4241],[.2789,.4406],[.2877,.456],[.2976,.4702],[.3086,.4833],[.3208,.4951],[.334,.5058],[.3484,.5153],[.3637,.5235],[.3797,.5302],[.3966,.5354],[.4142,.5391],[.4325,.5414],[.4516,.5421],[.4708,.5414],[.489,.5391],[.5062,.5354],[.5223,.5301],[.5375,.5234],[.5516,.5151],[.5648,.5055],[.577,.4948],[.5882,.4828],[.5985,.4697],[.6079,.4555],[.6163,.4401],[.6238,.4236],[.6303,.4063],[.6358,.3881],[.6403,.3691],[.6439,.3492]],[[.4284,.3284],[.429,.3164],[.4308,.3052],[.4339,.2948],[.4381,.2852],[.4436,.2764],[.4504,.2684],[.4581,.2614],[.4665,.2557],[.4756,.2513],[.4854,.2481],[.496,.2462],[.5072,.2456],[.519,.2463],[.5306,.2482],[.5419,.2515],[.5529,.2561],[.5637,.262],[.5741,.2692],[.584,.2773],[.5927,.2862],[.6003,.2957],[.6067,.306],[.6121,.3169],[.6164,.3284],[.6121,.34],[.6067,.3509],[.6003,.3611],[.5927,.3706],[.584,.3795],[.5741,.3877],[.5637,.3949],[.5529,.4008],[.5419,.4054],[.5306,.4086],[.519,.4106],[.5072,.4112],[.4997,.411],[.4924,.4101],[.4855,.4086],[.4788,.4066],[.4724,.4039],[.4663,.4007],[.4606,.397],[.4553,.3928],[.4504,.3882],[.446,.3832],[.442,.3777],[.4384,.3718],[.4353,.3655],[.4328,.3588],[.4309,.3518],[.4295,.3444],[.4286,.3366]],[[1.0126,.385],[1.0116,.3595],[1.0087,.3352],[1.0038,.312],[.997,.2899],[.9883,.269],[.9777,.2492],[.9652,.2306],[.9512,.2135],[.9356,.1978],[.9183,.1836],[.8995,.1707],[.879,.1593],[.8571,.1496],[.834,.1416],[.8095,.1353],[.7837,.1309],[.7567,.1282],[.7284,.1273],[.6373,.1273],[.6043,.2696],[.6244,.3284],[.6038,.3857],[.6273,.5295],[.8067,.5295],[.7771,.3284],[.8136,.1486],[.7503,.2044],[.7656,.2052],[.7802,.2071],[.794,.2103],[.807,.2147],[.8194,.2203],[.831,.2271],[.8418,.235],[.8517,.2439],[.8608,.2538],[.8691,.2648],[.8765,.2767],[.8831,.2897],[.8887,.3035],[.8934,.3181],[.8969,.3335],[.8995,.3496],[.901,.3664],[.9016,.384],[.9003,.411],[.8966,.4367],[.8904,.4612],[.8818,.4844],[.8707,.5064],[.8571,.5271],[.8412,.5465],[.8234,.5643],[.8035,.5806],[.7817,.5954],[.7578,.6086],[.7319,.6203],[.7042,.6304],[.6749,.6386],[.644,.645],[.6115,.6496],[.5774,.6523],[.5417,.6532],[.5028,.6521],[.4657,.6487],[.4303,.643],[.3967,.635],[.3647,.6247],[.3344,.6121],[.3061,.5975],[.2801,.5809],[.2562,.5625],[.2346,.5422],[.2152,.52],[.198,.4959],[.1833,.4701],[.1712,.4427],[.1619,.4139],[.1552,.3835],[.1511,.3515],[.1498,.318],[.1511,.2871],[.1551,.2575],[.1617,.2294],[.171,.2026],[.1829,.1772],[.1975,.1531],[.2145,.1306],[.2337,.1099],[.2551,.091],[.2787,.0739],[.3045,.0585],[.3324,.0449],[.3624,.0332],[.394,.0237],[.4273,.0163],[.4624,.011],[.4992,.0078],[.5377,.0068],[.5568,.007],[.576,.0077],[.5955,.0089],[.6151,.0106],[.6349,.0128],[.6548,.0155],[.6747,.0186],[.6942,.0221],[.7133,.0259],[.7321,.0302],[.7506,.0348],[.7687,.0397],[.7862,.045],[.8028,.0505],[.8186,.0563],[.8334,.0623],[.8474,.0686],[.8605,.0751],[.8605,-.0287],[.8469,-.0347],[.8325,-.0405],[.8172,-.046],[.8011,-.0513],[.7841,-.0563],[.7662,-.0611],[.7478,-.0656],[.7291,-.0697],[.71,-.0734],[.6907,-.0768],[.671,-.0799],[.6511,-.0825],[.631,-.0848],[.6112,-.0867],[.5915,-.0881],[.572,-.0892],[.5527,-.0898],[.5336,-.09],[.4842,-.0886],[.437,-.0844],[.392,-.0774],[.349,-.0676],[.3082,-.0549],[.2696,-.0395],[.2334,-.0215],[.2001,-.0013],[.1696,.0212],[.1419,.046],[.1171,.0731],[.0951,.1025],[.0762,.1338],[.0607,.1669],[.0487,.2017],[.0401,.2382],[.0349,.2765],[.0332,.3165],[.0342,.3486],[.0372,.3798],[.0422,.4099],[.0491,.439],[.0581,.4671],[.069,.4942],[.0818,.5202],[.0964,.5449],[.1126,.5683],[.1306,.5905],[.1503,.6114],[.1717,.631],[.1947,.6493],[.2193,.6661],[.2453,.6815],[.2728,.6954],[.3018,.7079],[.3323,.719],[.3641,.7285],[.3972,.7362],[.4314,.7422],[.467,.7466],[.5037,.7491],[.5417,.75],[.5882,.7487],[.6327,.745],[.6752,.7387],[.7156,.7299],[.7539,.7186],[.7902,.7048],[.8241,.6887],[.8554,.6705],[.884,.6503],[.9101,.6281],[.9335,.6038],[.9542,.5775],[.972,.5494],[.9866,.5197],[.998,.4884],[1.0061,.4555],[1.0109,.421]]],"{":[[[.44,-.111],[.4223,-.1104],[.4053,-.1084],[.3889,-.1052],[.3731,-.1008],[.358,-.095],[.3435,-.088],[.3299,-.0798],[.3174,-.0706],[.306,-.0604],[.2957,-.0491],[.2866,-.0368],[.2785,-.0235],[.2717,-.0093],[.2664,.0058],[.2626,.0216],[.2603,.0383],[.2594,.0557],[.26,.074],[.27,.219],[.2701,.2293],[.2689,.2389],[.2665,.2477],[.2629,.2559],[.2581,.2633],[.252,.27],[.245,.2758],[.2373,.2806],[.229,.2843],[.22,.2869],[.2103,.2885],[.2,.289],[.075,.289],[.075,.429],[.2,.429],[.2103,.4295],[.22,.4312],[.229,.4339],[.2373,.4377],[.245,.4425],[.252,.4485],[.2581,.4553],[.2629,.4628],[.2665,.4709],[.2689,.4796],[.2701,.489],[.27,.499],[.26,.65],[.2597,.6679],[.2608,.6851],[.2632,.7014],[.2671,.7169],[.2724,.7316],[.279,.7455],[.2869,.7585],[.2959,.7704],[.306,.7814],[.3172,.7913],[.3296,.8002],[.343,.808],[.3574,.8147],[.3724,.8202],[.3882,.8245],[.4048,.8276],[.422,.8294],[.44,.83],[.525,.83],[.525,.69],[.47,.69],[.461,.6896],[.4526,.6884],[.4447,.6865],[.4376,.6838],[.431,.6803],[.425,.676],[.4199,.6708],[.4158,.6647],[.4128,.6575],[.4108,.6493],[.4099,.6402],[.41,.63],[.42,.479],[.42,.4613],[.4175,.4447],[.4124,.4294],[.4047,.4152],[.3944,.4023],[.3815,.3905],[.3665,.3803],[.3497,.3719],[.3311,.3654],[.3108,.3607],[.2888,.3579],[.265,.357],[.265,.364],[.2888,.363],[.3108,.3602],[.3311,.3554],[.3497,.3487],[.3665,.34],[.3815,.3295],[.3944,.3174],[.4047,.3041],[.4124,.2896],[.4175,.2739],[.42,.2571],[.42,.239],[.41,.089],[.4102,.0803],[.4113,.0722],[.4135,.0646],[.4167,.0577],[.4208,.0513],[.426,.0455],[.4319,.0405],[.4384,.0363],[.4455,.0331],[.4531,.0308],[.4613,.0295],[.47,.029],[.525,.029],[.525,-.111]]],"}":[[[.075,-.111],[.075,.029],[.13,.029],[.1387,.0295],[.1469,.0308],[.1546,.0331],[.1618,.0363],[.1684,.0405],[.1745,.0455],[.1798,.0513],[.184,.0577],[.1871,.0646],[.1892,.0722],[.1901,.0803],[.19,.089],[.18,.239],[.18,.2571],[.1826,.2739],[.1878,.2896],[.1956,.3041],[.206,.3174],[.219,.3295],[.2342,.34],[.251,.3487],[.2695,.3554],[.2897,.3602],[.3115,.363],[.335,.364],[.335,.357],[.3115,.3579],[.2897,.3607],[.2695,.3654],[.251,.3719],[.2342,.3803],[.219,.3905],[.206,.4023],[.1956,.4152],[.1878,.4294],[.1826,.4447],[.18,.4613],[.18,.479],[.19,.63],[.1902,.6402],[.1893,.6493],[.1874,.6575],[.1844,.6647],[.1805,.6708],[.1755,.676],[.1697,.6803],[.1631,.6838],[.1559,.6865],[.1479,.6884],[.1393,.6896],[.13,.69],[.075,.69],[.075,.83],[.16,.83],[.178,.8294],[.1952,.8276],[.2117,.8245],[.2276,.8202],[.2426,.8147],[.257,.808],[.2705,.8002],[.2828,.7913],[.2941,.7814],[.3043,.7704],[.3135,.7585],[.3215,.7455],[.3283,.7316],[.3336,.7169],[.3374,.7014],[.3397,.6851],[.3406,.6679],[.34,.65],[.33,.499],[.33,.489],[.3312,.4796],[.3336,.4709],[.3373,.4628],[.3423,.4553],[.3485,.4485],[.3556,.4425],[.3633,.4377],[.3716,.4339],[.3805,.4312],[.39,.4295],[.4,.429],[.525,.429],[.525,.289],[.4,.289],[.39,.2885],[.3805,.2869],[.3716,.2843],[.3633,.2806],[.3556,.2758],[.3485,.27],[.3423,.2633],[.3373,.2559],[.3336,.2477],[.3312,.2389],[.33,.2293],[.33,.219],[.34,.074],[.3406,.0557],[.3397,.0383],[.3374,.0216],[.3336,.0058],[.3283,-.0093],[.3215,-.0235],[.3135,-.0368],[.3043,-.0491],[.2941,-.0604],[.2828,-.0706],[.2705,-.0798],[.257,-.088],[.2426,-.095],[.2276,-.1008],[.2117,-.1052],[.1952,-.1084],[.178,-.1104],[.16,-.111]]],"<":[[[.53,.049],[.07,.257],[.07,.4],[.53,.609],[.53,.473],[.254,.352],[.2473,.3491],[.2404,.3463],[.2335,.3438],[.2264,.3413],[.2193,.3391],[.212,.337],[.2049,.3351],[.1983,.3334],[.1923,.332],[.1867,.3308],[.1816,.3298],[.177,.329],[.1816,.3282],[.1867,.3273],[.1923,.3261],[.1983,.3248],[.2049,.3232],[.212,.3215],[.2193,.3196],[.2264,.3174],[.2335,.3151],[.2404,.3126],[.2473,.3099],[.254,.307],[.53,.186]]],"/":[[[.05,-.11],[.395,.83],[.55,.83],[.205,-.11]]],">":[[[.07,.049],[.07,.185],[.346,.306],[.3527,.3089],[.3596,.3117],[.3665,.3142],[.3736,.3167],[.3807,.3189],[.388,.321],[.3951,.3229],[.4017,.3246],[.4078,.326],[.4133,.3272],[.4184,.3282],[.423,.329],[.4184,.3298],[.4133,.3307],[.4078,.3319],[.4017,.3332],[.3951,.3348],[.388,.3365],[.3807,.3384],[.3736,.3406],[.3665,.3429],[.3596,.3454],[.3527,.3481],[.346,.351],[.07,.472],[.07,.609],[.53,.401],[.53,.258]]],"=":[[[.08,.385],[.08,.525],[.52,.525],[.52,.385]],[[.08,.135],[.08,.275],[.52,.275],[.52,.135]]],";":[[[.145,-.16],[.225,.151],[.405,.151],[.275,-.16]],[[.29,.38],[.2774,.3807],[.2655,.3828],[.2544,.3864],[.244,.3913],[.2344,.3977],[.2255,.4055],[.2177,.4144],[.2113,.424],[.2064,.4344],[.2028,.4455],[.2007,.4574],[.2,.47],[.2007,.4826],[.2028,.4945],[.2064,.5056],[.2113,.516],[.2177,.5256],[.2255,.5345],[.2344,.5423],[.244,.5487],[.2544,.5536],[.2655,.5572],[.2774,.5593],[.29,.56],[.31,.56],[.3226,.5593],[.3345,.5572],[.3456,.5536],[.356,.5487],[.3656,.5423],[.3745,.5345],[.3823,.5256],[.3887,.516],[.3936,.5056],[.3972,.4945],[.3993,.4826],[.4,.47],[.3993,.4574],[.3972,.4455],[.3936,.4344],[.3887,.424],[.3823,.4144],[.3745,.4055],[.3656,.3977],[.356,.3913],[.3456,.3864],[.3345,.3828],[.3226,.3807],[.31,.38]]],"#":[[[.07,0],[.099,.17],[.02,.17],[.02,.27],[.116,.27],[.149,.46],[.05,.46],[.05,.56],[.166,.56],[.195,.73],[.3,.73],[.271,.56],[.396,.56],[.425,.73],[.53,.73],[.501,.56],[.58,.56],[.58,.46],[.484,.46],[.451,.27],[.55,.27],[.55,.17],[.434,.17],[.405,0],[.3,0],[.329,.17],[.204,.17],[.175,0]],[[.221,.27],[.346,.27],[.379,.46],[.254,.46]]],"(":[[[.485,-.12],[.434,-.1041],[.3872,-.0849],[.3444,-.0626],[.3057,-.0371],[.271,-.0084],[.2405,.0235],[.2144,.0582],[.193,.0954],[.1764,.1351],[.1645,.1773],[.1574,.2219],[.155,.269],[.155,.45],[.1561,.4812],[.1594,.5114],[.1649,.5407],[.1726,.5691],[.1824,.5965],[.1945,.623],[.2086,.6484],[.2247,.6725],[.2426,.6954],[.2625,.717],[.2843,.7374],[.308,.7565],[.3335,.7742],[.3606,.7904],[.3892,.8051],[.4196,.8183],[.4515,.8299],[.485,.84],[.485,.69],[.4668,.6848],[.4494,.6786],[.4329,.6713],[.4172,.6629],[.4024,.6535],[.3885,.643],[.3755,.6316],[.3636,.6192],[.3528,.606],[.3429,.5919],[.3342,.5769],[.3265,.561],[.3199,.5443],[.3146,.5269],[.3104,.5088],[.3074,.4899],[.3056,.4703],[.305,.45],[.305,.269],[.3056,.2493],[.3074,.2303],[.3104,.2119],[.3146,.1941],[.3199,.177],[.3265,.1605],[.3342,.1448],[.3429,.1299],[.3528,.1159],[.3636,.1027],[.3755,.0904],[.3885,.079],[.4024,.0685],[.4172,.0591],[.4329,.0508],[.4494,.0434],[.4668,.0372],[.485,.032]]],")":[[[.115,-.12],[.115,.032],[.1332,.0372],[.1506,.0434],[.1671,.0508],[.1828,.0591],[.1976,.0685],[.2115,.079],[.2245,.0904],[.2364,.1027],[.2472,.1159],[.2571,.1299],[.2658,.1448],[.2735,.1605],[.2801,.177],[.2854,.1941],[.2896,.2119],[.2926,.2303],[.2944,.2493],[.295,.269],[.295,.45],[.2944,.4703],[.2926,.4899],[.2896,.5088],[.2854,.5269],[.2801,.5443],[.2735,.561],[.2658,.5769],[.2571,.5919],[.2474,.606],[.2366,.6192],[.2248,.6316],[.212,.643],[.1982,.6535],[.1834,.6629],[.1678,.6713],[.1511,.6786],[.1335,.6848],[.115,.69],[.115,.84],[.1488,.8299],[.1809,.8183],[.2114,.8051],[.2401,.7904],[.2672,.7742],[.2925,.7565],[.3161,.7374],[.3377,.717],[.3575,.6954],[.3754,.6725],[.3914,.6484],[.4055,.623],[.4176,.5965],[.4274,.5691],[.4351,.5407],[.4406,.5114],[.4439,.4812],[.445,.45],[.445,.269],[.4426,.2219],[.4355,.1773],[.4236,.1351],[.407,.0954],[.3856,.0582],[.3595,.0235],[.329,-.0084],[.2943,-.0371],[.2556,-.0626],[.2128,-.0849],[.166,-.1041]]]};var Dr=(r=.55)=>new Qe({roughness:r}),$={bg:Dr(.9),ink:Dr(.4),card:Dr(),cardInk:Dr(),a:Dr(.35),b:Dr(.35),c:Dr(.5),d:Dr(.5),e:Dr(.35),road:Dr(.85)},qe=new Qe({color:"#1d1238",roughness:.4}),Oi=new Qe({color:"#fff3c4",emissive:"#ffdf7a",emissiveIntensity:.25,roughness:.4});function Q(r,t,e=0,n=0,i=0){return t.position.set(e,n,i),r.add(t),t}function Ee(r,t,e=!0){let n=new ge(r,t);return n.castShadow=e,n.receiveShadow=e,n}function jt(r,t,e,n,i=.12){return Ee(new mf(r,t,e,4,Math.min(i,r/2.01,t/2.01,e/2.01)).translate(0,t/2,0),n)}var ln=(r,t,e,n=r,i=28)=>Ee(new yn(n,r,t,i).translate(0,t/2,0),e),Be=(r,t)=>Ee(new Rs(r,24,16),t),pc=r=>r.reduce((t,e,n)=>{let i=r[(n+1)%r.length];return t+e[0]*i[1]-i[0]*e[1]},0)/2;function gf(r,t,e,n,i=.09){let s=yx[r],o=Math.sign(pc(s.reduce((u,p)=>Math.abs(pc(u))>Math.abs(pc(p))?u:p))),a=u=>u.map(([p,g])=>new ct(p*t,g*t)),l=s.filter(u=>Math.sign(pc(u))!==o),c=s.filter(u=>Math.sign(pc(u))===o).map((u,p)=>{let g=new Ni(a(u));return p===0&&g.holes.push(...l.map(m=>new lo(a(m)))),new wr(g,{depth:e-i*2,bevelEnabled:!0,bevelThickness:i,bevelSize:i*.55,bevelSegments:5,curveSegments:8})}),h=pf(c);h.computeBoundingBox();let f=h.boundingBox;h.translate(-(f.min.x+f.max.x)/2,-f.min.y,-(f.min.z+f.max.z)/2);let d=Ee(h,n);return d.userData.width=f.max.x-f.min.x,d}function Ji(r,t,e){let n=document.createElement("canvas");n.width=r,n.height=t;let i=n.getContext("2d"),s=new Il(n);s.colorSpace=ri,s.anisotropy=8;let o=()=>{i.clearRect(0,0,r,t),e(i,r,t),s.needsUpdate=!0};return o(),{t:s,redraw:o}}function hi(r,t,e,n=!1){return new ge(new Yi(r,t),new qi({map:e,transparent:n,toneMapped:!1}))}var ns=r=>Math.min(1,Math.max(0,r));function c0(r){return r=ns(r),r<1/2.75?7.5625*r*r:r<2/2.75?7.5625*(r-=1.5/2.75)*r+.75:r<2.5/2.75?7.5625*(r-=2.25/2.75)*r+.9375:7.5625*(r-=2.625/2.75)*r+.984375}var lw="'Unbounded', sans-serif",yo=(r,t=512,e=160,n="#ffffff",i="#20124d")=>Ji(t,e,s=>{s.fillStyle=n,s.beginPath(),s.roundRect(4,4,t-8,e-8,e*.3),s.fill(),s.fillStyle=i;let o=e*.52;do s.font=`800 ${o}px ${lw}`;while(s.measureText(r).width>t-e*.5&&--o>8);s.textAlign="center",s.textBaseline="middle",s.fillText(r,t/2,e/2+3)}).t;function _f(r=1){let t=new Qt,e=new Qe({color:"#ffd91a",roughness:.28}),n=new Qe({color:"#ff7a1a",roughness:.35});Q(t,Be(1,e),0,.72,0).scale.set(1.2,.8,.95);let s=Q(t,Ee(new rr(.42,.8,20),e),-1.08,1.05,0);s.rotation.z=.85,Q(t,Be(.66,e),.6,1.72,0),Q(t,Be(.32,n),1.22,1.6,0).scale.set(1.15,.42,1);for(let a of[-.3,.3])Q(t,Be(.12,qe),1.04,1.92,a),Q(t,Be(.04,$.d),1.13,1.97,a*1.1);for(let a of[-.85,.85])Q(t,Be(.5,e),-.15,.85,a).scale.set(1.15,.6,.35);return t.scale.setScalar(r),t}function xf(){let r=new Qt,t=Q(r,new Qt,0,.5,0);r.add(ln(1.7,.35,qe,1.55,40));for(let o=0;o<8;o++){let a=o/8*Math.PI*2;Q(r,Be(.1,Oi),Math.cos(a)*1.55,.36,Math.sin(a)*1.55)}let e=[[0,0],[.5,0],[.72,.7],[.74,1.7],[.55,2.7],[.2,3.4],[0,3.55]].map(([o,a])=>new ct(o,a));Q(t,Ee(new As(new Er(e).getPoints(40),36),$.d),0,.3,0),Q(t,Ee(new As(new Er([[.6,0],[.38,.55],[.12,.98],[0,1.03]].map(([o,a])=>new ct(o,a))).getPoints(20),36),$.b),0,2.88,0),Q(t,Be(.3,Oi),0,2.05,.68).scale.z=.4;let n=Q(t,Ee(new vi(.32,.07,10,28),$.a),0,2.05,.76);n.rotation.x=-.14;for(let o=0;o<3;o++){let a=Q(t,new Qt);a.rotation.y=o/3*Math.PI*2+.5,Q(a,jt(.75,1,.14,$.b,.07),.85,0,0)}let i=Q(t,new ge(new rr(.42,1.7,20).rotateX(Math.PI).translate(0,-.6,0),new qi({color:"#ffb02e"})));i.visible=!1;let s=-1;return{g:r,ship:t,get flying(){return s>=0},launch(){s<0&&(s=0)},tick(o,a){if(!(s<0)){if(s+=a,i.visible=s<3.4||s>5.2,i.scale.set(1,.9+Math.sin(o*50)*.2,1),s<.6){t.position.set(Math.sin(o*70)*.04,.5,0);return}if(s<3.4)t.position.y=.5+(s-.6)**2*6;else if(s<5.2)t.position.y=60;else if(s<7.6){let l=1-(s-5.2)/2.4;t.position.y=.5+40*l*l*l}else t.position.set(0,.5,0),i.visible=!1,s=-1}}}}function vf(){let r=new Qt,t=Q(r,new Qt,0,4.3,0),e=[],n=[$.a,$.b,$.c,$.e];for(let o of[-.75,.75]){for(let a of[-1,1]){let l=Q(r,ln(.13,4.8,$.d,.1),a*1.7,0,o);l.rotation.z=a*.375}Q(t,Ee(new vi(3.3,.09,10,64),$.d),0,0,o*.7);for(let a=0;a<4;a++){let l=Q(t,jt(6.5,.08,.08,$.d,.03),0,0,o*.7);l.rotation.z=a/4*Math.PI}}let i=Q(t,Ee(new yn(.34,.34,1.7,24).rotateX(Math.PI/2),$.b));i.castShadow=!0;for(let o=0;o<8;o++){let a=Q(t,new Qt,Math.cos(o/8*Math.PI*2)*3.3,Math.sin(o/8*Math.PI*2)*3.3,0);Q(a,jt(.9,.62,.8,n[o%4],.2),0,-.85,0),Q(a,jt(1,.1,.9,$.d,.05),0,-.06,0),e.push(a)}let s={v:.25};return{g:r,spin(){s.v=2.4},tick(o,a){s.v+=(.25-s.v)*Math.min(1,a*.6),t.rotation.z+=s.v*a;for(let l of e)l.rotation.z=-t.rotation.z+Math.sin(o*2)*s.v*.08}}}function yf(){let r=new Qt;r.add(jt(3.3,1.15,1.2,$.a,.16)),Q(r,jt(3.5,.14,1.4,$.d,.06),0,1.13,0);for(let i of[-1.5,1.5])Q(r,ln(.07,2.7,$.d),i,0,-.4);for(let i=0;i<7;i++){let s=Q(r,jt(.53,.1,1.9,i%2?$.d:$.b,.05),(i-3)*.52,2.72,.1);s.rotation.x=.24}Q(r,hi(1.9,.6,yo("CHAI"),!0),0,.62,.612);let t=new Qe({color:"#c9762f",roughness:.25});for(let i of[-.9,-.45])Q(r,ln(.11,.3,t,.15),i,1.27,.25);Q(r,Be(.36,$.e),.7,1.5,0).scale.y=.8;let e=Q(r,ln(.05,.5,$.e),1,1.45,0);e.rotation.z=-.9;let n=Array.from({length:5},()=>Q(r,new ge(new Rs(.14,12,8),new Qe({color:"#fff",transparent:!0,opacity:.6}))));return{g:r,tick(i){n.forEach((s,o)=>{let a=(i*.4+o/5)%1;s.position.set(.7+Math.sin(i*2+o)*.1,1.8+a*1.3,0),s.scale.setScalar(.4+a),s.material.opacity=.6*(1-a)})}}}function Mx(){let r=new Qt,t=[],e=(s,o,a)=>{let l=Q(r,new Qt,s,0,0);Q(l,jt(2.5,1,1.15,a,.18),0,.4,0),Q(l,hi(2,.62,yo(o),!0),0,.92,.582);for(let c of[-.75,.75])Q(l,Ee(new yn(.28,.28,1.25,20).rotateX(Math.PI/2),qe),c,.28,0);return l},n=Q(r,new Qt);Q(n,jt(2.4,.4,1.2,qe,.12),0,.3,0),Q(n,Ee(new yn(.52,.52,1.7,28).rotateZ(Math.PI/2),$.b),.35,1.15,0),Q(n,jt(.95,1.45,1.2,$.a,.16),-.75,.6,0),Q(n,jt(1.15,.14,1.4,$.d,.06),-.75,2.05,0),Q(n,ln(.15,.55,qe,.24),.85,1.6,0),Q(n,Be(.17,Oi),1.24,1.2,0);for(let s of[-.75,.05,.8])Q(n,Ee(new yn(.3,.3,1.3,20).rotateX(Math.PI/2),$.e),s,.3,0);e(-2.9,"build",$.c),e(-5.7,"test",$.e),e(-8.5,"deploy",$.a);for(let s=0;s<6;s++){let o=Be(.22,new Qe({color:"#fff",roughness:1}));o.receiveShadow=!1,t.push(Q(r,o))}let i={v:4.2,x:-20};return{g:r,whistle(){i.v=15},tick(s,o,a,l){i.v+=(4.2-i.v)*Math.min(1,o*.5),i.x+=i.v*o,i.x>l&&(i.x=a),r.position.x=i.x,t.forEach((c,h)=>{let f=(s*.7+h/6)%1;c.position.set(.85-f*2.6,2.3+f*1.7,0),c.scale.setScalar(.35+f*1.3*(1-f*.6))})}}}function Sx(r,t){let e=new Qt;for(let n=0;n<8;n++)e.add(Ee(new Rs(1.25,8,20,n/8*Math.PI*2,Math.PI/4),n%2?r:t));Q(e,Ee(new rr(.85,.9,24,1,!0).rotateX(Math.PI),t),0,-1.35,0),Q(e,jt(.55,.42,.55,qe,.1),0,-2.35,0);for(let n of[-.24,.24])Q(e,ln(.02,.55,qe),n,-2,0);return e.children.forEach(n=>{n.receiveShadow=!1}),e}var gc,mc={on:!1};function Tx(){return mc.on=!mc.on,mc.on&&(gc??=new AudioContext,gc.resume(),ye("chime")),mc.on}function lr(r,t,e,n,i=.12,s=0){let o=gc,a=o.createOscillator(),l=o.createGain(),c=o.currentTime+s;a.type=r,a.frequency.setValueAtTime(t,c),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.012),l.gain.exponentialRampToValueAtTime(1e-4,c+n),a.connect(l).connect(o.destination),a.start(c),a.stop(c+n+.02)}function bx(r,t,e){let n=gc,i=n.createBuffer(1,n.sampleRate*r,n.sampleRate),s=i.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=(Math.random()*2-1)*(1-c/s.length)**2;let o=n.createBufferSource(),a=n.createBiquadFilter(),l=n.createGain();o.buffer=i,a.type="lowpass",a.frequency.value=e,l.gain.value=t,o.connect(a).connect(l).connect(n.destination),o.start()}function ye(r){!mc.on||!gc||(r==="pop"?lr("sine",420+Math.random()*260,900,.12):r==="boing"?lr("triangle",160,620,.32,.16):r==="honk"?(lr("square",392,388,.22,.05),lr("square",494,490,.22,.05)):r==="chime"?[660,880,1175].forEach((t,e)=>lr("sine",t,t,.35,.09,e*.08)):r==="crash"?(bx(.28,.25,1400),lr("triangle",210,70,.2,.12)):r==="whistle"?(lr("sine",880,860,.5,.07),lr("sine",1108,1080,.5,.06)):r==="quack"?(lr("sawtooth",520,250,.14,.08),lr("sawtooth",500,230,.16,.08,.2)):(bx(1.8,.35,500),lr("sawtooth",60,260,1.7,.06)))}var wn={x:178,z:0,r:25},Mf=class{constructor(t){this.api=t;let e=this.root;e.position.set(wn.x,0,wn.z);let n=(v,M,y,T=0,b=0)=>{let x=Q(e,new ge(v.rotateX(-Math.PI/2),M),T,y,b);return x.receiveShadow=!0,x};n(new xa(wn.r-1.1,wn.r-.7,96),$.d,.02),n(new ws(4.2,48),$.a,.02,0,6),n(new xa(3.4,3.7,48),$.d,.03,0,6);for(let v=0;v<44;v++){let M=v/44*Math.PI*2;Q(e,jt(.42,.7,.42,v%2?$.b:$.d,.12),Math.cos(M)*wn.r,0,Math.sin(M)*wn.r)}let i=new xi(new yn(.13,.15,.05,10),$.d,170),s=new xi(new rr(.13,.34,6).translate(0,.17,0),$.c,170),o=new ve;for(let v=0;v<170;v++){let M=v*2.39996,y=Math.sqrt((v+.5)/170)*(wn.r-1.8),T=(b,x,S,R)=>b.setMatrixAt(v,o.makeTranslation(x,Math.hypot(x,S-6)<4.4||Math.abs(x+13)<2.5&&S<-1||Math.abs(x)<2&&S<-3&&S>-9.5?-3:R,S));T(i,Math.cos(M)*y,Math.sin(M)*y,.03),T(s,Math.cos(M+.4)*y+.3,Math.sin(M+.4)*y,0)}for(let v of[i,s])v.receiveShadow=!0,v.frustumCulled=!1,e.add(v);n(new Yi(4.4,15),$.road,.02,-13,-9),this.board("Bug bowling",-13,-17.6,$.b);let a=["404","500","null","NaN","502","n+1","race","leak","typo","403"],l=0;for(let v=0;v<4;v++)for(let M=0;M<=v;M++){let y=new Qt,T=[[0,0],[.24,0],[.36,.5],[.31,.88],[.15,1.25],[.21,1.52],[.12,1.74],[0,1.78]].map(([b,x])=>new ct(b,x));y.add(Ee(new As(new Er(T).getPoints(24),22),$.d)),Q(y,Ee(new yn(.185,.17,.09,22),$.b),0,1.2,0),Q(y,hi(.6,.27,yo(a[l++],256,112,"#ff4169","#ffffff"),!0),0,.6,.38),this.body(y,"pin",-13+(M-v/2)*1,-12.4-v*.95,.36,1.7,.25)}let c=new Qt;c.add(Be(.85,$.a));for(let[v,M]of[[-.18,.72],[.18,.72],[0,.5]])Q(c,Be(.1,qe),v,M,Math.sqrt(.7-v*v-M*M));this.body(c,"ball",-13,-3.5,.85,0,1.6);let h=Q(e,new Qt,14,0,-13);for(let v of[-2.4,2.4])Q(h,ln(.13,2.4,$.d),v,0,0),this.solids.push({x:14+v,z:-13,r:.2});Q(h,jt(5.05,.26,.26,$.d,.12),0,2.3,0);for(let v=0;v<=8;v++)Q(h,ln(.025,2.35,$.d,.025,6),-2.4+v*.6,0,-1.1);for(let v=1;v<6;v++)Q(h,jt(4.8,.04,.04,$.d,.02),0,v*.42,-1.1);let f=new Qt;f.add(Be(.72,$.d));let d=new ho(.66).getAttribute("position"),u=new Set;for(let v=0;v<d.count;v++){let M=new U().fromBufferAttribute(d,v),y=M.toArray().map(T=>T.toFixed(1)).join();u.has(y)||(u.add(y),Q(f,Be(.2,qe),M.x,M.y,M.z))}this.body(f,"football",13,-5,.72,0,.35);let p=new Ni([[0,0],[5,0],[5,1.9]].map(([v,M])=>new ct(v,M))),g=Q(e,Ee(new wr(p,{depth:3.4,bevelEnabled:!1}).translate(0,0,-1.7).rotateY(Math.PI/2),$.e),0,0,-4);g.castShadow=!0;for(let v=0;v<3;v++){let M=Q(e,jt(1.3-v*.2,.04,.26,$.d,.02),0,.42+v*.52,-5.05-v*1.35);M.rotation.x=.363}["legacy","TODO","fixme","hack","v1","temp","copy 2","old"].forEach((v,M)=>{let y=new Qt,T=M<5?0:1;y.add(jt(1.16,1.1,1.16,[$.a,$.c,$.b,$.e][M%4],.12)),Q(y,hi(.95,.36,yo(v),!0),0,.55,.585),this.body(y,"crate",(T?M-6:M-2)*1.24,-12.2,.6,1.1,.45,T*1.12)});for(let[v,M]of[[9.5,11],[-7.5,13]]){let y=Q(e,new Qt,v,0,M);Q(y,Ee(new vi(1.7,.2,12,40).rotateX(Math.PI/2),$.b),0,.22,0);let T=Q(y,Ee(new yn(1.6,1.6,.08,40),$.c),0,.2,0);this.pads.push({x:v,z:M,o:T,s:0})}let m=_f(1.65);this.duckBody=this.body(m,"duck",-14.5,8,1.75,2.8,2.6),this.duckBody.dir=-.5,this.board("Duck debugging",-19.6,1.6,$.a,.5),Q(e,this.stall.g,18,0,6),this.stall.g.rotation.y=-.45;for(let v of[-1,0,1])this.solids.push({x:18+v,z:6+v*.45,r:1});Q(e,this.wheel.g,-20.5,0,-7.5),this.wheel.g.rotation.y=.5,this.solids.push({x:-20.5,z:-7.5,r:2.2}),Q(e,this.ship.g,3.5,0,-20.5),this.solids.push({x:3.5,z:-20.5,r:1.7}),n(new ws(1.7,40),$.b,.025,8.6,-18.4),Q(e,new ge(new Yi(2.4,.75).rotateX(-Math.PI/2),new qi({map:yo("DEPLOY"),transparent:!0})),8.6,.04,-18.4);let _=new wr(new Ni([[.18,1],[-.33,.38],[-.03,.38],[-.18,-.1],[.36,.58],[.06,.58]].map(([v,M])=>new ct(v,M))),{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}).translate(0,-.45,-.08);for(let[v,M,y]of[[0,3.6,-11.6],[9.5,4.2,11],[-14.5,.8,.5],[20,.8,-4],[-13,.8,-15.8],[14,.8,-15],[2,.8,20],[-13,.8,16]])this.cellsList.push({o:Q(e,Ee(_,Oi),v,M,y),x:v,y:M,z:y,got:!1})}api;root=new Qt;car={x:0,y:0,z:6,a:Math.PI/2,v:0,vy:0};input={x:0,y:0};bodies=[];solids=[];pads=[];cellsList=[];ship=xf();wheel=vf();stall=yf();duckBody;timers=[];armed={chai:!0,rocket:!0,strike:!0,debt:!0,goal:!0};air=0;board(t,e,n,i,s=0){let o=Q(this.root,new Qt,e,0,n);o.rotation.y=s;for(let a of[-1.6,1.6])Q(o,ln(.1,1.9,qe),a,0,0);Q(o,jt(5.2,1.25,.3,i,.3),0,1.6,0),Q(o,hi(4.7,.92,yo(t,820,160),!0),0,2.22,.162),this.solids.push({x:e-1.6,z:n,r:.3},{x:e+1.6,z:n,r:.3})}body(t,e,n,i,s,o,a,l=0){let c=e==="ball"||e==="football",h={o:t,k:e,x:n,y:c?s:l,z:i,vx:0,vy:0,vz:0,r:s,h:c?s*2:o,m:a,fall:0,dir:0,spin:0,home:[n,c?s:l,i]};return Q(this.root,t,n,h.y,i),this.bodies.push(h),h}reset(t){for(let e of this.bodies)e.k===t&&([e.x,,e.z]=e.home,e.y=e.home[1]+7,e.vx=e.vz=e.vy=e.fall=e.spin=0,e.o.rotation.set(0,0,0))}later(t,e){this.timers.push({t,f:e})}at(t,e,n,i,s=1){this.api.burst(wn.x+t,e,wn.z+n,i,s)}enter(){Object.assign(this.car,{x:0,y:9,z:6,a:Math.PI/2,v:0,vy:0}),this.input.x=this.input.y=0,this.api.cells(this.cellsList.filter(t=>t.got).length,this.cellsList.length)}jump(){this.car.y<=this.ground(this.car.x,this.car.z)+.05&&(this.car.vy=7.6,ye("boing"))}ground(t,e){return Math.abs(t)<1.9&&e<-4&&e>-9?(-4-e)/5*1.9:0}tick(t,e,n,i){this.ship.tick(t,e),this.wheel.tick(t,e),this.stall.tick(t);for(let s of this.cellsList)s.o.visible=!s.got,s.o.rotation.y=t*2+s.x,s.o.position.y=s.y+Math.sin(t*3+s.x)*.12;for(let s of this.pads)s.s+=-s.s*Math.min(1,e*6),s.o.position.y=.2-s.s*.25;if(this.timers=this.timers.filter(s=>(s.t-=e,s.t<=0&&s.f(),s.t>0)),n)for(let s=0;s<2;s++)this.drive(e/2,i),this.move(e/2)}drive(t,e){let n=this.car,{x:i,y:s}=this.input,o=Math.min(1,Math.hypot(i,s)),a=this.ground(n.x,n.z),l=n.y<=a+.02;if(o>.1){let g=i*Math.cos(e)-s*Math.sin(e),m=-i*Math.sin(e)-s*Math.cos(e),_=Math.atan2(-m,g),v=Math.atan2(Math.sin(_-n.a),Math.cos(_-n.a));n.a+=xo.clamp(v,-4.4*t,4.4*t)*(l?1:.35),l&&(n.v+=(13.5*o*Math.max(.15,Math.cos(v))-n.v)*Math.min(1,t*2.2))}else l&&(n.v*=Math.exp(-t*2.4));let c=n.x+Math.cos(n.a)*n.v*t,h=n.z-Math.sin(n.a)*n.v*t;this.ground(c,h)-n.y>.45&&(c=n.x,h=n.z,n.v>4&&ye("crash"),n.v*=-.35);let d=(this.ground(c,h)-a)/Math.max(t,1e-4);if(n.x=c,n.z=h,l&&n.vy<=0)a>.4&&this.ground(c,h)<a-.3?(n.vy=Math.max(2.5,n.v*.5),n.y=a+.05):(n.y=this.ground(c,h),n.vy=0);else{n.vy-=19*t,n.y+=n.vy*t,this.air+=t;let g=this.ground(n.x,n.z);n.y<=g&&(n.y=g,this.air>.9&&n.v>6&&this.api.say("Nice jump!"),n.vy<-7&&(this.at(n.x,.2,n.z,10,.6),ye("pop")),n.vy=0,this.air=0)}let u=Math.hypot(n.x,n.z);u>wn.r-1.3&&(n.x*=(wn.r-1.3)/u,n.z*=(wn.r-1.3)/u,n.v>7?(ye("boing"),n.v*=-.4):n.v*=.9);for(let g of this.solids){let m=n.x-g.x,_=n.z-g.z,v=Math.hypot(m,_),M=g.r+.72;v<M&&n.y<2&&(n.x=g.x+m/v*M,n.z=g.z+_/v*M,Math.abs(n.v)>5&&ye("crash"),n.v*=.55)}for(let g of this.pads)Math.hypot(n.x-g.x,n.z-g.z)<1.7&&n.y<.25&&n.vy<=0&&(n.vy=13.5,n.y=.3,g.s=1,ye("boing"),this.at(g.x,.5,g.z,14));for(let g of this.cellsList)if(!g.got&&Math.hypot(n.x-g.x,n.z-g.z)<1.6&&Math.abs(n.y+.6-g.y)<1.7){g.got=!0,ye("chime"),this.at(g.x,g.y,g.z,20);let m=this.cellsList.filter(_=>_.got).length;this.api.cells(m,this.cellsList.length),m===this.cellsList.length&&(this.api.say("Fully charged! You found every energy cell."),this.at(n.x,3,n.z,120,2),this.later(8,()=>{this.cellsList.forEach(_=>{_.got=!1}),this.api.cells(0,this.cellsList.length)}))}let p=(g,m,_)=>Math.hypot(n.x-g,n.z-m)<_;p(18,6,4)?this.armed.chai&&(this.armed.chai=!1,this.api.say("Chai break. Ready to code again."),ye("chime"),this.at(18,2.4,6,16)):p(18,6,6)||(this.armed.chai=!0),p(8.6,-18.4,1.7)&&n.y<.5?this.armed.rocket&&!this.ship.flying&&(this.armed.rocket=!1,this.api.say("Deploying in 3, 2, 1"),this.later(1.6,()=>{this.ship.launch(),ye("launch"),this.at(3.5,.6,-20.5,60,1.6)}),this.later(3.6,()=>this.api.say("Deployed on a Friday. Brave."))):!this.ship.flying&&!p(8.6,-18.4,2.4)&&(this.armed.rocket=!0)}move(t){let e=this.car,n=this.bodies,i=Math.cos(e.a)*e.v,s=-Math.sin(e.a)*e.v;for(let l of n){let c=l.x-e.x,h=l.z-e.z,f=Math.hypot(c,h)||.001,d=l.r+.74,u=l.k==="ball"||l.k==="football"?l.y-l.r:l.y;if(f<d&&e.y<u+(l.fall>.5?.4:l.h)&&e.y+1.2>u){let p=c/f,g=h/f,m=(i-l.vx)*p+(s-l.vz)*g;if(l.x=e.x+p*d,l.z=e.z+g*d,m>0){let _=1.35/(1+l.m*.35);l.vx+=p*m*_,l.vz+=g*m*_,l.vy+=Math.min(6,m*(l.k==="crate"||l.k==="pin"?.42:l.k==="football"?.35:.05)),l.spin+=(Math.random()-.5)*m*.9,e.v*=1-Math.min(.5,l.m*.16),m>3&&(ye(l.k==="duck"?"quack":l.k==="football"?"pop":"crash"),this.at(l.x,1,l.z,l.k==="duck"?14:5,.7),l.k==="duck"&&this.api.say("Quack. Try explaining the bug out loud."),l.k==="crate"&&this.armed.debt&&(this.armed.debt=!1,this.api.say("Tech debt cleared."),this.later(9,()=>{this.reset("crate"),this.armed.debt=!0})))}}}for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++){let h=n[l],f=n[c],d=f.x-h.x,u=f.z-h.z,p=h.r+f.r;if(Math.abs(d)>p||Math.abs(u)>p||Math.abs(h.y-f.y)>.95)continue;let g=Math.hypot(d,u)||.001;if(g>=p)continue;let m=d/g,_=u/g,v=(p-g)/2,M=(h.vx-f.vx)*m+(h.vz-f.vz)*_,y=h.m+f.m;if(!(v<.03&&M<=.1)&&(h.x-=m*v,h.z-=_*v,f.x+=m*v,f.z+=_*v,M>0)){let T=M*1.5;h.vx-=T*f.m*m/y,h.vz-=T*f.m*_/y,f.vx+=T*h.m*m/y,f.vz+=T*h.m*_/y,M>3&&ye("crash")}}for(let l of n){let c=l.k==="ball"||l.k==="football",h=c?l.r:0;if(l.k==="crate")for(let g of n)g!==l&&g.k==="crate"&&g.y<l.y-.5&&Math.hypot(g.x-l.x,g.z-l.z)<.85&&(h=Math.max(h,g.y+1.12));l.vy-=19*t,l.y+=l.vy*t,l.y<=h&&(l.y=h,l.vy=l.vy<-2?-l.vy*(c?.55:.25):0);let f=Math.hypot(l.vx,l.vz),d=Math.exp(-t*(l.y>h+.05?.2:c?.55:3.2));l.x+=l.vx*t,l.z+=l.vz*t,l.vx*=d,l.vz*=d,l.spin*=Math.exp(-t*2.5);let u=Math.hypot(l.x,l.z),p=wn.r-.6-l.r;if(u>p){let g=l.x/u,m=l.z/u,_=l.vx*g+l.vz*m;l.x=g*p,l.z=m*p,_>0&&(l.vx-=1.7*_*g,l.vz-=1.7*_*m)}for(let g of this.solids){let m=l.x-g.x,_=l.z-g.z,v=Math.hypot(m,_)||.001,M=g.r+l.r;if(v<M){let y=m/v,T=_/v,b=l.vx*y+l.vz*T;l.x=g.x+y*M,l.z=g.z+T*M,b<0&&(l.vx-=1.6*b*y,l.vz-=1.6*b*T)}}l.o.position.set(l.x,l.y,l.z),c?f>.05&&l.o.quaternion.premultiply(new Xn().setFromAxisAngle(new U(l.vz/f,0,-l.vx/f),f*t/l.r)):l.k==="pin"?(f>1.2&&!l.fall&&(l.fall=.01,l.dir=Math.atan2(l.vx,l.vz)),l.fall&&(l.fall=Math.min(1,l.fall+t*4),l.o.rotation.set(0,0,0),l.o.rotateOnWorldAxis(new U(Math.cos(l.dir),0,-Math.sin(l.dir)),l.fall*1.45),l.o.position.y=l.y+l.fall*.3)):l.k==="duck"?(l.dir+=l.spin*t*.4,l.o.rotation.set(Math.sin(performance.now()/90)*Math.min(.14,f*.03),l.dir,0)):l.o.rotation.y+=l.spin*t}let o=n.filter(l=>l.k==="pin"),a=n.find(l=>l.k==="football");this.armed.strike&&o.every(l=>l.fall>.6)&&(this.armed.strike=!1,this.api.say("Strike! 10 bugs fixed."),ye("chime"),this.at(-13,2,-13,90,1.6),this.later(5,()=>{this.reset("pin"),this.reset("ball"),this.armed.strike=!0})),this.armed.goal&&Math.abs(a.x-14)<2.2&&a.z<-13.2&&a.z>-14.6&&a.y<2.4&&(this.armed.goal=!1,a.vx*=.1,a.vz*=.1,this.api.say("Goal!"),ye("chime"),this.at(14,2,-13,80,1.5),this.later(3,()=>{this.reset("football"),this.armed.goal=!0}))}};var h0=["1111111011010011101111111","1000001010000110101000001","1011101011101010001011101","1011101010010111101011101","1011101000010101101011101","1000001010000100001000001","1111111010101010101111111","0000000001010000000000000","1100111001101001000101111","1010000100110011010111010","1101011100010001111101100","0101110011100000000000110","0100011110000000111001111","1011010101000101000110010","0001011100011011110111100","0011110011101010101110110","1110101001011000111111100","0000000011011111100010000","1111111000111100101010000","1000001010001001100011110","1011101010111010111111101","1011101001010010011100100","1011101000111110101001010","1000001010110001010111110","1111111011111001010000111"];var Ca=["bg","ink","card","cardInk","a","b","c","d","e","road"],Pa=[{name:"Volt",bg:"#ffc928",ink:"#20124d",card:"#ffffff",cardInk:"#20124d",a:"#3557ff",b:"#ff4169",c:"#0fbf8c",d:"#ffffff",e:"#ff8416",road:"#3d2b85"},{name:"Monsoon",bg:"#1fcdbd",ink:"#06283f",card:"#ffffff",cardInk:"#06283f",a:"#ff4f7b",b:"#ffd42e",c:"#2747e8",d:"#ffffff",e:"#ff8a3a",road:"#0a4a63"},{name:"Gulmohar",bg:"#ff7350",ink:"#38072c",card:"#fffaf2",cardInk:"#38072c",a:"#ffd23f",b:"#6433ff",c:"#00bd9f",d:"#fff4e6",e:"#ff2b80",road:"#74153f"},{name:"Night",bg:"#1d1550",ink:"#ffffff",card:"#2d2370",cardInk:"#ffffff",a:"#5b7dff",b:"#ff5c9f",c:"#27dfae",d:"#efeaff",e:"#ffb02e",road:"#0e0930",night:!0}];var Ie={car:-5.4,azimuth:-.16,elevation:.2,distance:26.8,lead:5.4,height:1.5,depth:-2.4,gate:0,plug:0,kwh:0,bricks:0,party:0,aside:0},Nr=15,Mo=r=>1.15*Math.sin(r*.21),Zn=[-24,Nr*7+26],u0=.225,is="'Unbounded', sans-serif",Sf=[["Python","Ruby","Java","SQL"],["FastAPI","Rails","WebSockets","OCPP 1.6J"],["PostgreSQL","MySQL","Elasticsearch"],["Docker","Linux"]],wx=Sf.flat().length,Ax=Sf.map((r,t)=>(.4+(Sf.slice(0,t+1).flat().length-1)/wx*1.3)/2.3),Ex=(()=>{let r=new U(-9,17,10),t=r.clone().normalize(),e=new U(0,1,0).cross(t).normalize();return{from:r,rx:e,up:t.clone().cross(e)}})(),bf=class{constructor(t,e,n,i,s){this.el=t;this.light=e;this.calm=n;let o=this.renderer=new cf({canvas:t,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=uo,this.scene.background=new $t;let a=new Ea(o);this.scene.environment=a.fromScene(new df,.04).texture,this.scene.environmentIntensity=.35,a.dispose();let l=this.sun;l.castShadow=!0,l.shadow.mapSize.setScalar(e?1024:2048),l.shadow.radius=4,l.shadow.normalBias=.04,l.shadow.bias=-3e-4,Object.assign(l.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:50}),this.scene.add(l,l.target,this.sky);let c=new ge(new Yi(420,160).rotateX(-Math.PI/2),this.shade);c.position.x=Nr*5,c.receiveShadow=!0,this.scene.add(c),this.buildBits(),this.park=new Mf({...s,burst:(h,f,d,u,p)=>this.burst(h,f,d,u,p)}),this.scene.add(this.park.root),this.ticks.push((h,f)=>{this.playing&&this.park.tick(h,f,this.playing,this.view.az)}),this.buildRoad(),this.buildScenery(),this.buildName(),this.buildCar(),this.buildCharger(1),this.buildGate(2),this.buildPay(3),this.buildMeter(4),this.buildLogs(5),this.buildBricks(6),this.buildFinish(7),this.buildFun(),this.setTheme(i,!0),this.resize()}el;light;calm;renderer;scene=new ao;camera=new Wn(27,1,.5,120);sun=new Kl("#fff4e0",2.5);sky=new ql("#ffffff","#ffffff",1.1);shade=new Vl({opacity:.24});car=new Qt;body=new Qt;wheels=[];beams=[];jumpers=[];ticks=[];colors=Object.fromEntries(Ca.map(t=>[t,{from:new $t,to:new $t}]));blend=1;night=0;nightTo=0;pointer=new ct;eased=new ct;ray=new Ql;time=0;lastCar=Ie.car;visible=!0;park;playing=!1;view={cx:0,cy:0,cz:0,az:0,el:0,d:0,ox:0,oy:0};swoop=1;bits=[];bitAt=0;pick=[];trees=[];quality=1;slow=0;frames=0;stop(t,e=3){let n=t*Nr,i=new Qt;return i.position.set(n,0,Mo(n)-e),this.scene.add(i),i}hop(t){let e={o:t,y:0,vel:0,spin:0};return t.userData.hop=e,this.jumpers.push(e),this.pick.push(t),e}react(t,e){t.userData.act=e,this.pick.push(t)}buildBits(){let t=this.light?140:320,e=["#ff4169","#3557ff","#0fbf8c","#ffffff","#ff8416","#ffe05c"].map(l=>new $t(l)),n=new xi(new li(.2,.2,.2),new Qe({roughness:.5}),t);n.frustumCulled=!1,this.scene.add(n);for(let l=0;l<t;l++)n.setColorAt(l,e[l%e.length]),this.bits.push({p:new U,v:new U,r:new _i(l,l*2,0),life:0});let i=new ve,s=new Xn,o=new U,a=!0;this.ticks.push((l,c)=>{let h=this.bits.some(f=>f.life>0);!h&&!a||(a=h,this.bits.forEach((f,d)=>{f.life>0&&(f.life-=c,f.v.y-=15*c,f.p.addScaledVector(f.v,c),f.p.y<.1&&(f.p.y=.1,f.v.y*=-.45,f.v.x*=.7,f.v.z*=.7),f.r.x+=f.v.z*c,f.r.z-=f.v.x*c),n.setMatrixAt(d,i.compose(f.p,s.setFromEuler(f.r),o.setScalar(ns(f.life*2.2))))}),n.instanceMatrix.needsUpdate=!0,n.visible=h)})}burst(t,e,n,i,s=1){this.calm&&(i=Math.min(i,6));for(let o=0;o<i;o++){let a=this.bits[this.bitAt++%this.bits.length],l=Math.random()*6.283,c=(1.5+Math.random()*4)*s;a.p.set(t,e,n),a.v.set(Math.cos(l)*c,3.5+Math.random()*6*Math.sqrt(s),Math.sin(l)*c),a.life=1+Math.random()*.9}this.wake()}buildFun(){let t=(f,d,u,p=0,g=1)=>(Q(this.scene,f,d,0,Mo(d)-u),f.rotation.y=p,f.scale.setScalar(g),f),e=vf();t(e.g,30.4-6.6,11.5,.15,1.15),this.ticks.push((f,d)=>e.tick(f,d)),this.react(e.g,()=>{e.spin(),ye("chime")});let n=xf();t(n.g,53.6,9.5,0,1.15),this.ticks.push((f,d)=>n.tick(f,d)),this.react(n.g,()=>{n.flying||(n.launch(),ye("launch"),this.burst(n.g.position.x,.6,n.g.position.z,60,1.5))});let i=yf();t(i.g,68.2,3.4,-.1,1),this.ticks.push(f=>i.tick(f)),this.react(i.g,()=>{ye("chime"),this.burst(i.g.position.x+.7,2.2,i.g.position.z,16,.7)});let s=_f(1.35),o=t(s,83.8,4.2,-.9,1.35),a={v:0};this.ticks.push((f,d)=>{a.v*=Math.exp(-d*2.5),o.rotation.z=Math.sin(f*16)*.22*a.v,o.scale.y=1.35*(1-Math.abs(Math.sin(f*16))*.16*a.v)}),this.react(s,()=>{a.v=1,ye("quack"),this.burst(o.position.x,2.6,o.position.z,12)});let l=Mx();l.g.position.z=-7.4,this.scene.add(l.g),this.ticks.push((f,d)=>l.tick(f,d,Zn[0]-12,Zn[1]+14)),this.react(l.g,()=>{l.whistle(),ye("whistle")});for(let f of[-.42,.42]){let d=Ee(new li(Zn[1]-Zn[0]+24,.09,.1),$.road);d.castShadow=!1,Q(this.scene,d,(Zn[0]+Zn[1])/2,.05,-7.4+f)}let c=new xi(new li(.22,.05,1.35),$.road,160),h=new ve;for(let f=0;f<160;f++)c.setMatrixAt(f,h.makeTranslation(Zn[0]-12+f*((Zn[1]-Zn[0]+24)/160),.025,-7.4));c.frustumCulled=!1,c.receiveShadow=!0,this.scene.add(c),[[11,6.2,-10,$.b,$.d],[40,7.4,-12,$.a,$.e],[74,6.6,-11,$.c,$.d],[101,7.2,-12,$.b,$.e]].forEach(([f,d,u,p,g],m)=>{let _=Q(this.scene,Sx(p,g),f,d,u),v={up:0};this.ticks.push((M,y)=>{v.up*=Math.exp(-y*.55),_.position.set(f+Math.sin(M*.2+m)*1.2,d+Math.sin(M*.6+m*2)*.4+v.up,u),_.rotation.y=M*.15}),this.react(_,()=>{v.up+=3,ye("boing")})})}buildRoad(){let t=(i,s,o,a,l,c=0)=>{let h=[],f=[],d=[],u=0;for(let g=o;g<=a+1e-4;g+=l,u++){let m=.24149999999999996*Math.cos(g*.21),_=Math.hypot(1,m),v=-m/_,M=1/_,y=Mo(g);if(h.push(g+v*(c-i/2),s,y+M*(c-i/2),g+v*(c+i/2),s,y+M*(c+i/2)),d.push(0,1,0,0,1,0),u){let T=u*2;f.push(T-2,T-1,T,T-1,T+1,T)}}let p=new on;return p.setAttribute("position",new se(h,3)),p.setAttribute("normal",new se(d,3)),p.setIndex(f),p},e=new ge(t(2.3,.02,Zn[0],Zn[1],.5),$.road);e.receiveShadow=!0,this.scene.add(e);let n=[];for(let i=Zn[0]+1;i<Zn[1]-1;i+=1.6)n.push(t(.11,.032,i,i+.8,.2));this.scene.add(new ge(pf(n),$.d))}buildScenery(){let t=7,e=()=>(t=t*16807%2147483647)/2147483647,n=new yn(.07,.1,.7,8).translate(0,.35,0),i=new ho(.62,3).translate(0,1.15,0),s=[];for(let f=0;f<200&&s.length<74;f++){let d=Zn[0]+e()*(Zn[1]-Zn[0]),u=e()<.3,p=Mo(d)+(u?3.2+e()*3:-6.2-e()*9);u&&Math.abs((d+Nr/2)%Nr-Nr/2)<(d<11?99:5)||Math.abs(d)<12&&p>-8.6||Math.abs(p+7.4)<1.7||[[23.8,5.5],[53.6,3.2],[68.2,3],[83.8,3]].some(([g,m])=>Math.abs(d-g)<m)||s.every(g=>Math.hypot(g[0]-d,g[1]-p)>1.7)&&s.push([d,p,.7+e()*.9])}let o=new ve,a=new Xn,l=(f,d,u)=>{let p=new xi(f,d,u.length);return p.castShadow=p.receiveShadow=!0,u.forEach(([g,m,_],v)=>p.setMatrixAt(v,o.compose(new U(g,0,m),a,new U(_,_*1.1,_)))),p.frustumCulled=!1,this.scene.add(p),p};l(n,$.road,s);for(let[f,d]of[[$.c,s.filter((u,p)=>p%5)],[$.e,s.filter((u,p)=>p%5===0)]]){let u=l(i,f,d);u.userData.tree=this.trees.length,this.trees.push({mesh:u,spots:d,wob:new Float32Array(d.length)}),this.pick.push(u)}let c=new _i;this.ticks.push((f,d)=>this.trees.forEach(u=>{let p=!1;u.wob.forEach((g,m)=>{if(g<=0)return;p=!0;let _=u.wob[m]=Math.max(0,g-d*.9),[v,M,y]=u.spots[m],T=Math.sin(f*24)*_;u.mesh.setMatrixAt(m,o.compose(new U(v,0,M),a.setFromEuler(c.set(0,0,T*.22)),new U(y*(1+T*.12),y*1.1*(1-T*.14),y)))}),a.identity(),p&&(u.mesh.instanceMatrix.needsUpdate=!0)}));for(let f=0;f<11;f++){let d=-10+f*11.7,u=new Qt,p=[$.d,$.b,$.a][f%3],g=1.5+f%4*.7;Q(this.scene,u,d+5,0,-10.6-f%3*2),this.hop(u),u.add(jt(1.9,g,1.6,p,.18)),Q(u,jt(2.15,.28,1.85,[$.a,$.d,$.e][f%3],.12),0,g,0);for(let m=0;m<Math.floor(g/.72);m++)for(let _ of[-.5,0,.5])Q(u,jt(.3,.36,.08,Oi,.05),_,.3+m*.7,.8)}[-9,23,52,83,112].forEach((f,d)=>{let u=Q(this.scene,new Qt,f,0,-11.6);u.add(ln(.17,5.4,$.d,.09));let p=Q(u,new Qt,0,5.4,.24);p.add(Be(.2,$.b));for(let m=0;m<3;m++){let _=jt(.24,2.1,.07,$.d,.035);_.rotation.z=m*Math.PI*2/3,p.add(_)}let g={v:1.1+d*.13};this.ticks.push((m,_)=>{g.v+=(1.1+d*.13-g.v)*Math.min(1,_*.5),p.rotation.z+=g.v*_}),this.react(u,()=>{g.v=16,ye("whistle")})});for(let f=0;f<9;f++){let d=Q(this.scene,new Qt,-12+f*15,6.4+f%3*.9,-9-f%2*3);[[0,0,.9],[.95,-.12,.65],[-.95,-.15,.6],[.35,.42,.62]].forEach(([p,g,m])=>{let _=Q(d,Be(m,$.d),p,g,0);_.scale.z=.7,_.receiveShadow=!1}),this.react(d,()=>{for(let p=0;p<4;p++)setTimeout(()=>this.burst(d.position.x+(Math.random()-.5)*2,d.position.y-.8,d.position.z,7,.35),p*110);ye("pop")});let u=d.position.x;this.ticks.push(p=>{d.position.x=u+Math.sin(p*.16+f)*1.6})}let h=[["<",21.4,-4,2.2,$.a],["/",22.9,-4,2.2,$.e],[">",24.4,-4,2.2,$.a],["=",37,-3.8,2.4,$.e],[">",38.7,-3.8,2.4,$.e],["#",49.6,-3.8,2.2,$.b],[";",80.6,-3.6,2.4,$.e],["{",96.4,-3.8,2.3,$.c],["}",98.1,-3.8,2.3,$.c]];for(let[f,d,u,p,g]of h){let m=gf(f,p,.55,g,.1);Q(this.scene,m,d,0,Mo(d)+u),m.rotation.y=-.18,this.hop(m)}}buildName(){let t=this.stop(0,3.3),e=[$.a,$.b,$.d,$.c,$.e,$.a],n=[..."RAGHAV"].map((o,a)=>gf(o,2.95,1.05,e[a],.17)),s=-n.reduce((o,a)=>o+a.userData.width+.2,-.2)/2+.75;n.forEach((o,a)=>{Q(t,o,s+o.userData.width/2,0,a%2*.24),s+=o.userData.width+.2,o.rotation.y=-.1;let l=this.hop(o);this.ticks.push(c=>{let h=this.calm?1:c0((c-.15-a*.12)/1.1),f=this.calm?0:Math.max(0,Math.sin(c*1.5-a*.55))**6*.28*ns(c-3);o.position.y=(1-h)*11+f+l.y,o.scale.y=1+f*.18})})}buildCar(){let{car:t,body:e}=this;this.scene.add(t),t.add(e),Q(e,jt(1.42,.46,.94,$.b,.2),0,.17,0),Q(e,jt(1.16,.66,.86,$.b,.27),-.08,.5,0),Q(e,jt(1.2,.34,.7,qe,.14),-.08,.62,0);for(let l of[-.33,.13])Q(e,jt(.4,.33,.885,qe,.1),l,.63,0);Q(e,jt(.94,.09,.74,$.d,.045),-.08,1.12,0);for(let l of[-.485,.485])Q(e,jt(.44,.07,.03,$.d,.014),0,.25,l);let n=Ji(256,96,(l,c,h)=>{l.fillStyle="#fff",l.beginPath(),l.roundRect(4,4,c-8,h-8,24),l.fill(),l.fillStyle="#20124d",l.font=`800 50px ${is}`,l.textAlign="center",l.fillText("RKS",c/2,66)});Q(e,hi(.42,.158,n.t,!0),-.08,.47,.476).renderOrder=1;for(let l of[-.27,.27]){let c=Q(e,new Qt,.69,.45,l),h=c.add(Ee(new vi(.115,.028,10,24).rotateY(Math.PI/2),$.d));h.rotation.z=.08,Q(c,Be(.1,Oi),0,0,0).scale.x=.5,Q(e,jt(.05,.16,.1,$.e,.024),-.71,.4,l)}let i=Q(e,new Qt,-.42,1.18,.2);i.add(ln(.013,.42,qe,.013,8)),Q(i,Be(.05,$.e),0,.43,0);for(let l of[-.45,.46])for(let c of[-.42,.42]){let h=Q(t,new Qt,l,u0,c);this.wheels.push(h),h.add(Ee(new vi(.15,.075,12,26),qe),Ee(new yn(.125,.125,.1,5).rotateX(Math.PI/2),$.d))}let s=Ji(4,64,(l,c,h)=>{let f=l.createLinearGradient(0,0,0,h);f.addColorStop(0,"#fff"),f.addColorStop(1,"#000"),l.fillStyle=f,l.fillRect(0,0,c,h)}),o=new rr(.6,3.2,24,1,!0).rotateZ(Math.PI/2).translate(1.6,0,0);for(let l of[-.27,.27])this.beams.push(Q(e,new ge(o,new qi({color:"#ffe08a",map:s.t,transparent:!0,opacity:0,depthWrite:!1,blending:jl})),.74,.45,l));let a=this.hop(e);this.ticks.push((l,c)=>{if(this.playing){let p=this.park.car;t.position.set(wn.x+p.x,p.y,wn.z+p.z),t.rotation.y=p.a,this.lastCar=Ie.car;for(let m of this.wheels)m.rotation.z-=p.v*c/u0;let g=Math.abs(p.x)<1.9&&p.z<-4&&p.z>-9&&p.y>.02?.36*Math.sin(p.a):p.y>.2?xo.clamp(p.vy*.04,-.4,.4):0;e.rotation.z+=(g-e.rotation.z)*Math.min(1,c*9),e.position.y=Math.sin(l*9)*.008+(Math.abs(g)>.05&&p.y<2?.12:0);return}let h=Ie.car,f=1.15*.21*Math.cos(h*.21),d=(h-this.lastCar)/Math.max(c,.001);this.lastCar=h,t.position.set(h,0,Mo(h)),t.rotation.y=-Math.atan(f);for(let p of this.wheels)p.rotation.z=-h/u0;let u=xo.clamp(d*.006,-.11,.11);e.rotation.z+=(u-e.rotation.z)*(1-Math.exp(-c*6)),i.rotation.z+=(-u*5+(this.calm?0:Math.sin(l*5)*.05)-i.rotation.z)*Math.min(1,c*7),e.position.y=a.y+(this.calm?0:Math.sin(l*9)*.008+Math.min(.012,Math.abs(d)*.001)*Math.sin(l*17))})}buildCharger(t){let e=this.stop(t,3.4);for(let d of[-2.7,2.7])for(let u of[-.6,.9])Q(e,ln(.13,3.5,$.d),d,0,u);let n=Q(e,jt(6.6,.42,2.9,$.a,.2),0,3.5,.15);Q(e,jt(6,.07,2.3,Oi,.03),0,3.43,.15),n.receiveShadow=!1;let i=new Ni([[.3,1.7],[-.55,.68],[-.05,.68],[-.3,-.1],[.6,1],[.1,1]].map(([d,u])=>new ct(d,u))),s=Q(e,Ee(new wr(i,{depth:.3,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:4}).translate(0,0,-.15),$.e),0,4.1,.2);this.ticks.push(d=>{s.rotation.y=d*.9});let o=Ji(256,256,(d,u)=>{d.fillStyle="#150b3a",d.fillRect(0,0,u,u),d.fillStyle="#35f0b4",d.font=`800 46px ${is}`,d.textAlign="center",d.fillText("OCPP",u/2,112),d.fillStyle="#fff",d.font=`600 34px ${is}`,d.fillText("Accepted",u/2,172)});for(let d of[-1.25,1.25])Q(e,jt(1.15,2.1,.75,$.d,.22),d,0,.1),Q(e,hi(.82,.82,o.t),d,1.42,.482),Q(e,jt(.8,.2,.1,$.b,.05),d,.55,.45);let a=new ga([[1.25,.66,.5],[1.6,.3,1.2],[1.1,.16,1.9],[.45,.42,2.6],[.2,.42,2.94]].map(d=>new U(...d))),l=Q(e,Ee(new Gl(a,60,.065,10),qe)),c=l.geometry.index.count,h={v:.45,x:0};for(let d of e.children)d!==n&&this.react(d,()=>{h.v=2.6,ye("chime"),this.burst(e.position.x,4.6,e.position.z,22)});let f=Array.from({length:6},()=>Q(e,Be(.12,Oi)));this.ticks.push(()=>{l.geometry.setDrawRange(0,Math.floor(c*Ie.plug/6)*6),l.visible=Ie.plug>.01,f.forEach((d,u)=>{d.visible=Ie.plug>.97,d.position.copy(a.getPoint((h.x+u/6)%1))})}),this.ticks.push((d,u)=>{h.v+=(.45-h.v)*Math.min(1,u),h.x+=h.v*u})}buildGate(t){let e=this.stop(t,2),n=Q(e,new Qt,2.5,0,0);n.add(jt(.8,1.5,.8,$.a,.2));let i=Q(n,Be(.2,new Qe({emissiveIntensity:.9})),0,1.68,0),s=Q(n,new Qt,0,1.15,.45);s.rotation.order="YXZ";for(let u=0;u<8;u++){let p=jt(.2,.2,.5,u%2?$.d:$.b,.05);Q(s,p,0,-.1,.25+u*.46)}let o=Q(e,new Qt,-1.1,0,-.5);o.add(jt(1.5,2.3,.5,$.d,.24));for(let u of[.2,.36,.52]){let p=Ee(new vi(u,.05,10,24,Math.PI/2),$.a);p.rotation.z=-Math.PI/4,Q(o,p,-.25,1.45,.27)}let a=Ji(430,270,(u,p,g)=>{let m=u.createLinearGradient(0,0,p,g);m.addColorStop(0,"#ff4169"),m.addColorStop(1,"#ff8416"),u.fillStyle=m,u.beginPath(),u.roundRect(0,0,p,g,34),u.fill(),u.fillStyle="#fff",u.font=`800 40px ${is}`,u.fillText("RFID",32,70),u.font="700 40px 'JetBrains Mono', monospace",u.fillText("04A2B9C1",32,234)}),l=Q(e,new Qt,-.7,1.7,1);l.add(jt(1.5,.95,.06,$.e,.03)),Q(l,hi(1.5,.95,a.t,!0),0,.475,.034);let c={k:0};this.react(l,()=>{c.k=1,ye("crash")}),this.react(n,()=>{c.k=1,ye("honk")}),this.react(o,()=>{ye("chime"),this.burst(e.position.x-1.1,2.4,e.position.z,14)});let h=new $t("#ff2d4d"),f=new $t("#1fe39b"),d=i.material;this.ticks.push((u,p)=>{c.k=Math.max(0,c.k-p*.55);let g=ns(Ie.gate)*(1-ns(c.k*3));s.rotation.x=-g*1.32,d.color.lerpColors(h,f,g),d.emissive.copy(d.color),l.position.set(-.6+Math.sin(u*40)*.12*c.k,1.35+Math.sin(u*2)*.09,1.15-g*.55),l.rotation.set(-.12,.25+Math.sin(u*1.3)*.22,.08)})}buildPay(t){let e=this.stop(t,4.2),n=Ji(600,600,(h,f)=>{h.fillStyle="#fff",h.fillRect(0,0,f,f),h.fillStyle="#20124d";let d=h0.length,u=20,p=(f-d*u)/2;h0.forEach((g,m)=>[...g].forEach((_,v)=>{_==="1"&&h.fillRect(p+v*u,p+m*u,u,u)}))});for(let h of[-1.2,1.2])Q(e,ln(.17,1.2,qe),h,0,0);Q(e,jt(4.1,4.1,.5,$.a,.4),0,.9,0),Q(e,hi(3.4,3.4,n.t),0,2.95,.262);let i=Ji(256,256,(h,f)=>{h.fillStyle="#ffd23f",h.fillRect(0,0,f,f),h.strokeStyle="#e79a00",h.lineWidth=14,h.beginPath(),h.arc(f/2,f/2,104,0,7),h.stroke(),h.fillStyle="#a65f00",h.font=`800 150px ${is}`,h.textAlign="center",h.fillText("\u20B9",f/2,182)});i.t.center.set(.5,.5),i.t.rotation=Math.PI/2;let s=new Qe({map:i.t,roughness:.3,metalness:.15}),o=new Qe({color:"#f2ac18",roughness:.3,metalness:.2}),a=new yn(.42,.42,.13,32),l=Array.from({length:9},()=>{let h=new ge(a,[o,s,s]);return h.castShadow=!0,e.add(h),h}),c={v:.55,x:0};for(let h of e.children)this.react(h,()=>{c.v=4.5,ye("chime"),this.burst(e.position.x,3.4,e.position.z+.8,26)});this.ticks.push((h,f)=>{c.v+=(.55-c.v)*Math.min(1,f*.9),c.x+=c.v*f}),this.ticks.push(h=>l.forEach((f,d)=>{let u=c.x+d/9*Math.PI*2;f.position.set(Math.cos(u)*3.1,2.9+Math.sin(u*2+d)*.6,Math.sin(u)*1.7+.5),f.rotation.set(Math.PI/2,0,h*1.4+d),f.rotation.order="YXZ",f.rotation.y=Math.sin(h+d)*.6}))}buildMeter(t){let e=this.stop(t,3.6);Q(e,jt(4.9,3.5,1.4,$.d,.45),0,0,0);let n="",i=0,s=[["kWh",l=>l.toFixed(2)],["min",l=>String(Math.round(l*7.5))],["\u20B9",l=>String(Math.round(l*18))]],o=Ji(640,220,(l,c,h)=>{l.fillStyle="#150b3a",l.fillRect(0,0,c,h),l.fillStyle="#35f0b4",l.font=`800 112px ${is}`,l.textAlign="right",l.fillText(s[i][1](Ie.kwh),432,152),l.fillStyle="#fff",l.font=`600 50px ${is}`,l.textAlign="left",l.fillText(s[i][0],454,152)});for(let l of e.children)this.react(l,()=>{i=(i+1)%3,n="",ye("pop"),this.burst(e.position.x,4.9,e.position.z,10)});Q(e,hi(4,1.375,o.t),0,2.45,.712),["kWh","min","\u20B9"].forEach((l,c)=>{let h=Q(e,new Qt,-1.45+c*1.45,.98,.7),f=[$.a,$.b,$.c][c];h.add(Ee(new vi(.5,.11,14,40),f));let d=Q(h,jt(.09,.42,.06,qe,.03),0,0,.08);h.add(Be(.1,qe));let u=Ji(160,64,(p,g)=>{p.fillStyle="#20124d",p.font=`800 38px ${is}`,p.textAlign="center",p.fillText(l,g/2,46)});Q(h,hi(.6,.24,u.t,!0),0,-.25,.02),this.ticks.push(p=>{d.rotation.z=2-Ie.kwh/6.42*(3.4-c*.7)+Math.sin(p*5+c)*.04})}),Q(e,ln(.1,1.2,qe),0,3.4,0);let a=Q(e,Be(.32,$.e),0,4.75,0);this.ticks.push(l=>{a.scale.setScalar(1+Math.sin(l*3)*.12)}),this.ticks.push(()=>{let l=`${i}${Ie.kwh.toFixed(2)}`;l!==n&&(n=l,o.redraw())})}buildLogs(t){let e=this.stop(t,3.8),n=Q(e,new Qt,2.1,0,0);[$.a,$.c,$.a].forEach((c,h)=>Q(n,ln(1.25,.95,c,1.25,44),0,h*1.08,0));for(let c=0;c<3;c++)Q(n,Be(.1,Oi),.62,.5+c*1.08,1.08);Q(e,jt(4.4,.7,1,qe,.2),-2.2,0,.3),Q(e,jt(4.4,.12,.8,$.road,.05),-2.2,.68,.3);let i={v:.17,x:0},s=Array.from({length:5},(c,h)=>Q(e,jt(.52,.52,.52,[$.b,$.e,$.d,$.c,$.b][h],.1),0,.8,.3));this.ticks.push(()=>s.forEach((c,h)=>{let f=(i.x+h/5)%1;c.position.x=-4.3+f*5.2,c.position.y=.8+Math.max(0,f-.82)*2,c.scale.setScalar(ns(f*12)*ns((1-f)*9))}));for(let c of e.children)this.react(c,()=>{i.v=1.3,ye("pop"),this.burst(e.position.x+2.1,3.5,e.position.z,20)});this.ticks.push((c,h)=>{i.v+=(.17-i.v)*Math.min(1,h*.8),i.x+=i.v*h});let o=Q(e,new Qt,.2,3.9,1.3);o.add(Ee(new vi(.85,.15,16,48),$.b));let a=new ge(new ws(.8,40),new Qe({color:"#fff",transparent:!0,opacity:.35,roughness:.05}));o.add(a);let l=Q(o,ln(.15,1.3,qe),.62,-.62,0);l.rotation.z=-Math.PI*.75,this.ticks.push(c=>{o.position.set(-.6+Math.sin(c*.7)*1.7,3+Math.sin(c*1.4)*.25,1.35),o.rotation.z=Math.sin(c*.7)*.12})}buildBricks(t){let e=this.stop(t,3.7),n=2.2,i=.98,s=[],o=[$.a,$.b,$.c,$.e],a=.95;Q(e,jt(9.9,a,1.9,$.road,.25),0,0,0),Sf.forEach((l,c)=>l.forEach((h,f)=>{let d=Q(e,new Qt,(f-(l.length-1)/2)*(n+.07),0,0),u=o[c];d.add(jt(n,i,1.15,u,.17));let p=Ji(512,190,(g,m,_)=>{g.fillStyle="#fff",g.beginPath(),g.roundRect(14,26,m-28,_-52,60),g.fill(),g.fillStyle="#20124d";let v=62;do g.font=`800 ${v}px ${is}`;while(g.measureText(h).width>m-96&&--v);g.textAlign="center",g.textBaseline="middle",g.fillText(h,m/2,_/2+3)});Q(d,hi(1.96,.727,p.t,!0),0,i/2,.582),d.userData={y:a+c*(i+.02),k:s.length,row:c,tilt:s.length*37%10/10-.5},s.push(d),this.hop(d)})),this.bricks=s,this.ticks.push(()=>s.forEach(l=>{let{y:c,k:h,tilt:f,hop:d}=l.userData,u=ns(Ie.bricks*2.3-h/wx*1.3);l.visible=u>0,l.position.y=c+(1-c0(u))*9+d.y,l.rotation.z=f*(1-u)*1.6}))}bricks=[];hopRow(t){this.bricks.filter(e=>e.userData.row===t).forEach((e,n)=>setTimeout(()=>{let i=e.userData.hop;i.y<=0&&(i.vel=5.2),this.wake()},n*70)),ye("pop")}buildFinish(t){let e=this.stop(t,3.6),n=gf("@",4.6,.9,$.a,.11);Q(e,n,.4,.45,0);let i=this.hop(n);Q(e,ln(2.5,.45,$.d,2.3,48),.4,0,0),this.ticks.push(p=>{n.position.y=.45+i.y,n.rotation.y=Math.sin(p*.8)*.35});let s=p=>{let g=new Qt;g.add(jt(1.1,.74,.1,p,.05));let m=new Ni([[-.5,.7],[.5,.7],[0,.26]].map(([_,v])=>new ct(_,v)));return Q(g,new ge(new Hl(m),$.b),0,0,.056),g};[$.d,$.d,$.d].forEach((p,g)=>{let m=Q(e,s(p));this.ticks.push(_=>{let v=_*.7+g*Math.PI*2/3;m.position.set(.4+Math.cos(v)*3.4,2.3+Math.sin(v*2)*.5,Math.sin(v)*1.9+.6),m.rotation.set(.1,Math.sin(v)*.4,Math.sin(_*2+g)*.16)})});let o=this.light?90:200,a=new xi(new li(.16,.05,.24),new Qe({roughness:.5}),o);a.frustumCulled=!1,e.add(a);let l=["#ff4169","#3557ff","#0fbf8c","#ffd23f","#ff8416","#ffffff"].map(p=>new $t(p)),c=new ve,h=new Xn,f=new _i,d=new U;for(let p=0;p<o;p++)a.setColorAt(p,l[p%l.length]);let u=(p,g)=>{let m=Math.sin(p*12.9898+g*78.233)*43758.5453;return m-Math.floor(m)};this.ticks.push(p=>{if(a.visible=Ie.party>.02,!!a.visible){for(let g=0;g<o;g++){let m=(u(g,1)+p*(.12+u(g,2)*.09))%1;f.set(p*3*u(g,3)+g,p*2.4*u(g,4),g),d.setScalar(Ie.party),a.setMatrixAt(g,c.compose(new U((u(g,5)-.5)*13+Math.sin(p+g)*.3,8*(1-m),(u(g,6)-.5)*6+1),h.setFromEuler(f),d))}a.instanceMatrix.needsUpdate=!0}})}setTheme(t,e=!1){for(let n of Ca)this.colors[n].from.copy($[n].color),this.colors[n].to.set(t[n]);this.nightTo=t.night?1:0,this.blend=e||this.calm?1:0,this.blend===1&&(this.night=this.nightTo),this.applyTheme(),this.wake()}applyTheme(){let t=this.blend*this.blend*(3-2*this.blend);for(let n of Ca)$[n].color.lerpColors(this.colors[n].from,this.colors[n].to,t);let e=$.bg.color;this.scene.background.copy(e),this.sky.color.copy(e).lerp(new $t("#fff"),.7),this.sky.groundColor.copy(e),this.shade.color.copy($.road.color).multiplyScalar(.55)}start(t){new ResizeObserver(()=>{this.resize(),this.calm&&this.wake()}).observe(this.el),document.addEventListener("visibilitychange",()=>this.wake()),this.frame(0),this.warmUp(),this.frame(0),t()}setCovered(t){this.visible=!t,this.wake()}setPointer(t,e){this.pointer.set(t,e)}get on(){return(this.visible||this.playing)&&!document.hidden}wake(){this.asked=!0}asked=!0;tick(t){if(!this.on||!(!this.calm||this.playing||this.asked||this.swoop<1||this.bits.some(i=>i.life>0)||this.trees.some(i=>i.wob.some(s=>s>0))||this.jumpers.some(i=>i.y>0||i.vel>0)))return;this.asked=!1;let n=Math.min(.05,t/1e3);this.step+=(n-this.step)*(Math.abs(n-this.step)>.012?1:.2),this.adapt(t/1e3),this.frame(this.step)}step=1/60;warmUp(){let t=[],e=[];this.scene.traverse(i=>{i.visible||(i.visible=!0,t.push(i)),i.frustumCulled&&(i.frustumCulled=!1,e.push(i))});let n=new ai(8,8);this.renderer.setRenderTarget(n),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),n.dispose(),t.forEach(i=>{i.visible=!1}),e.forEach(i=>{i.frustumCulled=!0})}adapt(t){this.slow=Math.max(0,this.slow+(t>1/48?1:-.5)),this.slow>45&&this.quality>.5&&(this.quality-=.25,this.slow=0,this.resize())}under(t,e){let n=this.el.getBoundingClientRect();if(e>n.bottom)return null;this.ray.setFromCamera(new ct((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.camera);let i=this.pick.filter(a=>{if(a instanceof xi)return!0;let l=a.getWorldPosition(this.tmp);return Math.abs(l.x-this.view.cx)<26}),s=this.ray.intersectObjects(i,!0).find(a=>{for(let l=a.object;l;l=l.parent)if(!l.visible)return!1;return!0});if(!s)return null;let o=s.object;for(;o&&!o.userData.hop&&!o.userData.act&&o.userData.tree===void 0;)o=o.parent;return o?{o,id:s.instanceId??0,p:s.point}:null}tmp=new U;over(t,e){return!this.playing&&!!this.under(t,e)}poke(t,e){let n=this.playing?null:this.under(t,e);if(!n)return!1;if(n.o.userData.act)n.o.userData.act();else if(n.o.userData.hop)n.o.userData.hop.vel=7.5,ye(n.o===this.body?"honk":"boing"),this.burst(n.p.x,n.p.y,n.p.z,8,.6);else{let i=this.trees[n.o.userData.tree];i.wob[n.id]=1,ye("pop"),this.burst(n.p.x,n.p.y,n.p.z,12,.5)}return this.wake(),!0}setPlaying(t){this.playing=t,this.swoop=this.calm?1:0,t&&this.park.enter(),this.body.rotation.z=0,this.pointer.set(0,0),this.resize(),this.wake()}hopCar(){let t=this.body.userData.hop;t.y<=0&&(t.vel=5),this.wake()}resize(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.light?1.5:1.75)*this.quality),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e)}frame(t){this.time+=t;let e=this.calm&&!this.playing?6:this.time;this.blend<1&&(this.blend=Math.min(1,this.blend+t*1.8),this.applyTheme()),this.night+=(this.nightTo-this.night)*Math.min(1,t*4);let n=this.night;this.sun.intensity=2.5-n*1.75,this.sun.color.set("#fff4e0").lerp(new $t("#9db0ff"),n),this.sky.intensity=1.25-n*.55,Oi.emissiveIntensity=.25+n*1.5,this.shade.opacity=.24+n*.2;for(let S of this.beams){let R=S.material;R.opacity=n*.4,S.visible=n>.02}for(let S of this.jumpers)(S.vel||S.y)&&(S.vel-=22*t,S.y+=S.vel*t,S.y<=0&&(S.y=0,S.vel=S.vel<-2.5?-S.vel*.42:0));for(let S of this.ticks)S(e,t);for(let S of this.jumpers)S.o.parent===this.scene&&(S.o.position.y=S.y);this.eased.lerp(this.pointer,1-Math.exp(-t*5));let{camera:i}=this,s=this.el.clientWidth,o=this.el.clientHeight,a=innerWidth<=860,l=this.view,c=this.park.car,h=this.playing?{cx:wn.x+c.x*.86,cy:.8+c.y*.45,cz:wn.z+c.z*.86,az:.36,el:.54,d:32*Math.max(1,.95/(s/o)),ox:0,oy:0}:{cx:Ie.car+Ie.lead,cy:Ie.height,cz:Mo(Ie.car)+Ie.depth,az:Ie.azimuth+this.eased.x*.07,el:Ie.elevation-this.eased.y*.045,d:Ie.distance*(a?Math.max(.98,(1.12+(1-Ie.aside)*.5)/(s/o)):Math.max(1,1.6/(s/o))),ox:a?0:-.2*Ie.aside,oy:a?0:.13*(1-Ie.aside)};this.swoop=Math.min(1,this.swoop+t/1.4);let f=this.swoop<1?this.swoop**2.2:1-Math.exp(-t*(this.playing?6:this.calm||t===0?1e6:9));for(let S of Object.keys(l))l[S]+=(h[S]-l[S])*f;let{cx:d,cy:u,cz:p,az:g,el:m,d:_}=l;i.position.set(d+Math.sin(g)*Math.cos(m)*_,u+Math.sin(m)*_,p+Math.cos(g)*Math.cos(m)*_),i.lookAt(d,u,p),i.setViewOffset(s,o,s*l.ox,o*l.oy,s,o);let v=46/this.sun.shadow.mapSize.x,{rx:M,up:y}=Ex,T=this.tmp.set(d,0,p),b=Math.round(T.dot(M)/v)*v-T.dot(M),x=Math.round(T.dot(y)/v)*v-T.dot(y);T.addScaledVector(M,b).addScaledVector(y,x),this.sun.target.position.copy(T),this.sun.position.copy(T).add(Ex.from),this.renderer.render(this.scene,i),this.frames++}describe(){let{triangles:t,calls:e}=this.renderer.info.render;return{triangles:t,calls:e,quality:this.quality,frames:this.frames}}};Hr.registerPlugin(oe);var Ur=document.documentElement,Ge=r=>document.querySelector(r),In;function Ix(r,t=!1){for(let s of Ca)Ur.style.setProperty(`--${s}`,r[s]);let[e,n,i]=[1,3,5].map(s=>(parseInt(r.a.slice(s,s+2),16)/255)**2.2);Ur.style.setProperty("--onA",.2126*e+.7152*n+.0722*i>.22?"#1a0f38":"#ffffff"),Ur.style.colorScheme=r.night?"dark":"light",document.querySelector("meta[name=theme-color]").setAttribute("content",r.bg);try{localStorage.setItem("theme",r.name)}catch{}In?.setTheme(r,t)}var Lx="";try{Lx=localStorage.getItem("theme")??""}catch{}var Dx=Pa.find(r=>r.name===Lx)??Pa[0];Ge(".themes").append(...Pa.map(r=>{let t=document.createElement("label"),e=document.createElement("input");return Object.assign(e,{type:"radio",name:"theme",checked:r===Dx,id:`theme-${r.name}`}),e.setAttribute("aria-label",`${r.name} theme`),t.title=r.name,t.style.background=`linear-gradient(135deg, ${r.bg} 50%, ${r.a} 50%)`,e.addEventListener("change",()=>{Ix(r),In?.hopCar()}),t.append(e),t}));Ix(Dx,!0);var cw=/(# .*)|("(?:[^"\\]|\\.)*")|(@[\w.]+)|(:[a-z_]+\b|\b\d+(?:\.\d+)?\b)|\b(case|when|then|end|do|unless|next|if|head|POST|def|return)\b|(\.\w+[!?]?)/g;for(let r of document.querySelectorAll("pre code")){let t=r.textContent;r.textContent="";let e=0;for(let n of t.matchAll(cw)){let i=document.createElement("span");i.className=n[1]?"t-c":n[2]?n[2]==='"Accepted"'?"t-ok":n[2]==='"Invalid"'?"t-no":"t-s":n[3]?"t-f":n[4]?"t-n":n[5]?"t-k":"t-f",i.textContent=n[0],r.append(t.slice(e,n.index),i),e=n.index+n[0].length}r.append(t.slice(e))}Ge("#copy").addEventListener("click",async r=>{let t=r.currentTarget;try{await navigator.clipboard.writeText("raghavkrsingh01@gmail.com"),t.textContent="Copied"}catch{t.textContent="Select and copy it"}setTimeout(()=>{t.textContent="Copy"},2e3)});var _c=1.8;function hw(){let r=Hr.timeline({defaults:{duration:1.3,ease:"sine.inOut"}}),t=(n,i)=>r.to(Ie,{car:n*Nr,lead:0,height:1.7,depth:-2.4,azimuth:-.22,elevation:.24,distance:17,aside:1,...i},(n-1)*_c),e=(n,i,s,o,a="power2.out")=>r.to(Ie,{...i,duration:o,ease:a},(n-1)*_c+s);return t(1,{azimuth:.3,elevation:.2,distance:17.5,height:2}),e(1,{plug:1},.95,.4),e(2,{plug:0},0,.1),t(2,{car:2*Nr-.4,lead:.6,azimuth:-.42,elevation:.3,distance:15.5,height:1.4,depth:-1.4}),e(2,{gate:1},.85,.4,"back.out(1.6)"),t(3,{azimuth:.26,elevation:.14,height:2.4,depth:-3,distance:18}),t(4,{car:4*Nr-3.1,lead:3.1,azimuth:-.26,elevation:.16,height:2,depth:-2.6}),e(4,{kwh:6.42},.6,1.1,"none"),t(5,{azimuth:.34,elevation:.27,distance:18.5,height:1.9,depth:-3}),t(6,{azimuth:-.12,elevation:.13,distance:20.5,lead:-.3,height:2.7}),e(6,{bricks:1},.45,1,"none"),t(7,{azimuth:.2,elevation:.17,distance:20,height:2.5,depth:-2.6}),e(7,{party:1},.8,.3),r.to({},{duration:.01},7*_c-.01)}var m0=[...document.querySelectorAll(".step")],Rx=[...document.querySelectorAll(".built li")],Nx=[],rs=[],d0=1;function uw(){let r=innerHeight,t=Ge(".tour");Nx=[...document.querySelectorAll("main .card, .hero .copy")].map(e=>{let n=e.closest(".step");return{el:e,shown:-1,gone:n?n.offsetTop+n.offsetHeight-e.offsetHeight-parseFloat(getComputedStyle(e).top):0}}),d0=t.offsetTop+t.offsetHeight-r,rs=[0,...m0.map(e=>Math.min(e.offsetTop+r*.62,d0)),Ge(".rest").offsetTop],Ux()}function Ux(){let r=scrollY;for(let n of Nx){let i=Math.round(Hr.utils.clamp(0,1,1.15-(r-n.gone)/(innerHeight*.2))*100)/100;i!==n.shown&&(n.shown=i,n.el.style.opacity=String(i))}let t=Hr.utils.clamp(.08,1,.08+r/d0*.92);Ge(".battery i").style.transform=`scaleX(${t})`,Ge(".battery b").textContent=`${Math.round(t*100)}%`;let e=Ox();Ge(".prev").disabled=e===0,Ge(".next").disabled=e===0||r>=rs[rs.length-1]-4,Ge(".next span").textContent=e>=m0.length?"Experience":"Next stop",fw()}var Ox=()=>{let r=0;for(;r<rs.length-1&&scrollY>=rs[r+1]-innerHeight*.5;)r++;return r},Ia,p0=0,Cx=0;function fw(){let r=Ge(".steps");r.classList.remove("nudge"),clearTimeout(Cx),Cx=window.setTimeout(()=>r.classList.add("nudge"),5e3)}function Fx(r){p0=Hr.utils.clamp(0,rs.length-1,r);let t=rs[p0];if(Ia?.kill(),matchMedia("(prefers-reduced-motion: reduce)").matches){scrollTo(0,t);return}let e={y:scrollY};Ia=Hr.to(e,{y:t,duration:1.7,ease:"sine.inOut",onUpdate:()=>scrollTo(0,e.y),onComplete:()=>{Ia=void 0}})}var f0=r=>Fx((Ia?p0:Ox())+r);function dw(){Ge(".steps").hidden=!1,Ge(".next").addEventListener("click",()=>f0(1)),Ge(".prev").addEventListener("click",()=>f0(-1));for(let r of["wheel","touchstart"])addEventListener(r,()=>{Ia?.kill(),Ia=void 0},{passive:!0});addEventListener("keydown",r=>{if(In.playing||r.defaultPrevented||r.metaKey||r.ctrlKey||r.altKey||r.shiftKey||r.target.closest?.(".themes, input, textarea, pre"))return;let t=r.key==="ArrowRight"||r.key==="ArrowDown"?1:r.key==="ArrowLeft"||r.key==="ArrowUp"?-1:0;if(!t)return;let e=rs[rs.length-1];scrollY>e+4||t>0&&scrollY>=e-4||(r.preventDefault(),r.repeat||f0(t))}),document.querySelector(".hero .btn").addEventListener("click",r=>{r.preventDefault(),Fx(1)})}var Px=0;function Bx(r){let t=Ge(".toast");t.textContent=r,t.classList.add("show"),clearTimeout(Px),Px=window.setTimeout(()=>t.classList.remove("show"),2600)}function pw(r){let t=Ge(".hud"),e=Ge("main"),n=Ge("header"),i=new Set,s=Ge(".stick"),o=Ge(".stick i"),a=null,l={ArrowUp:[0,1],KeyW:[0,1],ArrowDown:[0,-1],KeyS:[0,-1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]},c=()=>{let u=0,p=0;for(let m of i)u+=l[m][0],p+=l[m][1];let g=Math.hypot(u,p)||1;r.park.input.x=u/g,r.park.input.y=p/g},h=()=>{i.clear(),r.park.input.x=r.park.input.y=0,o.style.transform=""},f=u=>{u!==r.playing&&(h(),Ur.classList.toggle("playing",u),e.inert=n.inert=u,t.hidden=!u,r.setPlaying(u),Ur.classList.remove("can-poke"),u?(t.focus({preventScroll:!0}),Bx(matchMedia("(pointer: coarse)").matches?"Drag the stick to drive":"Arrow keys to drive, Space to jump")):(a?.focus({preventScroll:!0}),Ge(".toast").classList.remove("show")))};document.querySelectorAll("[data-play]").forEach(u=>{u.hidden=!1,u.addEventListener("click",()=>{a=u,f(!0)})}),Ge(".exit").addEventListener("click",()=>f(!1)),Ge(".jump").addEventListener("click",()=>r.park.jump()),addEventListener("keydown",u=>{!r.playing||u.metaKey||u.ctrlKey||u.altKey||(u.code==="Escape"?f(!1):l[u.code]?(u.preventDefault(),i.add(u.code),c()):u.code==="Space"&&!u.target.closest("button")?(u.preventDefault(),u.repeat||r.park.jump()):u.code==="KeyH"&&!u.repeat&&ye("honk"))}),addEventListener("keyup",u=>{i.delete(u.code)&&c()}),addEventListener("blur",h);let d=u=>{let p=s.getBoundingClientRect(),g=p.width/2,m=(u.clientX-p.left-g)/g,_=(u.clientY-p.top-g)/g,v=Math.hypot(m,_);v>1&&(m/=v,_/=v),o.style.transform=`translate(${m*38}px, ${_*38}px)`,r.park.input.x=m,r.park.input.y=-_};s.addEventListener("pointerdown",u=>{s.setPointerCapture(u.pointerId),d(u)}),s.addEventListener("pointermove",u=>{s.hasPointerCapture(u.pointerId)&&d(u)});for(let u of["pointerup","pointercancel"])s.addEventListener(u,h)}document.querySelectorAll(".sound").forEach(r=>r.addEventListener("click",()=>{let t=Tx();document.querySelectorAll(".sound").forEach(e=>{e.setAttribute("aria-pressed",String(t))})}));async function mw(){let r=matchMedia("(prefers-reduced-motion: reduce)").matches;await Promise.all(["800 20px 'Unbounded'","700 20px 'JetBrains Mono'"].map(n=>document.fonts.load(n))),In=new bf(Ge("#scene"),matchMedia("(max-width: 860px), (pointer: coarse)").matches,r,Pa.find(n=>Ge(`#theme-${n.name}`).checked),{say:Bx,cells:(n,i)=>{Ge(".cells b").textContent=`${n}/${i}`}}),Ur.classList.add("is-live"),In.start(()=>{Ur.dataset.scene="live"});let t=hw();if(r){t.pause(0);let n=i=>{t.time(i),In.wake()};m0.forEach((i,s)=>oe.create({trigger:i,start:"top center",onEnter:()=>n(s*_c+1.75),onLeaveBack:()=>n(s?(s-1)*_c+1.75:0)}))}else if(oe.create({animation:t,trigger:".tour",start:"top bottom",end:"bottom bottom",scrub:1}),matchMedia("(hover: hover) and (pointer: fine)").matches){let n=0;addEventListener("pointermove",i=>{In.playing||In.setPointer(i.clientX/innerWidth*2-1,i.clientY/innerHeight*2-1),!(i.timeStamp-n<90)&&(n=i.timeStamp,Ur.classList.toggle("can-poke",!i.target.closest?.("a, button, label, .card, .rest, header, .hud")&&In.over(i.clientX,i.clientY)))},{passive:!0})}pw(In),addEventListener("click",n=>{n.target.closest("a, button, label, .card, .rest, header, .hud")||In.poke(n.clientX,n.clientY)}),oe.create({start:0,end:"max",onUpdate:Ux,onRefresh:uw}),dw(),Rx.forEach((n,i)=>{n.addEventListener("click",()=>In.hopRow(i)),n.addEventListener("pointerenter",s=>{s.pointerType==="mouse"&&In.hopRow(i)})});let e=-1;Hr.ticker.add((n,i)=>{In.tick(i);let s=Ax.filter(o=>Ie.bricks>=o).length;s!==e&&(e=s,Rx.forEach((o,a)=>o.classList.toggle("on",a<s)))}),oe.create({trigger:".rest",start:"top top",end:"max",onEnter:()=>In.setCovered(!0),onLeaveBack:()=>In.setCovered(!1)}),Object.assign(window,{__world:In,__pose:Ie})}mw().catch(r=>{console.warn("3D scene unavailable, showing the still image instead.",r),Ur.classList.remove("is-live"),Ur.dataset.scene="still"});
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
